"use client";

import { budgetOptions, serviceOptions, studio } from "@/lib/aurek";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FormEvent, KeyboardEvent as ReactKeyboardEvent, useEffect, useId, useRef, useState } from "react";

type Fields = {
  name: string;
  email: string;
  company: string;
  website: string;
  service: string;
  budget: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const initial: Fields = {
  name: "",
  email: "",
  company: "",
  website: "",
  service: "",
  budget: "",
  message: "",
};

export function ContactForm() {
  const reduce = useReducedMotion();
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setReady(false);
  }

  function validate(values: Fields): Errors {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please add a valid email.";
    }
    if (!values.service) next.service = "Select a service.";
    if (!values.budget) next.budget = "Select a budget range.";
    if (values.message.trim().length < 12) {
      next.message = "Share a little about the project — a sentence is enough.";
    }
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(fields);
    setErrors(next);
    const firstInvalid = (Object.keys(next) as (keyof Fields)[])[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const subject = `Project enquiry from ${fields.name.trim()}`;
    const body = [
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      `Company: ${fields.company.trim() || "—"}`,
      `Website: ${fields.website.trim() || "—"}`,
      `Service: ${fields.service}`,
      `Budget: ${fields.budget}`,
      "",
      fields.message.trim(),
    ].join("\n");

    window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setReady(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <Field
        id="name"
        label="Name"
        placeholder="Jane Cooper"
        required
        value={fields.name}
        error={errors.name}
        autoComplete="name"
        onChange={(value) => update("name", value)}
      />
      <Field
        id="email"
        label="Email"
        type="email"
        placeholder="jane@studio.com"
        required
        value={fields.email}
        error={errors.email}
        autoComplete="email"
        onChange={(value) => update("email", value)}
      />
      <Field
        id="company"
        label="Company"
        placeholder="Optional"
        value={fields.company}
        autoComplete="organization"
        onChange={(value) => update("company", value)}
      />
      <Field
        id="website"
        label="Website"
        placeholder="https://"
        value={fields.website}
        autoComplete="url"
        onChange={(value) => update("website", value)}
      />
      <Select
        id="service"
        label="Service"
        value={fields.service}
        error={errors.service}
        placeholder="Select a service"
        options={serviceOptions}
        onChange={(value) => update("service", value)}
      />
      <Select
        id="budget"
        label="Budget"
        value={fields.budget}
        error={errors.budget}
        placeholder="Select a range"
        options={budgetOptions}
        onChange={(value) => update("budget", value)}
      />
      <label className="block sm:col-span-2" htmlFor="message">
        <span className="text-[12px] uppercase tracking-[0.18em] text-muted">Project details</span>
        <textarea
          id="message"
          required
          rows={5}
          placeholder="Goals, timeline, links — anything that helps."
          value={fields.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
          className="mt-2 w-full resize-y border-b border-ink/20 bg-transparent py-3 text-[16px] font-normal outline-none placeholder:text-faint focus:border-ink"
        />
        {errors.message ? (
          <span id="message-error" className="mt-2 block text-sm text-danger">
            {errors.message}
          </span>
        ) : null}
      </label>
      <div className="sm:col-span-2">
        <p className="text-[14px] font-normal text-muted">
          By sending this you agree to the{" "}
          <a className="underline underline-offset-4" href="/privacy-policy">
            privacy policy
          </a>
          .
        </p>
        <motion.button
          type="submit"
          whileHover={reduce ? undefined : { y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.98 }}
          className="mt-5 inline-flex h-11 items-center rounded-full bg-ink px-5 text-[12px] font-medium text-white hover:bg-accent hover:text-ink"
        >
          Send message
        </motion.button>
        <AnimatePresence mode="wait">
          <motion.p
            key={ready ? "ready" : "hint"}
            aria-live="polite"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            className="mt-3 text-sm text-muted"
          >
            {ready ? "Your email app should open with this note ready to send." : "Replies within one working day."}
          </motion.p>
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
  required,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-[12px] uppercase tracking-[0.18em] text-muted">{label}</span>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-[16px] font-normal outline-none placeholder:text-faint focus:border-ink"
      />
      {error ? (
        <span id={`${id}-error`} className="mt-2 block text-sm text-danger">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function Select({
  id,
  label,
  value,
  error,
  placeholder,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  placeholder: string;
  options: readonly string[] | string[];
  onChange: (value: string) => void;
}) {
  const reduce = useReducedMotion();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(Math.max(0, options.indexOf(value)));

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(option: string) {
    onChange(option);
    setOpen(false);
  }

  function onTriggerKey(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
      setActive(Math.max(0, options.indexOf(value)));
    }
  }

  function onListKey(event: ReactKeyboardEvent<HTMLUListElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => (current + 1) % options.length);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => (current - 1 + options.length) % options.length);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      choose(options[active]);
    }
  }

  return (
    <div ref={rootRef} className="relative block">
      <span id={`${id}-label`} className="text-[12px] uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${id}-label`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onTriggerKey}
        className={`mt-2 flex w-full items-center justify-between gap-3 border-b bg-transparent py-3 text-left text-[16px] font-normal outline-none transition-colors focus-visible:border-ink ${
          open ? "border-ink" : "border-ink/20"
        } ${value ? "text-ink" : "text-faint"}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <span
          aria-hidden
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/15 text-[12px] text-ink transition-transform duration-300 ${
            open ? "rotate-180 bg-ink text-white" : "bg-transparent"
          }`}
        >
          ↓
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id={listId}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: [0.76, 0, 0.24, 1] }}
            onKeyDown={onListKey}
            className="absolute top-[calc(100%+8px)] right-0 left-0 z-30 overflow-hidden rounded-[16px] border border-line bg-white py-2 shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
          >
            {options.map((option, index) => {
              const selected = value === option;
              const highlighted = active === index;
              return (
                <li key={option} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onClick={() => choose(option)}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left text-[15px] transition-colors ${
                      highlighted || selected ? "bg-sand text-ink" : "text-ink/80 hover:bg-sand"
                    }`}
                  >
                    <span>{option}</span>
                    {selected ? <span className="h-1.5 w-1.5 rounded-full bg-accent" /> : null}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>

      {error ? (
        <span id={`${id}-error`} className="mt-2 block text-sm text-danger">
          {error}
        </span>
      ) : null}
    </div>
  );
}
