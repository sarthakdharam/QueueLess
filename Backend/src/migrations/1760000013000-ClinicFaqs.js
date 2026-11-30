export class ClinicFaqs1760000013000 {
  name = "ClinicFaqs1760000013000";

  async up(queryRunner) {
    await queryRunner.query(`CREATE TABLE clinic_faqs (
      clinic_id uuid NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
      slug varchar(60) NOT NULL,
      language varchar(8) NOT NULL,
      question text NOT NULL,
      answer text NOT NULL,
      search_phrases text[] NOT NULL,
      PRIMARY KEY (clinic_id, slug, language)
    )`);
  }

  async down(queryRunner) {
    await queryRunner.query("DROP TABLE clinic_faqs");
  }
}
