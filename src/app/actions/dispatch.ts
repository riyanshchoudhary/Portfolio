"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface DispatchResult {
  status: string;
  phone: string;
}

export async function dispatch(formData: FormData): Promise<DispatchResult> {
  const honeypot = formData.get("bot_field") as string;
  const phone = process.env.MY_PHONE || "918530374578";

  if (honeypot) {
    return { status: "DISPATCH_CONFIRMED", phone };
  }

  const name = (formData.get("name") as string)?.trim() || "Unknown";
  const companyUrl = (formData.get("companyUrl") as string)?.trim() || "Unknown";
  const serviceType = (formData.get("serviceType") as string)?.trim() || "Unknown";
  const priority = (formData.get("priority") as string)?.trim() || serviceType;

  try {
    const htmlBody = `
      <div style="font-family: monospace; background: #0a0a0a; color: #ededed; padding: 20px; border: 1px solid #8b5cf6;">
        <h2 style="color: #8b5cf6;">// NEW LEAD DETECTED</h2>
        <p><strong>NAME:</strong> ${name}</p>
        <p><strong>COMPANY:</strong> ${companyUrl}</p>
        <p><strong>SERVICE TYPE:</strong> ${serviceType}</p>
        <p><strong>PRIORITY:</strong> ${priority}</p>
        <hr style="border-color: #333;" />
        <p style="font-size: 10px; color: #666;">TIMESTAMP: ${new Date().toISOString()}</p>
      </div>
    `;

    await resend.emails.send({
      from: "Command Center <onboarding@resend.dev>",
      to: [process.env.MY_EMAIL || "riyanshc54@gmail.com"],
      subject: `⚡ [SYSTEM ALERT]: New Architect Review Request`,
      html: htmlBody,
    });
  } catch (error) {
    console.error("[Dispatch] Resend error:", error);
  }

  return {
    status: "DISPATCH_CONFIRMED",
    phone
  };
}
