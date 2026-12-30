/** Builds the draft a visitor sends from their own inbox. No backend involved. */
export interface EmailDraft {
  to: string;
  subject: string;
  body: string;
}

/** Opens a prefilled compose window in Gmail on the web. */
export function gmailUrl({ to, subject, body }: EmailDraft): string {
  const params = new URLSearchParams({ view: "cm", fs: "1", to, su: subject, body });
  // Real plus signs are already %2B here, so every "+" left is a space.
  return `https://mail.google.com/mail/?${params.toString().replaceAll("+", "%20")}`;
}

/** Opens a draft in the default mail app. RFC 6068 wants %20 and CRLF. */
export function mailtoUrl({ to, subject, body }: EmailDraft): string {
  const encode = (text: string) => encodeURIComponent(text.replace(/\r?\n/g, "\r\n"));
  return `mailto:${to}?subject=${encode(subject)}&body=${encode(body)}`;
}
