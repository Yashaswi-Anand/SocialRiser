import { z } from "zod";

/** Strips spaces, dashes, a +91 / 91 country code and a leading 0 from an Indian mobile number. */
export function normalizeIndianMobile(input: string): string {
  let digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export const auditRequestSchema = z.object({
  shopName: z
    .string()
    .trim()
    .min(2, { message: "Please enter your business name" })
    .max(100, { message: "Please keep the business name under 100 letters" }),
  city: z
    .string()
    .trim()
    .min(2, { message: "Please enter your city" })
    .max(60, { message: "Please keep the city under 60 letters" }),
  mobile: z
    .string()
    .max(20, { message: "Please enter a valid 10-digit mobile number" })
    .transform(normalizeIndianMobile)
    .refine((v) => /^[6-9]\d{9}$/.test(v), { message: "Please enter a valid 10-digit mobile number" }),
});

export type AuditRequestInput = z.input<typeof auditRequestSchema>;
