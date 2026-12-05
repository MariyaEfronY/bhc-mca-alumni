import type { FormErrors, RegistrationValues } from "../types/alumni";

export const emptyForm: RegistrationValues = {
  name: "", email: "", department: "", year: "", company: "", role: "",
};

export function validateField(
  field: keyof RegistrationValues,
  value: string,
  existingEmails: string[] = []
): string {
  const v = value.trim();
  const maxYear = new Date().getFullYear() + 4;
  switch (field) {
    case "name":
      if (!v) return "Enter your full name.";
      if (v.length < 2) return "Name must be at least 2 characters.";
      if (v.length > 50) return "Name must be 50 characters or fewer.";
      if (!/^[A-Za-z][A-Za-z .'-]*$/.test(v)) return "Use letters, spaces, dots or hyphens only.";
      return "";
    case "email":
      if (!v) return "Enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email, like name@example.com.";
      if (existingEmails.includes(v.toLowerCase())) return "This email is already registered.";
      return "";
    case "department":
      return v ? "" : "Select your department.";
    case "year": {
      if (!v) return "Enter your passing out year.";
      if (!/^\d{4}$/.test(v)) return "Enter a 4-digit year.";
      const n = Number(v);
      if (n < 1950 || n > maxYear) return `Year must be between 1950 and ${maxYear}.`;
      return "";
    }
    case "company":
    case "role":
      return v.length > 60 ? "Keep this under 60 characters." : "";
  }
}

export function validateForm(values: RegistrationValues, existingEmails: string[]): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as (keyof RegistrationValues)[]).forEach((k) => {
    const msg = validateField(k, values[k], existingEmails);
    if (msg) errors[k] = msg;
  });
  return errors;
}
