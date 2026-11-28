'use client';
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [username,setUsername]=useState("");
  const [message,setMessage]=useState(""); const [error,setError]=useState("");
  async function submit(e:React.FormEvent){e.preventEvent();setError("");setMessage("");const supabase=createClient();const {error}=await supabase.auth.signUp({email,password,options:{data:{username},emailRedirectTo:`${location.origin}/auth/callback`}});if(error)setError(error.message);else setMessage("Check your email to verify your account.");}
  return <main className="flex min-h-screen items-center justify-center px-6"><div className="card w-full max-w-md p-8"><Link href="/" className="mb-8 flex items-center gap-3 font-bold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500 text-lg">♞</span>CHECKMATE <span className="text-emerald-400">ACADEMY</span></Link><h1 className="text-3xl font-black">Create your account</h1><p className="mt-2 text-slate-400">Start improving today.</p><form onSubmit={submit} className="mt-8 space-y-4"><input className="input-field" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required minLength={3}/><input className="input-field" type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/><input className="input-field" type="password" placeholder="Password (8+ characters)" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8}/>{error&&<p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}{message&&<p className="rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-300">{message}</p>}<button className="button-primary w-full">Create account</button><p className="text-center text-sm text-slate-400">Already a member? <Link className="text-emerald-400" href="/login">Log in</Link></p></form></div></main>;
}
