import { describe, expect, it } from "vitest";
import { gmailUrl, mailtoUrl } from "../contactEmail";

const draft = {
  to: "me@example.com",
  subject: "Consultoría: C++ & colas",
  body: "Hola,\n¿tienes 100% de disponibilidad?",
};

describe("contact email links", () => {
  it("round-trips every field through the Gmail compose link", () => {
    expect(gmailUrl(draft)).not.toContain("+");
    const url = new URL(gmailUrl(draft));
    expect(url.origin + url.pathname).toBe("https://mail.google.com/mail/");
    expect(url.searchParams.get("view")).toBe("cm");
    expect(url.searchParams.get("to")).toBe(draft.to);
    expect(url.searchParams.get("su")).toBe(draft.subject);
    expect(url.searchParams.get("body")).toBe(draft.body);
  });

  it("encodes mailto links with %20 and CRLF", () => {
    const url = mailtoUrl(draft);
    expect(url).toMatch(/^mailto:me@example\.com\?subject=/);
    expect(url).not.toContain("+");
    expect(url).toContain("Hola%2C%0D%0A");
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe(draft.subject);
    expect(params.get("body")).toBe(draft.body.replace("\n", "\r\n"));
  });
});
