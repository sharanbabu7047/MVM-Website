import { schoolConfig } from '../config/school';

export async function submitForm(endpoint, payload) {
  if (payload._honey) return false;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);
    const ok = Boolean(response.ok && data && data.success === true);
    if (!ok) {
      console.warn('Enquiry not sent:', response.status, data);
    }
    return ok;
  } catch (err) {
    console.warn('Enquiry not sent:', err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export function buildMailtoHref(subject, lines) {
  return `mailto:${schoolConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join('\n')
  )}`;
}
