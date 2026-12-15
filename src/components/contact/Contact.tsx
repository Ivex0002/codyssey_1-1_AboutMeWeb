import { validateForm } from "./validateForm";
import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG } from "./emailjs";
import type { FormErrors, MyFormData } from "../../type/Form";

const INITIAL_FORM: MyFormData = {
  name: "",
  email: "",
  message: "",
};

const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } = EMAILJS_CONFIG;

export function Contact() {
  const [form, setForm] = useState<MyFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    const field = name as keyof MyFormData;

    setForm((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });

    setSuccess(false);
    setSubmitError("");
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateForm(form);

    setErrors(validationErrors);
    setSuccess(false);
    setSubmitError("");

    if (Object.keys(validationErrors).length > 0) return;

    setIsLoading(true);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        {
          publicKey: PUBLIC_KEY,
        },
      );

      setForm(INITIAL_FORM);
      setSuccess(true);
    } catch (error) {
      console.error("EmailJS 전송 실패:", error);
      setSubmitError("메시지 전송에 실패했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  }
  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-violet-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white";

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-12">
      <h2 className="mb-2 text-3xl font-bold">Contact</h2>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        문의 사항이나 의견을 남겨주세요.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="name" className="mb-2 block font-medium">
            이름
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="이름을 입력해주세요."
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block font-medium">
            이메일
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="example@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block font-medium">
            메시지
          </label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={6}
            className={inputClass}
            placeholder="메시지를 입력해주세요."
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-500">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "전송 중..." : "메시지 보내기"}
        </button>

        {success && (
          <p role="status" className="text-center text-sm text-green-600">
            메시지가 성공적으로 전송되었습니다.
          </p>
        )}

        {submitError && (
          <p role="alert" className="text-center text-sm text-red-500">
            {submitError}
          </p>
        )}
      </form>
    </section>
  );
}
// Contact 섹션에 문의 폼이 존재한다. (이름, 이메일, 메시지)
// 필수값 검증이 존재한다. (빈 필드 제출 불가)
// 이메일 형식 검증이 존재한다.
// 에러 메시지가 입력 필드 근처에 표시된다.
// 제출 시 event.preventDefault()로 기본 동작을 방지하고, 성공 메시지를 표시한다.

// 폼 실제 전송
// Formspree 또는 EmailJS를 연동하여 실제 이메일을 전송한다.
