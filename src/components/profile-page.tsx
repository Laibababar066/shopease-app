"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";

type ProfileData = { name: string; email: string; phone: string; address: string; city: string; postalCode: string };
const emptyProfile: ProfileData = { name: "", email: "", phone: "", address: "", city: "", postalCode: "" };

export function ProfilePage() {
  const [profile, setProfile] = useState(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [logoutPending, setLogoutPending] = useState(false);

  useEffect(() => {
    fetch("/api/profile").then(async (response) => {
      if (response.status === 401) {
        setSignedOut(true);
        return;
      }
      if (!response.ok) throw new Error("Your profile could not be loaded.");
      const result = await response.json() as { user: ProfileData };
      setProfile(result.user);
    }).catch((error: unknown) => setProfileError(error instanceof Error ? error.message : "Your profile could not be loaded."))
      .finally(() => setLoading(false));
  }, []);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileError("");
    setProfileMessage("");
    const response = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    }).catch(() => null);
    if (!response) {
      setProfileError("We could not reach the server. Please try again.");
      return;
    }
    const result = await response.json() as { user?: ProfileData; error?: string; message?: string };
    if (!response.ok || !result.user) {
      setProfileError(result.error ?? "Your profile could not be updated.");
      return;
    }
    setProfile(result.user);
    setProfileMessage(result.message ?? "Your profile has been updated.");
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPasswordError("");
    setPasswordMessage("");
    const formData = new FormData(form);
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");
    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }
    const response = await fetch("/api/profile/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    }).catch(() => null);
    if (!response) {
      setPasswordError("We could not reach the server. Please try again.");
      return;
    }
    const result = await response.json() as { error?: string; message?: string };
    if (!response.ok) {
      setPasswordError(result.error ?? "Your password could not be changed.");
      return;
    }
    form.reset();
    setPasswordMessage(result.message ?? "Your password has been changed.");
  }

  async function logout() {
    setLogoutPending(true);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    setSignedOut(true);
    setLogoutPending(false);
  }

  function update(key: keyof ProfileData, value: string) {
    setProfile((current) => ({ ...current, [key]: value }));
  }

  if (loading) return <div className="container checkout-loading" role="status">Loading your account...</div>;
  if (signedOut) return <div className="container"><header className="page-intro"><p className="eyebrow">Your account</p><h1>Sign in to ShopEase</h1><p>Your profile and order history are available after signing in.</p></header><div className="profile-auth-links"><Link className="button-primary" href="/login">Sign in</Link><Link className="button-secondary" href="/register">Create an account</Link></div></div>;

  return (
    <div className="container">
      <header className="page-intro profile-intro"><div><p className="eyebrow">Your account</p><h1>Hello, {profile.name.split(" ")[0]}.</h1><p>Keep your details up to date and find your orders.</p></div><div className="profile-nav"><Link className="text-link" href="/orders">Order history</Link><button type="button" className="text-link" onClick={logout} disabled={logoutPending} data-testid="logout-button">{logoutPending ? "Signing out..." : "Sign out"}</button></div></header>
      {profileError && <p className="form-error" role="alert" data-testid="profile-error">{profileError}</p>}
      <div className="profile-layout">
        <form className="account-form" onSubmit={saveProfile} data-testid="profile-form">
          <div className="account-form-heading"><h2>Personal details</h2><p>Manage your contact and shipping information.</p></div>
          <div className="form-grid">
            <ProfileInput label="Full name" value={profile.name} onChange={(value) => update("name", value)} testId="profile-name" required minLength={2} />
            <ProfileInput label="Email address" value={profile.email} onChange={(value) => update("email", value)} testId="profile-email" type="email" required />
            <ProfileInput label="Phone number" value={profile.phone} onChange={(value) => update("phone", value)} testId="profile-phone" type="tel" />
            <ProfileInput label="Street address" value={profile.address} onChange={(value) => update("address", value)} testId="profile-address" wide />
            <ProfileInput label="City" value={profile.city} onChange={(value) => update("city", value)} testId="profile-city" />
            <ProfileInput label="Postal code" value={profile.postalCode} onChange={(value) => update("postalCode", value)} testId="profile-postal-code" />
          </div>
          {profileMessage && <p className="form-success" role="status" data-testid="profile-success">{profileMessage}</p>}
          <button className="button-primary account-submit" type="submit" data-testid="profile-save">Save changes</button>
        </form>

        <form className="account-form password-form" onSubmit={changePassword} data-testid="password-form">
          <div className="account-form-heading"><h2>Change password</h2><p>Choose a password with at least 8 characters.</p></div>
          <label className="form-field" htmlFor="profile-current-password"><span>Current password</span><input id="profile-current-password" name="currentPassword" type="password" autoComplete="current-password" required data-testid="profile-current-password" /></label>
          <label className="form-field" htmlFor="profile-new-password"><span>New password</span><input id="profile-new-password" name="newPassword" type="password" autoComplete="new-password" minLength={8} required data-testid="profile-new-password" /></label>
          <label className="form-field" htmlFor="profile-confirm-password"><span>Confirm new password</span><input id="profile-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required data-testid="profile-confirm-password" /></label>
          {passwordError && <p className="form-error" role="alert" data-testid="profile-password-error">{passwordError}</p>}
          {passwordMessage && <p className="form-success" role="status" data-testid="profile-password-success">{passwordMessage}</p>}
          <button className="button-secondary account-submit" type="submit" data-testid="profile-password-submit">Update password</button>
        </form>
      </div>
    </div>
  );
}

function ProfileInput({
  label, value, onChange, testId, type = "text", required = false, minLength, wide = false,
}: {
  label: string; value: string; onChange: (value: string) => void; testId: string; type?: string;
  required?: boolean; minLength?: number; wide?: boolean;
}) {
  return <label className={`form-field${wide ? " field-wide" : ""}`} htmlFor={testId}>
    <span>{label}</span><input id={testId} type={type} value={value} onChange={(event) => onChange(event.target.value)} required={required} minLength={minLength} data-testid={testId} />
  </label>;
}