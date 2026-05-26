export function isRequired(value) {
  return String(value ?? '').trim().length > 0;
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? ''));
}

export function minLength(value, length) {
  return String(value ?? '').length >= length;
}
