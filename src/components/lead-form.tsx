"use client";

import { useRef, useState, type FormEvent } from "react";
import { contactEmail } from "@/lib/site";
import { confirmationFor, prepareLead, type LeadKind } from "@/lib/lead-capture";
import { businessTypes, forms, restrictedTypes } from "@/content/site";
import { Arrow } from "./brand";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** A local email-draft helper. No backend submission, storage, or implied receipt. */
export function LeadForm({ kind }: { kind: LeadKind }) {
  const formCopy = forms[kind];
  const [draft, setDraft] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [businessType, setBusinessType] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const emptyLead = prepareLead(kind);
  const restricted = restrictedTypes.includes(businessType as (typeof restrictedTypes)[number]);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) || "").trim();
    const name = read("name");
    const email = read("email");
    const company = read("company");
    const type = read("businessType");
    const detail = read("detail");
    const extra = read("extra");
    const consented = data.get("consent") === "on";
    const message = !name ? formCopy.nameError
      : !isEmail(email) ? formCopy.emailError
      : !type ? formCopy.typeError
      : !consented ? formCopy.consentError
      : kind === "inquiry" && detail.length < 20 ? forms.inquiry.detailError : "";
    if (message) {
      setError(message);
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }
    setError("");
    const lead = prepareLead(kind, { name, email, company, businessType: type, detail, extra });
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
    <div className="inquiry-form" id={kind === "waitlist" ? "waitlist-form" : "business-form"}>
      <noscript>
        <style>{`.inquiry-form form { display: none; } .inquiry-form .no-js-contact { display: block; }`}</style>
      </noscript>
      <div className="no-js-contact">
        <h2>{formCopy.heading}</h2>
        <p>{formCopy.intro}</p>
        <a href={emptyLead.mailtoHref} className="text-link">{formCopy.submit} <Arrow diagonal /></a>
      </div>
      <form ref={formRef} onSubmit={prepare} onInput={() => setError("")} hidden={Boolean(draft)}>
        <h2>{formCopy.heading}</h2>
        <p className="form-intro">{formCopy.intro}</p>
        <div className="field-row">
          <label htmlFor={`${kind}-name`}>
            {formCopy.nameLabel}
            <input id={`${kind}-name`} name="name" autoComplete="name" required maxLength={100} placeholder={formCopy.namePlaceholder} />
          </label>
          <label htmlFor={`${kind}-email`}>
            {formCopy.emailLabel}
            <input id={`${kind}-email`} name="email" type="email" autoComplete="email" required maxLength={180} placeholder={formCopy.emailPlaceholder} />
          </label>
        </div>
        {kind === "inquiry" ? (
          <label className="field" htmlFor={`${kind}-company`}>
            {forms.inquiry.companyLabel}
            <input id={`${kind}-company`} name="company" autoComplete="organization" maxLength={180} placeholder={forms.inquiry.companyPlaceholder} />
          </label>
        ) : null}
        <label className="field" htmlFor={`${kind}-type`}>
          {formCopy.typeLabel}
          <select
            id={`${kind}-type`}
            name="businessType"
            required
            defaultValue=""
            onChange={event => setBusinessType(event.target.value)}
          >
            <option value="" disabled>{formCopy.typePlaceholder}</option>
            {businessTypes.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <p className="field-hint">{formCopy.typeConfirm}</p>
        {kind === "inquiry" ? (
          <>
            <label className="field" htmlFor={`${kind}-detail`}>
              {forms.inquiry.detailLabel}
              <textarea id={`${kind}-detail`} name="detail" placeholder={forms.inquiry.detailPlaceholder} rows={4} required minLength={20} maxLength={1000} aria-describedby={`${kind}-detail-hint`} />
            </label>
            <p id={`${kind}-detail-hint`} className="field-hint">{forms.inquiry.detailHint}</p>
            <label className="field" htmlFor={`${kind}-extra`}>
              {forms.inquiry.extraLabel}
              <textarea id={`${kind}-extra`} name="extra" placeholder={forms.inquiry.extraPlaceholder} rows={3} maxLength={700} />
            </label>
          </>
        ) : null}
        <label className="consent-field" htmlFor={`${kind}-consent`}>
          <input id={`${kind}-consent`} name="consent" type="checkbox" required />
          <span>{formCopy.consent}</span>
        </label>
        {restricted ? <p className="form-notice" role="status">{formCopy.restrictedNotice}</p> : null}
        {error ? <p ref={errorRef} className="form-error" role="alert" tabIndex={-1}>{error}</p> : null}
        <button className="button button-dark form-submit" type="submit">{formCopy.submit} <Arrow /></button>
        <p className="form-disclosure">{formCopy.privacy}</p>
      </form>
      <div ref={resultRef} className="inquiry-result" hidden={!draft} tabIndex={-1} aria-labelledby={`${kind}-review-title`}>
        <h2 id={`${kind}-review-title`}>{formCopy.heading}</h2>
        <p role="status">{confirmation}</p>
        <label htmlFor={`${kind}-draft`}>{formCopy.heading}<textarea id={`${kind}-draft`} value={draft} readOnly rows={11} /></label>
        <div className="result-actions">
          <a className="button button-dark" href={mailtoWithBody}>{formCopy.openDraft} <Arrow diagonal /></a>
        </div>
        <button className="edit-introduction" type="button" onClick={edit}>← {formCopy.submit}</button>
      </div>
    </div>
  );
}
