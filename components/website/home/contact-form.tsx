"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Send } from "lucide-react";
import { contactSchema, inquiryTypes } from "@/zod/contact.schema";
import { departments } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<string, string[]>>;

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

export default function ContactForm() {
  const t = useTranslations("contact");
  const [type, setType] = useState<(typeof inquiryTypes)[number]>("appointment");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...Object.fromEntries(new FormData(form)), type };

    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const fieldError = (name: string) =>
    errors[name]?.[0] && <p className="mt-1 text-xs text-brand-red">{errors[name]?.[0]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl bg-white p-6 shadow-sm md:p-8">
      {/* Request type toggle */}
      <div>
        <span className="mb-2 block text-sm font-medium text-gray-700">{t("type")}</span>
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1">
          {inquiryTypes.map((it) => (
            <button
              key={it}
              type="button"
              onClick={() => setType(it)}
              aria-pressed={type === it}
              className={cn(
                "rounded-lg py-2 text-sm font-medium transition",
                type === it ? "bg-white text-brand shadow-sm" : "text-gray-600",
              )}
            >
              {t(it)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">{t("name")} *</label>
          <input id="name" name="name" className={inputClass} autoComplete="name" />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-gray-700">{t("phone")} *</label>
          <input id="phone" name="phone" type="tel" className={inputClass} autoComplete="tel" />
          {fieldError("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">{t("email")}</label>
        <input id="email" name="email" type="email" className={inputClass} autoComplete="email" />
        {fieldError("email")}
      </div>

      {type === "appointment" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="department" className="mb-1 block text-sm font-medium text-gray-700">{t("department")}</label>
            <select id="department" name="department" className={inputClass} defaultValue="">
              <option value="">{t("selectDepartment")}</option>
              {departments.map((d) => (
                <option key={d.slug} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="preferredDate" className="mb-1 block text-sm font-medium text-gray-700">{t("preferredDate")}</label>
            <input id="preferredDate" name="preferredDate" type="date" className={inputClass} />
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">{t("message")} *</label>
        <textarea id="message" name="message" rows={4} className={inputClass} />
        {fieldError("message")}
      </div>

      {status === "success" && (
        <p className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
          <CheckCircle2 size={16} /> {t("success")}
        </p>
      )}
      {status === "error" && <p className="rounded-lg bg-brand-red/10 p-3 text-sm text-brand-red">{t("error")}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3 font-semibold text-white transition hover:bg-brand disabled:opacity-60"
      >
        <Send size={17} />
        {status === "sending" ? t("sending") : t("submit")}
      </button>
    </form>
  );
}
