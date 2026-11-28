"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

interface ContactFormProps {
  email: string;
  /** Formspree form ID; when empty the form opens the visitor's email client instead. */
  formspreeId?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({ email, formspreeId }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    if (!formspreeId) {
      const subject = encodeURIComponent(`Enquiry via portfolio from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card-static space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">
          Name
          <input name="name" type="text" required autoComplete="name" className="input mt-1.5" />
        </label>
        <label className="block text-sm font-medium text-ink">
          Email
          <input name="email" type="email" required autoComplete="email" className="input mt-1.5" />
        </label>
      </div>
      <label className="block text-sm font-medium text-ink">
        Message
        <textarea name="message" required rows={5} className="input mt-1.5 resize-y" />
      </label>
      {/* Honeypot field for Formspree spam filtering — hidden from people and screen readers. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "sending" ? "Sending…" : formspreeId ? "Send message" : "Open in email app"}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" && <span className="text-accent">Thank you — your message has been sent.</span>}
          {status === "error" && (
            <span className="text-gold">
              Something went wrong. Please email{" "}
              <a href={`mailto:${email}`} className="underline">
                {email}
              </a>
              .
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
