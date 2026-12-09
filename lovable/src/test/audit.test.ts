import { describe, expect, it } from "vitest";

import { auditRequestSchema } from "@/lib/audit";

const base = { shopName: "Sharma Kirana", city: "Indore" };

describe("audit request form rules", () => {
  it("accepts a 10-digit Indian mobile and strips +91 and spaces", () => {
    const parsed = auditRequestSchema.parse({ ...base, mobile: "+91 98765 43210" });
    expect(parsed.mobile).toBe("9876543210");
  });

  it("rejects numbers that are not valid Indian mobiles", () => {
    expect(auditRequestSchema.safeParse({ ...base, mobile: "12345" }).success).toBe(false);
    expect(auditRequestSchema.safeParse({ ...base, mobile: "1234567890" }).success).toBe(false);
  });

  it("requires shop name and city", () => {
    expect(auditRequestSchema.safeParse({ shopName: " ", city: "Indore", mobile: "9876543210" }).success).toBe(false);
    expect(auditRequestSchema.safeParse({ shopName: "Shop", city: "", mobile: "9876543210" }).success).toBe(false);
  });
});
