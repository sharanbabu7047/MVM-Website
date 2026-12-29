export function validateName(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Please enter your name.';
  if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  return undefined;
}

export function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Please enter your email address.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return undefined;
}

export function validatePhone(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Please enter your phone number.';
  const cleaned = trimmed.replace(/[\s\-()]/g, '');
  if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned)) {
    return 'Please enter a valid 10-digit mobile number.';
  }
  return undefined;
}
