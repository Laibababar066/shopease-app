"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    if (!response) {
      setError("We could not reach the server. Please try again.");
      return;
    }
    const result = await response.json() as { message?: string; error?: string };
    if (!response.ok) {
      setError(result.error ?? "Please enter a valid email address.");
      return;
    }
    form.reset();
    setMessage(result.message ?? "You are on the list.");
  }

  return <div className="newsletter-signup">
    <form className="newsletter-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input id="newsletter-email" type="email" name="email" placeholder="Your email address" required data-testid="newsletter-email" />
      <button type="submit" data-testid="newsletter-submit">Sign me up <ArrowRight size={14} /></button>
    </form>
    {error && <p className="form-error" role="alert" data-testid="newsletter-error">{error}</p>}
    {message && <p className="form-success" role="status" data-testid="newsletter-success">{message}</p>}
  </div>;
}