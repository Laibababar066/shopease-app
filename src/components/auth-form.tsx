"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";

type AuthFormProps = { mode: "login" | "register" };

export function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setSuccess("");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error ?? "We could not complete that request.");
        return;
      }
      setSuccess(isRegister ? "Your account has been created and you are signed in." : "You are signed in.");
    } catch {
      setError("We could not reach the server. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="container auth-page">
      <div className="auth-panel">
        <p className="eyebrow">Welcome {isRegister ? "to ShopEase" : "back"}</p>
        <h1>{isRegister ? "Create your account" : "Sign in"}</h1>
        <p className="auth-intro">{isRegister ? "Save your details and keep all your orders together." : "Sign in to see your orders and make checkout a little easier."}</p>
        <form className="form-stack" onSubmit={submit} noValidate data-testid={`${mode}-form`}>
          {isRegister && <Field label="Full name" name="name" testId="register-name" autoComplete="name" required minLength={2} />}
          <Field label="Email address" name="email" testId={`${mode}-email`} autoComplete="email" type="email" required />
          <label className="form-field" htmlFor={`${mode}-password`}>
            <span>Password</span>
            <div className="password-field">
              <input id={`${mode}-password`} name="password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} required minLength={isRegister ? 8 : undefined} data-testid={`${mode}-password`} />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} data-testid="password-toggle">
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {isRegister && <small>Use at least 8 characters.</small>}
          </label>
          {isRegister && <label className="form-field" htmlFor="register-confirm-password">
            <span>Confirm password</span>
            <input id="register-confirm-password" name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" required minLength={8} data-testid="register-confirm-password" />
          </label>}
          {error && <p className="form-error" role="alert" data-testid={`${mode}-error`}>{error}</p>}
          {success && <div className="success-panel" role="status" data-testid={`${mode}-success`}>
            <p>{success}</p><Link className="text-link" href="/profile">Go to your account</Link>
          </div>}
          <button className="button-primary form-submit" type="submit" disabled={pending} data-testid={`${mode}-submit`}>
            {pending ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? "Already have an account? " : "New to ShopEase? "}
          <Link href={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link>
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  testId,
  autoComplete,
  type = "text",
  required = false,
  minLength,
}: {
  label: string;
  name: string;
  testId: string;
  autoComplete: string;
  type?: string;
  required?: boolean;
  minLength?: number;
}) {
  return <label className="form-field" htmlFor={testId}>
    <span>{label}</span>
    <input id={testId} name={name} type={type} autoComplete={autoComplete} required={required} minLength={minLength} data-testid={testId} />
  </label>;
}