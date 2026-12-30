import { useState, type ChangeEvent, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { z } from "zod";
import { Portrait } from "../components/graph/Portrait";
import { useLanguage } from "../context/LanguageContext";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { gmailUrl, mailtoUrl } from "../lib/contactEmail";

const MESSAGE_LIMIT = 1000;

// The site's CSP forbids eval, which Zod would otherwise probe for.
z.config({ jitless: true });

/** Messages are keys under `contact.errors` in content.ts. */
const contactSchema = z.object({
  type: z.string().min(1, "required"),
  subject: z.string().trim(),
  message: z.string().trim().min(1, "required").min(20, "tooShort").max(MESSAGE_LIMIT, "tooLong"),
});

type FormState = z.infer<typeof contactSchema>;
type FieldName = keyof FormState;

const INITIAL_STATE: FormState = { type: "", subject: "", message: "" };
const INQUIRY_TYPES = ["project", "job", "consultancy", "other"] as const;

/** Writes the email with the visitor and hands it to their own inbox. */
export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [drafted, setDrafted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  // Gmail's web composer ignores prefilled drafts on phones; the app takes mailto.
  const touch = useMediaQuery("(pointer: coarse)");
  const address = t("footer.email");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors: Partial<Record<FieldName, string>> = {};
      for (const [key, messages] of Object.entries(z.flattenError(result.error).fieldErrors)) {
        if (messages?.length) fieldErrors[key as FieldName] = messages[0];
      }
      setErrors(fieldErrors);
      setDrafted(false);
      const firstInvalid = (Object.keys(INITIAL_STATE) as FieldName[]).find(
        (key) => fieldErrors[key],
      );
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const { type, subject, message } = result.data;
    const typeLabel = t(`contact.types.${type}`);
    const draft = {
      to: address,
      subject: subject ? `${typeLabel}: ${subject}` : typeLabel,
      body: message,
    };

    setErrors({});
    setDrafted(true);

    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const useGmail = submitter ? submitter.value === "gmail" : !touch;
    if (useGmail) {
      window.open(gmailUrl(draft), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoUrl(draft);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setDrafted(false);
    if (errors[name as FieldName]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const errorFor = (name: FieldName) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="field-error">
        {t(`contact.errors.${errors[name]}`)}
      </p>
    );

  const required = <span aria-hidden="true"> *</span>;

  return (
    <div className="wrap contact">
      <div className="contact-text">
        <h2 id="contact-title">{t("contact.title")}</h2>
        <p className="mt-6 max-w-[46ch]">{t("contact.intro")}</p>
        <p className="mt-6">
          <a href={`mailto:${address}`} className="link text-[1.25rem] break-all">
            {address}
          </a>
        </p>
        <p className="mt-3">
          {t("contact.sideAvailability")}
          <br />
          {t("hero.card.locationValue")}
        </p>
      </div>

      <Portrait label={t("hero.faceLabel")} />

      <form onSubmit={handleSubmit} noValidate className="contact-form" aria-labelledby="contact-title">
        <fieldset className="field" aria-describedby={errors.type ? "contact-type-error" : undefined}>
          <legend className="mb-2">
            {t("contact.typeLabel")}
            {required}
          </legend>
          <div className="choices">
            {INQUIRY_TYPES.map((type) => (
              <label key={type}>
                <input
                  type="radio"
                  name="type"
                  value={type}
                  checked={form.type === type}
                  onChange={handleChange}
                  required
                />
                {t(`contact.types.${type}`)}
              </label>
            ))}
          </div>
          {errorFor("type")}
        </fieldset>

        <div className="field">
          <label htmlFor="contact-subject">{t("contact.subjectLabel")}</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            className="input"
            value={form.subject}
            onChange={handleChange}
            maxLength={120}
            placeholder={t("contact.subjectPlaceholder")}
          />
        </div>

        <div className="field">
          <div className="flex items-baseline justify-between gap-4">
            <label
              htmlFor="contact-message"
              className="leading-snug font-semibold text-(--ink)"
            >
              {t("contact.messageLabel")}
              {required}
            </label>
            <span
              className={`text-sm tabular-nums ${form.message.length > MESSAGE_LIMIT ? "field-error" : ""}`}
            >
              {form.message.length} / {MESSAGE_LIMIT}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            className="input"
            value={form.message}
            onChange={handleChange}
            rows={6}
            placeholder={t("contact.messagePlaceholder")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            required
          />
          {errorFor("message")}
        </div>

        <div>
          <div className="flex flex-wrap gap-3">
            {!touch && (
              <button type="submit" value="gmail" className="button button-primary max-sm:w-full">
                <Mail aria-hidden="true" />
                {t("contact.openGmail")}
              </button>
            )}
            <button
              type="submit"
              value="mailto"
              className={`button max-sm:w-full ${touch ? "button-primary" : "button-secondary"}`}
            >
              {t(touch ? "contact.writeEmail" : "contact.openMailApp")}
            </button>
          </div>
          <p role="status" className="mt-4 max-w-[58ch] text-[0.9375rem] leading-normal">
            {drafted ? `${t("contact.drafted")} ${address}.` : t("contact.hint")}
          </p>
        </div>
      </form>
    </div>
  );
}
