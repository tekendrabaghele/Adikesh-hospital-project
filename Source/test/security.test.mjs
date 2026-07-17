import assert from "node:assert/strict";
import test from "node:test";

import {
  isStaffRole,
  isStrongPassword,
  normalizeEmail,
  normalizeMobileNumber,
  parseFutureAppointment,
  takeRateLimit,
} from "../lib/security.mjs";

test("validates normalized account input", () => {
  assert.equal(normalizeEmail(" Patient@Example.com "), "patient@example.com");
  assert.equal(normalizeEmail("not-an-email"), null);
  assert.equal(normalizeMobileNumber("9876543210"), "9876543210");
  assert.equal(normalizeMobileNumber("98765"), null);
  assert.equal(isStrongPassword("Password123!"), true);
  assert.equal(isStrongPassword("short123!"), false);
  assert.equal(isStaffRole("DOCTOR"), true);
  assert.equal(isStaffRole("ADMIN"), false);
});

test("accepts only real future appointment dates", () => {
  const now = new Date(2026, 6, 17, 10, 0);
  assert.equal(parseFutureAppointment("2026-02-30", "10:30", now), null);
  assert.equal(parseFutureAppointment("2026-07-17", "09:30", now), null);
  assert.ok(parseFutureAppointment("2026-07-17", "10:30", now));
});

test("limits repeated requests within one window", () => {
  const options = { limit: 2, windowMs: 1_000 };
  assert.equal(takeRateLimit("test-rate-limit", options, 1_000).allowed, true);
  assert.equal(takeRateLimit("test-rate-limit", options, 1_001).allowed, true);
  assert.equal(takeRateLimit("test-rate-limit", options, 1_002).allowed, false);
  assert.equal(takeRateLimit("test-rate-limit", options, 2_001).allowed, true);
});
