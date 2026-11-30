export class EmergencyWalkIn1760000014000 {
  name = "EmergencyWalkIn1760000014000";

  async up(queryRunner) {
    await queryRunner.query(`ALTER TABLE registrations
      ADD COLUMN is_emergency boolean NOT NULL DEFAULT false,
      ADD CONSTRAINT registrations_emergency_walk_in
        CHECK (NOT is_emergency OR visit_type = 'walk_in')`);
  }

  async down(queryRunner) {
    await queryRunner.query("ALTER TABLE registrations DROP COLUMN is_emergency");
  }
}
