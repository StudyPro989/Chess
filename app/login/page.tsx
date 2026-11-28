'use client';
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false); const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventEvent(); setLoading(true); setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message); else router.push("/dashboard");
    setLoading(false);
  }
  async function google() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/auth/callback` } });
  }
  return <AuthLayout title="Welcome back" subtitle="Continue your chess journey"><form onSubmit={submit} className="mt-8 space-y-4"><input className="input-field" type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required /><input className="input-field" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required /><div className="text-right"><Link className="text-sm text-emerald-400" href="/forgot-password">Forgot password?</Link></div>{error&&<p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}<button className="button-primary w-full" disabled={loading}>{loading?"Signing in…":"Log in"}</button><button type="button" onClick={google} className="button-secondary w-full">Continue with Google</button><p className="text-center text-sm text-slate-400">New here? <Link className="text-emerald-400" href="/signup">Create account</Link></p></form></AuthLayout>;
}

function AuthLayout({ title, subtitle, children }: {title:string;subtitle:string;children:React.ReactNode}) { return <main className="grid min-h-screen lg:grid-cols-2"><div className="hidden items-center justify-center border-r border-white/5 bg-[radial-gradient(circle_at_50%_40%,rgba(16,185,129,.12),transparent_35%)] lg:flex"><div className="text-center"><div className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-emerald-500 text-6xl shadow-2xl shadow-emerald-500/20">♞</div><p className="mt-6 text-2xl font-bold">CHECKMATE <span className="text-emerald-400">ACADEMY</span></p><p className="mt-2 text-slate-500">Learn. Play. Analyze. Master.</p></div></div><div className="flex items-center justify-center px-6"><div className="w-full max-w-md"><h1 className="text-3xl font-black">{title}</h1><p className="mt-2 text-slate-400">{subtitle}</p>{children}</div></div></main>; }
