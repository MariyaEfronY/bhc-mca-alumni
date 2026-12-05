"use client";
import { useState } from "react";
import type { FormErrors, RegistrationValues } from "../types/alumni";
import { departments } from "../data/content";
import { emptyForm, validateField, validateForm } from "../utils/validation";
import Modal from "./Modal";

type Props = {
  existingEmails: string[];
  onClose: () => void;
  onSubmit: (values: RegistrationValues) => void;
};

type Field = keyof RegistrationValues;

export default function RegistrationModal({ existingEmails, onClose, onSubmit }: Props) {
  const [values, setValues] = useState<RegistrationValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [shake, setShake] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const change = (f: Field, v: string) => {
    setValues((p) => ({ ...p, [f]: v }));
    if (touched[f]) setErrors((p) => ({ ...p, [f]: validateField(f, v, existingEmails) }));
  };
  const blur = (f: Field) => {
    setTouched((p) => ({ ...p, [f]: true }));
    setErrors((p) => ({ ...p, [f]: validateField(f, values[f], existingEmails) }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateForm(values, existingEmails);
    setErrors(found);
    setTouched({ name: true, email: true, department: true, year: true, company: true, role: true });
    if (Object.keys(found).length) {
      setShake(true);
      setTimeout(() => setShake(false), 450);
      setTimeout(() => document.querySelector<HTMLElement>('.register-popup [aria-invalid="true"]')?.focus(), 60);
      return;
    }
    setSubmitting(true);
    setTimeout(() => onSubmit(values), 900);
  };

  const field = (f: Field, label: string, input: React.ReactNode) => (
    <label className={errors[f] && touched[f] ? "has-error" : ""}>
      {label}
      {input}
      {errors[f] && touched[f] && <span className="field-error" role="alert">{errors[f]}</span>}
    </label>
  );

  const common = (f: Field) => ({
    name: f,
    value: values[f],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => change(f, e.target.value),
    onBlur: () => blur(f),
    "aria-invalid": !!(errors[f] && touched[f]),
  });

  return (
    <Modal onClose={onClose} label="Alumni registration">
      <form className={`register-popup ${shake ? "shake" : ""}`} onSubmit={submit} noValidate>
        <span className="section-tag">JOIN OUR NETWORK</span>
        <h2>Alumni Registration</h2>
        {field("name", "Full Name", <input {...common("name")} placeholder="Enter your name" autoComplete="name" />)}
        {field("email", "Email", <input {...common("email")} type="email" placeholder="you@example.com" autoComplete="email" />)}
        {field("department", "Department",
          <select {...common("department")}>
            <option value="">Select Department</option>
            {departments.slice(1).map((d) => <option key={d}>{d}</option>)}
          </select>
        )}
        {field("year", "Passing Out Year", <input {...common("year")} inputMode="numeric" maxLength={4} placeholder="2022" />)}
        {field("company", "Current Company (optional)", <input {...common("company")} placeholder="Company name" />)}
        {field("role", "Designation (optional)", <input {...common("role")} placeholder="Your job title" />)}
        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? (<><span className="spinner" />Registering…</>) : "Register as alumni"}
        </button>
        <small>Demo registration only. Data is not saved permanently.</small>
      </form>
    </Modal>
  );
}
