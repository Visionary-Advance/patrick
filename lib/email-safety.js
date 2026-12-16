// Helpers for building notification emails from what visitors type.

// Escapes text so it shows as plain words in an HTML email.
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Trims a form value, caps its length and turns anything else into ''.
export function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

// Removes line breaks, for values used in a subject or a header.
export function oneLine(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ');
}

// Escaped text with its line breaks kept as <br>.
export function escapeMultiline(value) {
  return escapeHtml(value).replace(/\r?\n/g, '<br>');
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
