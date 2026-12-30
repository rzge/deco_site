"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { trackGoal } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { siteConfig } from "@/lib/site";

type FieldName = "name" | "phone" | "email" | "comment" | "consent";
type FieldErrors = Partial<Record<FieldName, string>>;

type ApiResponse =
  | { ok: true; leadId: string }
  | {
      ok: false;
      message?: string;
      errors?: FieldErrors;
    };

type Status = "idle" | "submitting" | "success" | "error";

const PHONE_DIGITS = /\D/g;

function validate(values: {
  name: string;
  phone: string;
  email: string;
  comment: string;
  consent: boolean;
}): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const comment = values.comment.trim();
  const digits = phone.replace(PHONE_DIGITS, "");

  if (name.length < 2) errors.name = "Укажите имя — минимум 2 символа.";
  if (name.length > 80) errors.name = "Слишком длинное имя.";
  if (!phone) {
    errors.phone = "Укажите телефон для связи.";
  } else if (!/^[+\d\s().-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
    errors.phone = "Проверьте номер телефона.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Проверьте адрес электронной почты.";
  }
  if (email.length > 120) errors.email = "Слишком длинный адрес почты.";
  if (comment.length > 2000) errors.comment = "Сократите комментарий до 2000 символов.";
  if (!values.consent) {
    errors.consent = "Без согласия на обработку данных мы не сможем принять заявку.";
  }
  return errors;
}

export function LeadForm({
  source,
  tone = "dark",
  preview = false,
}: {
  source: string;
  tone?: "dark" | "light";
  preview?: boolean;
}) {
  const baseId = useId().replace(/:/g, "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [generalError, setGeneralError] = useState("");
  const startedRef = useRef(false);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const onFirstFocus = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackGoal("form_start");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (preview || status === "submitting") return;

    const nextErrors = validate({ name, phone, email, comment, consent });
    setErrors(nextErrors);
    setGeneralError("");
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          comment: comment.trim(),
          consent: true,
          website,
          startedAt,
          source,
          pageUrl: window.location.pathname,
          referrer: document.referrer,
          utm: getAttribution(),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | ApiResponse
        | null;

      if (!response.ok || !data || !data.ok) {
        setStatus("error");
        if (data && "errors" in data && data.errors) {
          setErrors(data.errors);
        }
        setGeneralError(
          data && "message" in data && data.message
            ? data.message
            : "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.",
        );
        return;
      }

      trackGoal("lead_submit");
      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setComment("");
      setConsent(false);
      setWebsite("");
      setStartedAt(Date.now());
    } catch {
      setStatus("error");
      setGeneralError(
        "Не удалось связаться с сервером. Проверьте соединение или позвоните нам.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className={`lead-form lead-form--success lead-form--${tone}`}
        role="status"
        aria-live="polite"
      >
        <span className="lead-form__success-mark" aria-hidden="true">
          ✓
        </span>
        <h3>Заявка отправлена</h3>
        <p>
          Спасибо! Мы получили ваш запрос и свяжемся с вами в рабочее время.
        </p>
        <button
          type="button"
          className="btn btn--outline btn--small"
          onClick={() => setStatus("idle")}
        >
          Отправить ещё одну заявку
        </button>
      </div>
    );
  }

  const describedBy = (field: FieldName) =>
    errors[field] ? `${baseId}-${field}-error` : undefined;

  return (
    <form
      className={`lead-form lead-form--${tone}`}
      onSubmit={handleSubmit}
      noValidate
      onFocus={onFirstFocus}
      aria-label="Форма заявки"
    >
      <div className="lead-form__trap" aria-hidden="true">
        <label htmlFor={`${baseId}-website`}>Website</label>
        <input
          id={`${baseId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {preview && (
        <p className="lead-form__preview-note" role="note">
          Предварительный просмотр дизайна. Отправка заявок на этой версии
          отключена.
        </p>
      )}

      <fieldset className="lead-form__fieldset" disabled={preview}>
        <div className="lead-form__grid">
        <div className="field">
          <label htmlFor={`${baseId}-name`}>
            Имя <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            placeholder="Как к вам обращаться"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          {errors.name && (
            <p id={`${baseId}-name-error`} className="field__error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor={`${baseId}-phone`}>
            Телефон <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            placeholder="+7 (___) ___-__-__"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
          {errors.phone && (
            <p id={`${baseId}-phone-error`} className="field__error">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor={`${baseId}-email`}>Email</label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            placeholder="you@example.ru"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          {errors.email && (
            <p id={`${baseId}-email-error`} className="field__error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor={`${baseId}-comment`}>Задача</label>
          <input
            id={`${baseId}-comment`}
            name="comment"
            type="text"
            aria-invalid={Boolean(errors.comment)}
            aria-describedby={describedBy("comment")}
            placeholder="Материал, размеры, количество"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          />
          {errors.comment && (
            <p id={`${baseId}-comment-error`} className="field__error">
              {errors.comment}
            </p>
          )}
        </div>
      </div>

      <p className="lead-form__hint">
        Прикрепить чертёж можно письмом на{" "}
        <a href={siteConfig.emailHref} data-goal="email_click">
          {siteConfig.email}
        </a>
        . В комментарии не указывайте паспортные и другие чувствительные
        данные.
      </p>

      <div className="lead-form__consent">
        <input
          id={`${baseId}-consent`}
          name="consent"
          type="checkbox"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={describedBy("consent")}
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
        />
        <div>
          <label htmlFor={`${baseId}-consent`}>
            Я даю согласие на обработку персональных данных.
          </label>
          <p className="lead-form__legal">
            Условия обработки — в{" "}
            <Link href={siteConfig.policyPath}>Политике</Link> и{" "}
            <Link href={siteConfig.consentPath}>Согласии</Link>.
          </p>
          {errors.consent && (
            <p id={`${baseId}-consent-error`} className="field__error">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {generalError && (
        <p className="lead-form__error" role="alert">
          {generalError}
        </p>
      )}

      <div className="lead-form__footer">
        <button
          type="submit"
          className="btn btn--brass"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Отправляем…" : "Отправить заявку"}
        </button>
        <p className="lead-form__note">
          Отвечаем в рабочее время. Ваши данные используем только для связи по
          заявке.
        </p>
      </div>
      </fieldset>
    </form>
  );
}
