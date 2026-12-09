"use client";

import { useRef, useState, type FormEvent } from "react";
import { contactEmail } from "@/lib/site";
import { calendarUrl, confirmationFor, prepareLead } from "@/lib/lead-capture";
import { aiComfortOptions, calendar, forms, serviceOptions } from "@/content/site";
import { Arrow } from "./brand";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function LeadForm({ presetService = "" }: { presetService?: string }) {
  const formCopy = forms.project;
  const preset = presetService;
  const [draft, setDraft] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const emptyLead = prepareLead("project");
  const bookedUrl = calendarUrl();

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) || "").trim();
    const name = read("name");
    const email = read("email");
    const company = read("company");
    const need = read("need");
    const goal = read("goal");
    const aiComfort = read("aiComfort");
    const consented = data.get("consent") === "on";
    const message = !need ? formCopy.needError
      : !company ? formCopy.companyError
      : !name ? formCopy.nameError
      : !isEmail(email) ? formCopy.emailError
      : goal.length < 20 ? formCopy.goalError
      : !aiComfort ? formCopy.aiError
      : !consented ? formCopy.consentError
      : "";
    if (message) {
      setError(message);
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }
    setError("");
    const lead = prepareLead("project", { name, email, company, need, goal, aiComfort });
    setDraft(lead.body);
    setConfirmation(confirmationFor(formCopy.confirmation, name));
    requestAnimationFrame(() => {
      resultRef.current?.focus({ preventScroll: true });
      resultRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  function edit() {
    setDraft("");
    setConfirmation("");
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>("input[name='name']")?.focus());
  }

  const mailtoWithBody = draft
    ? `mailto:${contactEmail}?subject=${encodeURIComponent(emptyLead.subject)}&body=${encodeURIComponent(draft)}`
    : emptyLead.mailtoHref;

  return (
    <div className="inquiry-form" id="project-form">
      <noscript>
        <style>{`.inquiry-form form { display: none; } .inquiry-form .no-js-contact { display: block; }`}</style>
      </noscript>
      <div className="no-js-contact">
        <h2>{formCopy.heading}</h2>
        <a href={emptyLead.mailtoHref} className="text-link">{formCopy.submit} <Arrow diagonal /></a>
      </div>
      <form ref={formRef} onSubmit={prepare} onInput={() => setError("")} hidden={Boolean(draft)}>
        <h2>{formCopy.heading}</h2>
        <label className="field" htmlFor="project-need">
          {formCopy.needLabel}
          <select id="project-need" name="need" required defaultValue={preset}>
            <option value="" disabled>{formCopy.needPlaceholder}</option>
            {serviceOptions.map(option => <option key={option.value} value={option.label}>{option.label}</option>)}
          </select>
        </label>
        <p className="field-hint">{formCopy.needConfirm}</p>
        <label className="field" htmlFor="project-company">
          {formCopy.companyLabel}
          <input id="project-company" name="company" autoComplete="organization" required maxLength={180} placeholder={formCopy.companyPlaceholder} />
        </label>
        <div className="field-row">
          <label htmlFor="project-name">
            {formCopy.nameLabel}
            <input id="project-name" name="name" autoComplete="name" required maxLength={100} placeholder={formCopy.namePlaceholder} />
          </label>
          <label htmlFor="project-email">
            {formCopy.emailLabel}
            <input id="project-email" name="email" type="email" autoComplete="email" required maxLength={180} placeholder={formCopy.emailPlaceholder} />
          </label>
        </div>
        <label className="field" htmlFor="project-goal">
          {formCopy.goalLabel}
          <textarea id="project-goal" name="goal" placeholder={formCopy.goalPlaceholder} rows={3} required minLength={20} maxLength={500} />
        </label>
        <label className="field" htmlFor="project-ai">
          {formCopy.aiLabel}
          <select id="project-ai" name="aiComfort" required defaultValue="">
            <option value="" disabled>{formCopy.aiPlaceholder}</option>
            {aiComfortOptions.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <label className="consent-field" htmlFor="project-consent">
          <input id="project-consent" name="consent" type="checkbox" required />
          <span>{formCopy.consent}</span>
        </label>
        {error ? <p ref={errorRef} className="form-error" role="alert" tabIndex={-1}>{error}</p> : null}
        <button className="button form-submit" type="submit">{formCopy.submit} <Arrow /></button>
        <p className="form-disclosure">{formCopy.privacy}</p>
      </form>
      <div ref={resultRef} className="inquiry-result" hidden={!draft} tabIndex={-1} aria-labelledby="project-review-title">
        <h2 id="project-review-title">{formCopy.heading}</h2>
        <p role="status">{confirmation}</p>
        <label htmlFor="project-draft">{formCopy.heading}<textarea id="project-draft" value={draft} readOnly rows={11} /></label>
        <div className="result-actions">
          <a className="button" href={mailtoWithBody}>{formCopy.openDraft} <Arrow diagonal /></a>
          {bookedUrl ? (
            <a className="button" href={bookedUrl}>{calendar.label}</a>
          ) : (
            <a className="button" href="#" aria-disabled="true" tabIndex={-1}>{calendar.label}</a>
          )}
        </div>
        <button className="edit-introduction" type="button" onClick={edit}>{formCopy.submit}</button>
      </div>
    </div>
  );
}
