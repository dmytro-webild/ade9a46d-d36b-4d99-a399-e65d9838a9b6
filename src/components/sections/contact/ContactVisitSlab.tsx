import { useId, useState, type CSSProperties, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import JetexTitle from "@/components/kit/JetexTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import { directionsHref, emailHref, filledHours, phoneHref, todayKey, type VisitDetails } from "@/components/kit/visitDetails";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactVisitSlabProps = VisitDetails & {
  title?: string;
  serifTitle?: string;
  description?: string;
  openTitle?: string;
  findLabel?: string;
  callLabel?: string;
  writeLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  askTime?: boolean;
  nameLabel?: string;
  emailLabel?: string;
  dayLabel?: string;
  timeLabel?: string;
  messageLabel?: string;
  dataNote?: string;
  consentErrorText?: string;
  submitText?: string;
  sentText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const WAY_COLUMNS = ["", "", "lg:grid-cols-2", "lg:grid-cols-3"];

type FormFieldKey = "name" | "email" | "day" | "time" | "message" | "consent";
type FormErrors = Partial<Record<FormFieldKey, string>>;

const FIELD_ORDER: FormFieldKey[] = ["name", "email", "day", "time", "message", "consent"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactVisitSlab = ({
  title = "Speak",
  serifTitle = "With us",
  description,
  openTitle = "On the line",
  hours = [],
  address = "",
  phone = "",
  email = "",
  findLabel = "Find us",
  callLabel = "Call",
  writeLabel = "Write",
  imageSrc,
  imageAlt = "",
  askTime = false,
  nameLabel = "Name",
  emailLabel = "Email",
  dayLabel = "Day",
  timeLabel = "Time",
  messageLabel = "Message",
  dataNote = "Only the details needed to reply to your inquiry are collected — no marketing lists.",
  consentErrorText = "Please confirm that you agree to us using your details to reply to your inquiry.",
  submitText = "Send enquiry",
  sentText = "Thank you, we will reply soon",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel,
  className,
}: ContactVisitSlabProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const form = useSiteForm();
  const uid = useId();
  const [minDay] = useState(todayKey);
  const [consentChecked, setConsentChecked] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  const rows = filledHours(hours);
  const ways = [
    { label: findLabel, value: address, href: directionsHref(address), external: true },
    { label: callLabel, value: phone, href: phoneHref(phone), external: false },
    { label: writeLabel, value: email, href: emailHref(email), external: false },
  ].filter((way) => way.value.trim());
  const slab = rows.length > 0 || ways.length > 0;
  const longest = Math.max(4, ...`${title} ${serifTitle}`.split(/\s+/).map((word) => word.length));

  const clearFieldError = (field: FormFieldKey) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const data = new FormData(event.currentTarget);
    const getValue = (key: string) => {
      const value = data.get(key);
      return typeof value === "string" ? value.trim() : "";
    };

    const errors: FormErrors = {};
    if (!getValue("name")) {
      errors.name = "Please enter your name.";
    }

    const emailValue = getValue("email");
    if (!emailValue) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(emailValue)) {
      errors.email = "Please enter a valid email address.";
    }

    if (askTime) {
      const dayValue = getValue("day");
      if (!dayValue) {
        errors.day = "Please choose a day.";
      } else if (minDay && dayValue < minDay) {
        errors.day = "Please choose today or a future day.";
      }
      if (!getValue("time")) {
        errors.time = "Please choose a time.";
      }
    } else if (!getValue("message")) {
      errors.message = "Please enter a message.";
    }

    if (!consentChecked) {
      errors.consent = consentErrorText;
    }

    const firstInvalid = FIELD_ORDER.find((field) => Boolean(errors[field]));
    if (firstInvalid) {
      event.preventDefault();
      setFieldErrors(errors);
      document.getElementById(`${uid}-${firstInvalid}`)?.focus();
      return;
    }

    setFieldErrors({});
    form.onSubmit(event);
  };

  const errorTextClass = "text-[length:var(--text-small)] font-semibold text-[color-mix(in_srgb,var(--destructive)_58%,var(--secondary-foreground))]";

  return (
    <section
      aria-label={ariaLabel ?? [title, serifTitle].filter(Boolean).join(" ")}
      className={cn("relative bg-secondary pb-[var(--section-space)] pt-[calc(var(--section-space)+var(--bow))] text-secondary-foreground [--bow:clamp(2rem,5vw,4.5rem)]", className)}
      style={{
        maskImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0 0Q50 200 100 0V100H0Z'/%3E%3C/svg%3E\"), linear-gradient(black, black)",
        maskSize: "100% var(--bow), 100% calc(100% - var(--bow) + 1px)",
        maskPosition: "top, bottom",
        maskRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4.5rem)]">
        <div className="grid grid-cols-1 gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div style={{ "--fit": `${145 / longest}cqi` } as CSSProperties} className="flex w-full min-w-0 flex-col gap-[clamp(1rem,1.6vw,1.5rem)] [container-type:inline-size]">
            <JetexTitle heavy={title} serif={serifTitle} serifClassName="text-[color-mix(in_srgb,var(--accent)_56%,var(--secondary-foreground))]" className="text-[length:min(var(--text-h1),var(--fit))]" />
            {description && <p className="max-w-[24rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.4] text-secondary-foreground/85">{description}</p>}
            {dataNote && <p className="max-w-[24rem] text-pretty text-[length:var(--text-small)] leading-[1.5] text-secondary-foreground/75">{dataNote}</p>}
          </div>
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="min-w-0 self-start rounded-[var(--radius-card)]" contentClassName="rounded-[var(--radius-card)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_22%,transparent)]">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-describedby={dataNote ? `${uid}-note` : undefined}
              className="grid grid-cols-1 gap-x-[clamp(1.25rem,2.4vw,2rem)] gap-y-[clamp(1.25rem,2.2vw,1.75rem)] p-[clamp(1.25rem,3vw,2.5rem)] sm:grid-cols-2"
            >
              {form.honeypot}
              {dataNote && (
                <p id={`${uid}-note`} className="sr-only">
                  {dataNote}
                </p>
              )}
              <div className="flex min-w-0 flex-col gap-1">
                <label htmlFor={`${uid}-name`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">
                  {nameLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? `${uid}-name-error` : undefined}
                  autoComplete="name"
                  onChange={() => clearFieldError("name")}
                  className="min-h-11 w-full min-w-0 border-0 border-b border-secondary-foreground/45 bg-transparent py-2 text-[length:var(--text-body-lg)] transition-colors duration-[var(--dur-fast)] focus:border-[color-mix(in_srgb,var(--accent)_56%,var(--secondary-foreground))]"
                />
                {fieldErrors.name && (
                  <p id={`${uid}-name-error`} role="alert" className={errorTextClass}>
                    {fieldErrors.name}
                  </p>
                )}
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <label htmlFor={`${uid}-email`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">
                  {emailLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? `${uid}-email-error` : undefined}
                  autoComplete="email"
                  onChange={() => clearFieldError("email")}
                  className="min-h-11 w-full min-w-0 border-0 border-b border-secondary-foreground/45 bg-transparent py-2 text-[length:var(--text-body-lg)] transition-colors duration-[var(--dur-fast)] focus:border-[color-mix(in_srgb,var(--accent)_56%,var(--secondary-foreground))]"
                />
                {fieldErrors.email && (
                  <p id={`${uid}-email-error`} role="alert" className={errorTextClass}>
                    {fieldErrors.email}
                  </p>
                )}
              </div>
              {askTime && (
                <>
                  <div className="flex min-w-0 flex-col gap-1">
                    <label htmlFor={`${uid}-day`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">
                      {dayLabel} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${uid}-day`}
                      name="day"
                      type="date"
                      min={minDay}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(fieldErrors.day)}
                      aria-describedby={fieldErrors.day ? `${uid}-day-error` : undefined}
                      onChange={() => clearFieldError("day")}
                      className="min-h-11 w-full min-w-0 appearance-none rounded-none border-0 border-b border-secondary-foreground/45 bg-transparent py-2 text-[length:var(--text-body-lg)] transition-colors duration-[var(--dur-fast)] focus:border-[color-mix(in_srgb,var(--accent)_56%,var(--secondary-foreground))]"
                    />
                    {fieldErrors.day && (
                      <p id={`${uid}-day-error`} role="alert" className={errorTextClass}>
                        {fieldErrors.day}
                      </p>
                    )}
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <label htmlFor={`${uid}-time`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">
                      {timeLabel} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${uid}-time`}
                      name="time"
                      type="time"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(fieldErrors.time)}
                      aria-describedby={fieldErrors.time ? `${uid}-time-error` : undefined}
                      onChange={() => clearFieldError("time")}
                      className="min-h-11 w-full min-w-0 appearance-none rounded-none border-0 border-b border-secondary-foreground/45 bg-transparent py-2 text-[length:var(--text-body-lg)] transition-colors duration-[var(--dur-fast)] focus:border-[color-mix(in_srgb,var(--accent)_56%,var(--secondary-foreground))]"
                    />
                    {fieldErrors.time && (
                      <p id={`${uid}-time-error`} role="alert" className={errorTextClass}>
                        {fieldErrors.time}
                      </p>
                    )}
                  </div>
                </>
              )}
              <div className="flex min-w-0 flex-col gap-1 sm:col-span-2">
                <label htmlFor={`${uid}-message`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">
                  {messageLabel} {!askTime && <span aria-hidden="true">*</span>}
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  required={!askTime}
                  aria-required={!askTime}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? `${uid}-message-error` : undefined}
                  onChange={() => clearFieldError("message")}
                  rows={askTime ? 2 : 3}
                  className="w-full min-w-0 resize-none border-0 border-b border-secondary-foreground/45 bg-transparent py-2 text-[length:var(--text-body-lg)] leading-[1.45] transition-colors duration-[var(--dur-fast)] focus:border-[color-mix(in_srgb,var(--accent)_56%,var(--secondary-foreground))]"
                />
                {fieldErrors.message && (
                  <p id={`${uid}-message-error`} role="alert" className={errorTextClass}>
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <div className="flex min-h-11 items-start gap-3">
                  <input
                    id={`${uid}-consent`}
                    name="consent"
                    type="checkbox"
                    value="agreed"
                    checked={consentChecked}
                    onChange={(e) => {
                      setConsentChecked(e.target.checked);
                      if (e.target.checked) clearFieldError("consent");
                    }}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors.consent)}
                    aria-describedby={fieldErrors.consent ? `${uid}-consent-error` : undefined}
                    className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[color-mix(in_srgb,var(--accent)_56%,var(--secondary-foreground))]"
                  />
                  <label
                    htmlFor={`${uid}-consent`}
                    className="cursor-pointer text-pretty text-[length:var(--text-small)] leading-[1.5] text-secondary-foreground/90"
                  >
                    I agree to Galactic Web Development using my name, email, and message to reply to this inquiry, as described in the{" "}
                    <Link to="/privacy-policy" className="font-semibold underline underline-offset-4 hover:opacity-75">
                      Privacy Policy
                    </Link>
                    . <span aria-hidden="true">*</span>
                  </label>
                </div>
                {fieldErrors.consent && (
                  <p
                    id={`${uid}-consent-error`}
                    role="alert"
                    className={errorTextClass}
                  >
                    {fieldErrors.consent}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  className="btn-primary min-h-12 w-full max-w-full whitespace-normal disabled:cursor-default sm:w-auto"
                >
                  <span className="btn-label">
                    {form.sent ? sentText : form.sending ? sendingText : form.failed ? errorText : submitText}
                  </span>
                </button>
                <p
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "text-[length:var(--text-small)] font-medium",
                    form.failed
                      ? "text-[color-mix(in_srgb,var(--destructive)_58%,var(--secondary-foreground))]"
                      : "text-secondary-foreground/80",
                  )}
                >
                  {form.sent
                    ? sentText
                    : form.sending
                      ? sendingText
                      : form.failed
                        ? form.error || errorText
                        : "Required fields are marked *"}
                </p>
              </div>
            </form>
          </ColorBlockReveal>
        </div>

        {slab && (
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-muted"
            className="rounded-[var(--radius-card)] [--cut:clamp(2.75rem,7vw,6rem)] [clip-path:polygon(var(--cut)_0,100%_0,100%_100%,0_100%,0_var(--cut))]"
            contentClassName="bg-deep text-deep-foreground"
          >
            {(rows.length > 0 || imageSrc) && (
              <div className={cn("grid grid-cols-1", rows.length > 0 && imageSrc && "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]")}>
                {rows.length > 0 && (
                  <div className={cn("flex min-w-0 flex-col gap-[clamp(1.5rem,3vw,2.5rem)] px-[clamp(1.25rem,3.5vw,3.25rem)] pb-[clamp(1.5rem,3vw,2.5rem)] pt-[clamp(3.25rem,6vw,5rem)]", !imageSrc && "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")}>
                    <JetexTitle as="h3" heavy={openTitle} delay={0.5} className="text-[length:var(--text-h2)]" />
                    <ul className="flex flex-col">
                      {rows.map((row, index) => (
                        <li key={index} className="relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 py-[clamp(0.9rem,1.5vw,1.25rem)]">
                          <motion.div
                            aria-hidden="true"
                            initial={reduce ? false : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.6 }}
                            transition={{ duration: kit.slow, ease: kit.easeInOut, delay: 0.5 + index * 0.08 }}
                            className="absolute inset-x-0 top-0 h-px origin-left bg-current opacity-25"
                          />
                          <p className="text-[length:calc(var(--text-h3)*0.85)] font-[number:var(--heading-weight)] uppercase leading-[1] tracking-[var(--heading-tracking)] [font-stretch:78%]">{row.day}</p>
                          <p className="text-balance font-serif text-[length:calc(var(--text-h3)*0.9)] font-normal leading-[1.05] tabular-nums text-deep-foreground/85">{row.hours}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {imageSrc && (
                  <div className={cn("relative min-w-0", rows.length > 0 ? "aspect-[4/3] lg:aspect-auto lg:min-h-[24rem]" : "aspect-[4/3] lg:aspect-[21/9]")}>
                    <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.12} className="absolute inset-0 aspect-auto size-full rounded-none" />
                  </div>
                )}
              </div>
            )}
            {ways.length > 0 && (
              <ul className={cn("grid grid-cols-1 px-[clamp(1.25rem,3.5vw,3.25rem)] lg:px-0", WAY_COLUMNS[ways.length], rows.length > 0 || imageSrc ? "border-t border-deep-foreground/20" : "pt-[clamp(2.5rem,4vw,3.5rem)]")}>
                {ways.map((way) => (
                  <li key={way.href} className="min-w-0 border-b border-deep-foreground/20 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
                    <a href={way.href} target={way.external ? "_blank" : undefined} rel={way.external ? "noopener noreferrer" : undefined} className="flex h-full flex-col gap-2 py-[clamp(1.25rem,2.4vw,2rem)] transition-opacity duration-[var(--dur-fast)] hover:opacity-75 lg:px-[clamp(1.25rem,3.5vw,3.25rem)]">
                      <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">{way.label}</p>
                      <p className="text-pretty font-serif text-[length:calc(var(--text-h3)*0.75)] font-normal leading-[1.2] [overflow-wrap:anywhere]">{way.value}</p>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </ColorBlockReveal>
        )}
      </div>
    </section>
  );
};

export default ContactVisitSlab;
