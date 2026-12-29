"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const [officeName, setOfficeName] = useState("");
  const [name, setName] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(null); setSubmitting(true);
    const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ officeName, name, login, password }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setSubmitting(false); setError(data.error ?? "Could not register."); return; }
    const signed = await signIn("credentials", { login, password, redirect: false, callbackUrl: "/" });
    setSubmitting(false);
    if (signed?.error) { window.location.assign("/login"); return; }
    window.location.assign(signed?.url ?? "/");
  }
  return (
    <div className="mx-auto mt-16 max-w-md"><div className="card p-8">
      <h1 className="text-2xl font-semibold text-slate-900">Register your office</h1>
      <p className="mt-2 text-sm text-slate-500">Your office gets its own inventory. Other offices cannot see it.</p>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <div><label className="label" htmlFor="office">Office name</label><input id="office" required value={officeName} onChange={(e)=>setOfficeName(e.target.value)} className="input mt-1" /></div>
        <div><label className="label" htmlFor="name">Your name</label><input id="name" value={name} onChange={(e)=>setName(e.target.value)} className="input mt-1" autoComplete="name" /></div>
        <div><label className="label" htmlFor="login">Email or username</label><input id="login" required value={login} onChange={(e)=>setLogin(e.target.value)} className="input mt-1" autoComplete="username" /></div>
        <div><label className="label" htmlFor="password">Password</label><input id="password" type="password" required minLength={8} value={password} onChange={(e)=>setPassword(e.target.value)} className="input mt-1" autoComplete="new-password" /></div>
        {error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
        <button type="submit" disabled={submitting} className="btn-primary w-full">{submitting ? "Creating office..." : "Create office"}</button>
      </form>
      <p className="mt-6 border-t border-slate-200 pt-5 text-center text-sm text-slate-500">Already have an account? <a href="/login" className="font-medium text-brand-700 hover:underline">Sign in</a></p>
    </div></div>
  );
}
