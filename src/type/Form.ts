export type MyFormData = {
  name: string;
  email: string;
  message: string;
};

export type FormErrors = Partial<Record<keyof MyFormData, string>>;
