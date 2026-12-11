// Small validation helpers used by both forms. Each returns an error string or "".
export const required = (v, label) => (v.trim() ? "" : `Enter ${label}.`);

export const validName = (v) =>
  v.trim().length < 2 ? "Enter your name (at least 2 letters)." : "";

export const validPhone = (v) => {
  const digits = v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? "" : "Enter a valid 10-digit Indian mobile number.";
};

export const validEmail = (v) =>
  !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address.";

export const validFutureDate = (v) => {
  if (!v) return "Choose a date.";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(v + "T00:00:00") < today ? "Choose today or a later date." : "";
};

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
