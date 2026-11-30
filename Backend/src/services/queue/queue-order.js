export const queuePriority = `CASE
  WHEN r.is_emergency THEN -1
  WHEN a.status IN ('booked', 'checked_in') AND a.scheduled_at <= now() THEN 0
  WHEN a.scheduled_at IS NULL OR a.status = 'returned' THEN 1
  ELSE 2 END`;
export const emergencyArrival = "CASE WHEN r.is_emergency THEN r.created_at END";
export const callableAppointment = "(a.id IS NULL OR a.status NOT IN ('needs_attention', 'needs_rescheduling'))";
export const availableDoctor = "NOT EXISTS (SELECT 1 FROM doctor_availability_events e WHERE e.doctor_id = r.doctor_id AND e.status = 'active' AND e.starts_at <= now() AND (e.ends_at IS NULL OR e.ends_at > now()))";

export function lockEmergencyPriority(manager, clinicId, day) {
  return manager.query("SELECT pg_advisory_xact_lock(hashtext($1))", [
    `emergency-priority:${clinicId}:${day}`,
  ]);
}

export async function firstEmergencyForDoctor(manager, clinicId, day, doctorId) {
  const [first] = await manager.query(
    `SELECT r.id
       FROM registrations r
       JOIN queue_entries q ON q.registration_id = r.id
       JOIN queue_sessions s ON s.id = q.session_id
      WHERE r.clinic_id = $1 AND s.session_date = $2
        AND r.is_emergency AND q.status IN ('waiting', 'called')
        AND (r.doctor_id IS NULL OR r.doctor_id = $3)
      ORDER BY r.created_at, q.queue_order, r.id
      LIMIT 1`,
    [clinicId, day, doctorId],
  );
  return first?.id;
}
