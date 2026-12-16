"use client";

import { useState } from "react";
import { AnimatePresence, motion, useAnimate } from "framer-motion";
import { ui, type Locale } from "@/lib/content";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [scope, animateScope] = useAnimate<HTMLDivElement>();

  function triggerShake() {
    if (!scope.current) return;
    void animateScope(
      scope.current,
      { x: [0, -7, 7, -4, 4, 0] },
      { duration: 0.4, ease: "easeInOut" }
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    if (!payload.name || !payload.phone || !payload.message) {
      setStatus("error");
      setFeedback(
        locale === "ru"
          ? "Пожалуйста, заполните все поля."
          : "Please fill in all fields."
      );
      triggerShake();
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Request failed");
      }

      setStatus("success");
      setFeedback(ui.sent[locale]);
      form.reset();
    } catch {
      setStatus("error");
      setFeedback(ui.sendError[locale]);
      triggerShake();
    }
  }

  return (
    <div
      ref={scope}
      className={`contact-form-wrap${status === "success" ? " is-success" : ""}`}
    >
      <h3 className="contact-form-title">{ui.formTitle[locale]}</h3>
      <p className="contact-form-sub">
        {locale === "ru"
          ? "Оставьте сообщение, и наша команда свяжется с вами."
          : "Leave a message and our team will get back to you."}
      </p>
      <form onSubmit={onSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label className="field-label" htmlFor="name">
              {ui.name[locale]}
            </label>
            <input
              className="field-input"
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder={locale === "ru" ? "Иван Иванов" : "Your full name"}
              required
              disabled={status === "loading"}
            />
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="phone">
              {ui.phoneLabel[locale]}
            </label>
            <input
              className="field-input"
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+992 ___ __ __ __"
              required
              disabled={status === "loading"}
            />
          </div>
          <div className="form-field full">
            <label className="field-label" htmlFor="message">
              {ui.message[locale]}
            </label>
            <textarea
              className="field-input textarea"
              id="message"
              name="message"
              placeholder={ui.messagePlaceholder[locale]}
              required
              disabled={status === "loading"}
            />
          </div>
        </div>
        <div className="form-footer">
          <motion.button
            type="submit"
            className="btn-primary"
            disabled={status === "loading"}
            whileHover={status === "loading" ? undefined : { y: -1 }}
            whileTap={status === "loading" ? undefined : { scale: 0.97 }}
          >
            {status === "loading" ? ui.sending[locale] : ui.send[locale]}
            {status === "loading" ? (
              <span className="btn-spinner" aria-hidden="true" />
            ) : (
              <svg
                className="btn-arrow"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14m-6-5 5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </motion.button>
          <div className="form-status-slot" role="status" aria-live="polite">
            <AnimatePresence mode="wait">
              {feedback && (
                <motion.p
                  key={`${status}-${feedback}`}
                  className={`form-status ${status === "success" ? "success" : ""} ${
                    status === "error" ? "error" : ""
                  }`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  {status === "success" && (
                    <svg
                      className="form-status-check"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <motion.circle
                        cx="12"
                        cy="12"
                        r="9.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                      />
                      <motion.path
                        d="m8 12.2 2.8 2.8 5.2-5.6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.35, delay: 0.18, ease: EASE_EDITORIAL }}
                      />
                    </svg>
                  )}
                  <span>{feedback}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="form-note">
          {locale === "ru"
            ? "Нажимая «Отправить», вы соглашаетесь на обработку данных для обратной связи."
            : "By clicking Send, you agree to be contacted regarding your inquiry."}
        </p>
      </form>
    </div>
  );
}
