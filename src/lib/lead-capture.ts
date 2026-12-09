import { contactEmail } from "@/lib/site";
import { emailCopy } from "@/content/site";

export type LeadKind = "waitlist" | "inquiry";

export type LeadPayload = {
  name?: string;
  email?: string;
  company?: string;
  businessType?: string;
  detail?: string;
  extra?: string;
};

export type PreparedLead = {
  mailtoHref: string;
  subject: string;
  body: string;
};

/**
 * Single submit adapter for waitlist and business-inquiry capture.
 * Swap this file later for a HighLevel form or webhook without changing pages.
 */
export function prepareLead(kind: LeadKind, payload: LeadPayload = {}): PreparedLead {
  const subject = kind === "waitlist" ? emailCopy.waitlistSubject : emailCopy.inquirySubject;
  const hasContent = Boolean(payload.name || payload.email || payload.company || payload.businessType || payload.detail || payload.extra);
  const lines = [
    emailCopy.greeting,
    "",
    kind === "waitlist" ? emailCopy.waitlistIntent : emailCopy.inquiryIntent,
    "",
    `${emailCopy.nameLabel} ${payload.name?.trim() || emailCopy.notProvided}`,
    `${emailCopy.emailLabel} ${payload.email?.trim() || emailCopy.notProvided}`,
  ];

  if (kind === "inquiry") {
    lines.push(`${emailCopy.companyLabel} ${payload.company?.trim() || emailCopy.notProvided}`);
  }

  lines.push(`${emailCopy.typeLabel} ${payload.businessType?.trim() || emailCopy.notProvided}`);

  const detail = payload.detail?.trim();
  if (detail) {
    lines.push("", emailCopy.detailLabel, detail);
  }

  const extra = payload.extra?.trim();
  if (extra) {
    lines.push("", emailCopy.extraLabel, extra);
  }

  lines.push("", emailCopy.preparedOn);
  const body = hasContent ? lines.join("\n") : "";
  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;

  return { mailtoHref, subject, body };
}

export function confirmationFor(template: string, name: string) {
  const first = name.trim().split(/\s+/)[0] || name.trim();
  return template.replace("[first name]", first);
}
