import { Router } from "express";
import { body, param, query } from "express-validator";
import { rateLimit } from "express-rate-limit";
import {
  generateClinicFaqAnswer,
  normalizeClinicFaqQuestion,
  retrieveClinicFaq,
} from "../../services/patient/clinic-faq.js";
import { validateRequest } from "../../middleware/validate-request.js";
import { validDate } from "../../services/patient/clinic-availability.js";
import {
  searchClinics,
  getClinicDetails,
  getAvailableSlots,
} from "../../controller/public-clinic.controller.js";

const router = Router();
const faqLimiter = rateLimit({ windowMs: 60000, limit: 12, standardHeaders: "draft-8", legacyHeaders: false });

router.post("/clinics/:clinicId/faq", faqLimiter, [
  param("clinicId").isUUID(),
  body("question").isString().bail().trim().isLength({ min: 3, max: 300 }),
  body("language").optional().isIn(["en", "hi", "bn", "ta", "te", "mr"]),
  validateRequest,
], async (req, res) => {
  res.set("Cache-Control", "no-store");
  const { language = "en" } = req.body;
  const question = normalizeClinicFaqQuestion(req.body.question);
  const match = await retrieveClinicFaq(req.params.clinicId, question, language);
  if (!match) return res.json({ answer: null, mode: "unsupported", source: null });
  const { matched_phrase, strategy, score, ...source } = match;
  const result = await generateClinicFaqAnswer(question, source, language);
  return res.json({
    ...result,
    source: result.answer ? source : null,
    ...(process.env.NODE_ENV === "development" ? {
      retrieval: { source, strategy, matchedPhrase: matched_phrase, score },
    } : {}),
  });
});

router.get(
  "/clinics",
  [
    query("q").optional().trim().isLength({ max: 100 }),
    query("city").optional().trim().isLength({ max: 100 }),
    validateRequest,
  ],
  searchClinics,
);

router.get(
  "/clinics/:clinicId",
  [param("clinicId").isUUID(), validateRequest],
  getClinicDetails,
);

router.get(
  "/clinics/:clinicId/slots",
  [
    param("clinicId").isUUID(),
    query("date")
      .custom(validDate)
      .withMessage("Choose a valid appointment date."),
    query("doctorId").isUUID().withMessage("Choose a doctor."),
    validateRequest,
  ],
  getAvailableSlots,
);

export default router;
