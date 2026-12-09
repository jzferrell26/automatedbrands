import { contactEmail } from "@/lib/site";
import { emailCopy } from "@/content/site";

export type LeadKind = "project";

export type LeadPayload = {
  name?: string;
  email?: string;
  company?: string;
  need?: string;
  goal?: string;
  aiComfort?: string;
};

export type PreparedLead = {
  mailtoHref: string;
  subject: string;
  body: string;
};

/**
 * Single submit adapter for the project brief.
 * Swap this file later for a real endpoint without changing pages.
 */
export function prepareLead(_kind: LeadKind, payload: LeadPayload = {}): PreparedLead {
  const subject = emailCopy.projectSubject;
  const hasContent = Boolean(payload.name || payload.email || payload.company || payload.need || payload.goal || payload.aiComfort);
  const lines = [
    emailCopy.greeting,
    "",
    emailCopy.projectIntent,
    "",
    `${emailCopy.nameLabel} ${payload.name?.trim() || emailCopy.notProvided}`,
    `${emailCopy.emailLabel} ${payload.email?.trim() || emailCopy.notProvided}`,
    `${emailCopy.companyLabel} ${payload.company?.trim() || emailCopy.notProvided}`,
    `${emailCopy.needLabel} ${payload.need?.trim() || emailCopy.notProvided}`,
    `${emailCopy.aiLabel} ${payload.aiComfort?.trim() || emailCopy.notProvided}`,
  ];

  const goal = payload.goal?.trim();
  if (goal) {
    lines.push("", emailCopy.goalLabel, goal);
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

export function calendarUrl() {
  return (process.env.NEXT_PUBLIC_CALENDAR_URL || "").trim();
}
