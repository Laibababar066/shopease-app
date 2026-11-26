"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setError("");
    setSuccess("");
    const data = Object.fromEntries(new FormData(form).entries());
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => null);
    setPending(false);
    if (!response) {
      setError("We could not reach the server. Please try again.");
      return;
    }
    const result = await response.json() as { error?: string; message?: string };
    if (!response.ok) {
      setError(result.error ?? "Your message could not be sent.");
      return;
    }
    form.reset();
    setSuccess(result.message ?? "Your message has been sent.");
  }

  return (
    <form className="contact-form" onSubmit={submit} data-testid="contact-form">
      <label className="form-field" htmlFor="contact-name"><span>Name</span><input id="contact-name" name="name" autoComplete="name" required minLength={2} data-testid="contact-name" /></label>
      <label className="form-field" htmlFor="contact-email"><span>Email address</span><input id="contact-email" name="email" type="email" autoComplete="email" required data-testid="contact-email" /></label>
      <label className="form-field" htmlFor="contact-subject"><span>Subject</span><input id="contact-subject" name="subject" required minLength={3} data-testid="contact-subject" /></label>
      <label className="form-field" htmlFor="contact-message"><span>Message</span><textarea id="contact-message" name="message" required minLength={10} data-testid="contact-message" /></label>
      {error && <p className="form-error" role="alert" data-testid="contact-error">{error}</p>}
      {success && <p className="form-success" role="status" data-testid="contact-success">{success}</p>}
      <button className="button-primary" type="submit" disabled={pending} data-testid="contact-submit">{pending ? "Sending..." : "Send message"}</button>
    </form>
  );
}