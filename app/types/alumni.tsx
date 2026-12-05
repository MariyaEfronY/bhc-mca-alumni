export type Alumni = {
  id: number;
  name: string;
  department: string;
  year: number;
  company: string;
  role: string;
  location: string;
  image: string;
};

export type RegistrationValues = {
  name: string;
  email: string;
  department: string;
  year: string;
  company: string;
  role: string;
};

export type FormErrors = Partial<Record<keyof RegistrationValues, string>>;
