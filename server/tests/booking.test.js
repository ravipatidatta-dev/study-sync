import test from 'node:test';
import assert from 'node:assert/strict';
import { hasBookingConflict } from '../src/utils/booking.js';

const bookings = [{ tutorId: 't1', start: '2026-12-20T10:00:00.000Z', end: '2026-12-20T11:00:00.000Z' }];
test('detects overlapping tutor booking', () => {
  assert.equal(hasBookingConflict(bookings, 't1', '2026-12-20T10:30:00Z', '2026-12-20T11:30:00Z'), true);
});
test('allows adjacent non-overlapping booking', () => {
  assert.equal(hasBookingConflict(bookings, 't1', '2026-12-20T11:00:00Z', '2026-12-20T12:00:00Z'), false);
});
test('does not conflict across different tutors', () => {
  assert.equal(hasBookingConflict(bookings, 't2', '2026-12-20T10:30:00Z', '2026-12-20T11:30:00Z'), false);
});
