export const PROJECT_TYPES = ['Residential Interior', 'Commercial Interior', 'Modular Kitchen', 'Bedroom Design', 'Living Room Design', 'Office Interior', 'Complete Turnkey Project', 'Other'];
export const LIMITS = { fullName: 80, email: 254, phone: 20, location: 120, budget: 60, message: 3000 };
export const ENDPOINT = 'https://api.web3forms.com/submit';

const EMAIL = /^[^\s@<>(),;:"[\]\\]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i;

/** Returns +91XXXXXXXXXX for a valid Indian mobile number, or null. */
export function normaliseIndianMobile(value: string): string | null {
  const match = /^(?:\+91|0091|91|0)?([6-9]\d{9})$/.exec(value.replace(/[\s().-]/g, ''));
  return match ? `+91${match[1]}` : null;
}

export interface Enquiry {
  fullName: string; email: string; phone: string; projectType: string; location: string; budget: string; message: string; consent: boolean;
  /** Hidden field. People leave it empty. */
  website: string;
  /** Milliseconds between opening the form and sending it. */
  elapsedMs: number;
}
export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

export function validate(v: Enquiry): FieldErrors {
  const e: FieldErrors = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
  if (!EMAIL.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!normaliseIndianMobile(v.phone)) e.phone = 'Please enter a valid 10-digit Indian mobile number.';
  if (!PROJECT_TYPES.includes(v.projectType)) e.projectType = 'Please choose a project type.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more about your project.';
  if (!v.consent) e.consent = 'Please accept the Privacy Policy to continue.';
  return e;
}

export type SendResult = 'sent' | 'not-configured' | 'suspicious' | 'too-many' | 'rejected' | 'unreachable';

/** Sends an enquiry through Web3Forms. Only a confirmed success returns 'sent'. */
export async function sendEnquiry(v: Enquiry, accessKey: string, brand: string): Promise<SendResult> {
  if (!accessKey) return 'not-configured';
  if (v.website || v.elapsedMs < 2000) return 'suspicious';
  const name = v.fullName.trim();
  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(30_000),
      body: JSON.stringify({
        access_key: accessKey, subject: `New enquiry: ${v.projectType} from ${name}`, from_name: `${brand} website`,
        // "email" also becomes the reply-to address.
        name, email: v.email.trim().toLowerCase(), Phone: normaliseIndianMobile(v.phone), 'Project type': v.projectType,
        Location: v.location.trim() || 'Not given', 'Estimated budget': v.budget.trim() || 'Not given', message: v.message.trim(), 'Privacy Policy accepted': 'Yes',
      }),
    });
  } catch { return 'unreachable'; }
  if (response.status === 429) return 'too-many';
  const body = await response.json().catch(() => null) as { success?: boolean } | null;
  return response.ok && body?.success === true ? 'sent' : 'rejected';
}
