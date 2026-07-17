const STAFF_ROLES = new Set(["DOCTOR", "RECEPTIONIST", "LAB_TECH"]);
const rateLimitStore = new Map();

export function normalizeEmail(value) {
  if (typeof value !== "string") return null;

  const email = value.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export function normalizeName(value) {
  if (typeof value !== "string") return null;

  const name = value.trim();
  return name.length >= 2 && name.length <= 100 && !/[\u0000-\u001F]/.test(name) ? name : null;
}

export function normalizeMobileNumber(value) {
  if (typeof value !== "string") return null;

  const mobileNumber = value.trim();
  return /^\d{10}$/.test(mobileNumber) ? mobileNumber : null;
}

export function isStrongPassword(value) {
  return (
    typeof value === "string" &&
    value.length >= 12 &&
    /[a-z]/.test(value) &&
    /[A-Z]/.test(value) &&
    /\d/.test(value) &&
    /[^A-Za-z0-9]/.test(value)
  );
}

export function isStaffRole(value) {
  return typeof value === "string" && STAFF_ROLES.has(value);
}

export function parseFutureAppointment(dateValue, timeValue, now = new Date()) {
  if (
    typeof dateValue !== "string" ||
    typeof timeValue !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dateValue) ||
    !/^\d{2}:\d{2}$/.test(timeValue)
  ) {
    return null;
  }

  const [year, month, day] = dateValue.split("-").map(Number);
  const [hour, minute] = timeValue.split(":").map(Number);
  const appointmentDate = new Date(year, month - 1, day, hour, minute);

  if (
    appointmentDate.getFullYear() !== year ||
    appointmentDate.getMonth() !== month - 1 ||
    appointmentDate.getDate() !== day ||
    appointmentDate.getHours() !== hour ||
    appointmentDate.getMinutes() !== minute ||
    appointmentDate <= now
  ) {
    return null;
  }

  return appointmentDate;
}

export function isSameOrigin(request) {
  const origin = request.headers.get("origin");
  return origin === new URL(request.url).origin;
}

export function requestKey(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export function takeRateLimit(key, { limit, windowMs }, now = Date.now()) {
  const current = rateLimitStore.get(key);
  const windowStartedAt = current && now - current.startedAt < windowMs ? current.startedAt : now;
  const count = windowStartedAt === now ? 0 : current.count;

  if (rateLimitStore.size > 10_000) {
    for (const [storedKey, entry] of rateLimitStore) {
      if (now - entry.startedAt >= windowMs) rateLimitStore.delete(storedKey);
    }
  }

  if (count >= limit) {
    return { allowed: false, retryAfterSeconds: Math.ceil((windowMs - (now - windowStartedAt)) / 1000) };
  }

  rateLimitStore.set(key, { count: count + 1, startedAt: windowStartedAt });
  return { allowed: true, retryAfterSeconds: 0 };
}
