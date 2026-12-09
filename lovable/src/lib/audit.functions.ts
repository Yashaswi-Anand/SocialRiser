import { createServerFn } from "@tanstack/react-start";

import { auditRequestSchema } from "./audit";

// Public by design: the audit form is open to every visitor. It only ever inserts one validated row.
export const submitAuditRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => auditRequestSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("audit_requests")
      .insert({ shop_name: data.shopName, city: data.city, mobile: data.mobile });
    if (error) {
      console.error("audit_requests insert failed:", error.message);
      throw new Error("Could not save the audit request");
    }
    return { ok: true as const };
  });
