export function formatNumber(value: number | null | undefined): string {
  if (value == null) return '--';

  return value.toLocaleString('en-US', {
    maximumFractionDigits: 2,
  });
}

export function minMaxWinError(
  min: number | null | undefined,
  max: number | null | undefined,
  win: number | null | undefined,
): string {
  // Rule 1: min must be <= max, if both are defined
  if (typeof min === 'number' && typeof max === 'number' && min > max) {
    return 'min_max_constraints';
  }

  // Rule 2: win must be > min and max, if applicable
  if (
    typeof win === 'number' &&
    (
      (typeof min === 'number' && win <= min) ||
      (typeof max === 'number' && win <= max)
    )
  ) {
    return 'min_max_win_constraints';
  }

  return '';
}

export function validatePassword(password: string): string | null {
  // Rule 1: Only ASCII characters (printable range)
  const asciiOnlyRegex = /^[\x20-\x7E]+$/;
  if (!asciiOnlyRegex.test(password)) {
    return 'password_must_be_ascii';
  }

  // Rule 2: Minimum 5 characters
  if (password.length < 5) {
    return 'password_must_be_5';
  }

  // Rule 3: At least one uppercase letter
  const uppercaseRegex = /[A-Z]/;
  if (!uppercaseRegex.test(password)) {
    return 'password_must_contain_uppercase';
  }

  // Rule 4: At least one number
  const numberRegex = /\d/;
  if (!numberRegex.test(password)) {
    return 'password_must_contain_number';
  }

  // Rule 5: At least one special character
  const specialCharRegex = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/;
  if (!specialCharRegex.test(password)) {
    return 'password_must_contain_special';
  }

  // If all checks pass
  return null;
}

export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    console.error("Failed to copy: ", err);
  }
}

export async function generateApiParams(fields: Record<string, string>, apiKey: string): Promise<URLSearchParams> {
  const paramsWithoutHash = new URLSearchParams(fields);

  // Web Crypto does NOT support MD5, so consider using SHA-256 instead
  const data = new TextEncoder().encode(paramsWithoutHash.toString() + apiKey);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);

  // Convert ArrayBuffer to hex string
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  return new URLSearchParams({ ...fields, hash: hashHex });
}
