const NIGERIAN_MOBILE = /^[789]\d{9}$/;

/**
 * Normalises a Nigerian mobile number to E.164 (+234…).
 * Accepts 0803 385 8033, 8033858033, +234 803 385 8033 and 2348033858033.
 * Returns null when the number is not a valid Nigerian mobile number.
 */
export function normalizePhone(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  let local = digits;

  if (local.startsWith('234')) {
    local = local.slice(3);
  } else if (local.startsWith('0')) {
    local = local.slice(1);
  }

  if (!NIGERIAN_MOBILE.test(local)) return null;

  return `+234${local}`;
}

/** Formats a stored E.164 number the way people dial it locally: 0803 385 8033. */
export function formatLocalPhone(tel: string): string {
  const digits = tel.replace(/\D/g, '');
  const local = digits.startsWith('234') ? `0${digits.slice(3)}` : digits;

  if (local.length !== 11) return tel;

  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`;
}

/** Builds the tel: href for a stored number. */
export function telHref(tel: string): string {
  const digits = tel.replace(/\D/g, '');
  return `tel:+${digits.startsWith('234') ? digits : `234${digits.replace(/^0/, '')}`}`;
}
