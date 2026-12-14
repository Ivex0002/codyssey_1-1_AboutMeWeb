import type { FormData } from "./Contact";

export type FormErrors = Partial<Record<keyof FormData, string>>;

export function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = "이름을 입력해주세요.";
  }

  if (!data.email.trim()) {
    errors.email = "이메일을 입력해주세요.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "올바른 이메일 형식이 아닙니다.";
  }

  if (!data.message.trim()) {
    errors.message = "메시지를 입력해주세요.";
  }

  return errors;
}
