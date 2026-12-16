/**
 * Enquiry fields and their validation. Shared by the form (instant feedback)
 * and the API route (the check that counts). Plain functions, no dependency.
 */
export const BUDGETS = [
  { value: "up-to-5k", label: "Up to $5,000" },
  { value: "5k-10k", label: "$5,000–$10,000" },
  { value: "10k-25k", label: "$10,000–$25,000" },
  { value: "25k-plus", label: "More than $25,000" },
] as const;

export type BudgetValue = (typeof BUDGETS)[number]["value"];

export interface Enquiry {
  name: string;
  email: string;
  /** Optional; when given, in international form (+ country code). */
  phone: string;
  /** Optional. */
  budget: BudgetValue | "";
  description: string;
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const LIMITS = { name: 100, email: 254, phone: 24, descriptionMin: 20, descriptionMax: 4000 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** "+" then a country code and number: 8 to 15 digits in all (E.164), spaces, dots, dashes and brackets allowed. */
const PHONE = /^\+[1-9][\d\s().-]{6,20}$/;
const digits = (value: string) => value.replace(/\D/g, "").length;

/** Collapses whitespace and strips control characters, so a value can never carry a header break. */
export const clean = (value: unknown, max: number) =>
  (typeof value === "string" ? value : "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export function validateEnquiry(input: Record<string, unknown>): { ok: true; value: Enquiry } | { ok: false; errors: EnquiryErrors } {
  const errors: EnquiryErrors = {};
  const name = clean(input.name, LIMITS.name);
  const email = clean(input.email, LIMITS.email);
  const phone = clean(input.phone, LIMITS.phone);
  // The description keeps its line breaks; only control characters other than newlines are removed.
  const description =
    typeof input.description === "string"
      ? input.description.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "").trim().slice(0, LIMITS.descriptionMax)
      : "";
  const budget = BUDGETS.find((b) => b.value === input.budget)?.value ?? "";

  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email)) errors.email = "Please enter a valid email address.";
  if (phone && (!PHONE.test(phone) || digits(phone) < 8 || digits(phone) > 15)) {
    errors.phone = "Please include your country code, for example +92 325 8444022.";
  }
  if (typeof input.budget === "string" && input.budget !== "" && !budget) errors.budget = "Please choose a budget range.";
  if (description.length < LIMITS.descriptionMin) errors.description = `Please tell us a little more (at least ${LIMITS.descriptionMin} characters).`;

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, value: { name, email, phone, budget, description } };
}
