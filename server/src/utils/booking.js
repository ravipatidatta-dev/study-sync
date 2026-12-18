export function hasBookingConflict(existing, tutorId, start, end) {
  const from = new Date(start).getTime();
  const to = new Date(end).getTime();
  return existing.some(item => item.tutorId === tutorId &&
    from < new Date(item.end).getTime() &&
    to > new Date(item.start).getTime());
}
