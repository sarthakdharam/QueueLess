import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Clinic } from "../entities/Clinic.js";
import { ClinicUser } from "../entities/ClinicUser.js";
import { Subscription } from "../entities/Subscription.js";
import { InitialFoundation1760000000000 } from "../migrations/1760000000000-InitialFoundation.js";
import { ClinicOperations1760000001000 } from "../migrations/1760000001000-ClinicOperations.js";
import { ClinicSettings } from "../entities/ClinicSettings.js";
import { Doctor } from "../entities/Doctor.js";
import { Patient } from "../entities/Patient.js";
import { QueueSession } from "../entities/QueueSession.js";
import { Registration } from "../entities/Registration.js";
import { QueueEntry } from "../entities/QueueEntry.js";
import { AuditLog } from "../entities/AuditLog.js";
import { Appointment } from "../entities/Appointment.js";
import { PatientAccessToken } from "../entities/PatientAccessToken.js";
import { OtpChallenge } from "../entities/OtpChallenge.js";
import { PatientPortal1760000002000 } from "../migrations/1760000002000-PatientPortal.js";
import { QueueEngine1760000003000 } from "../migrations/1760000003000-QueueEngine.js";
import { Notification } from "../entities/Notification.js";
import { Payment } from "../entities/Payment.js";
import { ReturnEvent } from "../entities/ReturnEvent.js";
import { RealtimeBilling1760000004000 } from "../migrations/1760000004000-RealtimeBilling.js";
import { PatientLookupSession } from "../entities/PatientLookupSession.js";
import { PatientLookupSessions1760000005000 } from "../migrations/1760000005000-PatientLookupSessions.js";
import { TruthfulSimulatorDeliveryStatus1760000006000 } from "../migrations/1760000006000-TruthfulSimulatorDeliveryStatus.js";
import { ClinicNotificationReadState1760000007000 } from "../migrations/1760000007000-ClinicNotificationReadState.js";
import { DoctorAvailabilityEvent } from "../entities/DoctorAvailabilityEvent.js";
import { AppointmentReschedule } from "../entities/AppointmentReschedule.js";
import { DoctorEmergencyAvailability1760000008000 } from "../migrations/1760000008000-DoctorEmergencyAvailability.js";
import { AppointmentFeedback } from "../entities/AppointmentFeedback.js";
import { AppointmentFeedback1760000009000 } from "../migrations/1760000009000-AppointmentFeedback.js";
import { RefreshToken } from "../entities/RefreshToken.js";
import { RefreshTokens1760000010000 } from "../migrations/1760000010000-RefreshTokens.js";
import { MockNotificationMessages1760000011000 } from "../migrations/1760000011000-MockNotificationMessages.js";
import { MockQueueProgress1760000012000 } from "../migrations/1760000012000-MockQueueProgress.js";
import { ClinicFaqs1760000013000 } from "../migrations/1760000013000-ClinicFaqs.js";
import { EmergencyWalkIn1760000014000 } from "../migrations/1760000014000-EmergencyWalkIn.js";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

dotenv.config({
  path: path.resolve(currentDirectory, "../../../.env"),
});

const databaseHost = process.env.DB_HOST || "localhost";
const databasePort = Number(process.env.DB_PORT || 5432);

export const AppDataSource = new DataSource({
  type: "postgres",
  // Migrations use PostgreSQL's built-in gen_random_uuid() (PostgreSQL 13+).
  uuidExtension: "pgcrypto",
  installExtensions: false,
  host: databaseHost,
  port: databasePort,
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  entities: [
    Clinic,
    ClinicUser,
    Subscription,
    ClinicSettings,
    Doctor,
    Patient,
    QueueSession,
    Registration,
    QueueEntry,
    AuditLog,
    Appointment,
    PatientAccessToken,
    OtpChallenge,
    PatientLookupSession,
    Notification,
    Payment,
    ReturnEvent,
    DoctorAvailabilityEvent,
    AppointmentReschedule,
    AppointmentFeedback,
    RefreshToken,
  ],
  migrations: [
    InitialFoundation1760000000000,
    ClinicOperations1760000001000,
    PatientPortal1760000002000,
    QueueEngine1760000003000,
    RealtimeBilling1760000004000,
    PatientLookupSessions1760000005000,
    TruthfulSimulatorDeliveryStatus1760000006000,
    ClinicNotificationReadState1760000007000,
    DoctorEmergencyAvailability1760000008000,
    AppointmentFeedback1760000009000,
    RefreshTokens1760000010000,
    MockNotificationMessages1760000011000,
    MockQueueProgress1760000012000,
    ClinicFaqs1760000013000,
    EmergencyWalkIn1760000014000,
  ],
  synchronize: false,
  logging: false,
});
