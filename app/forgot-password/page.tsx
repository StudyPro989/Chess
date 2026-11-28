'use client';
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage(){const [email,setEmail]=useState("");const [message,setMessage]=useState("");async function submit(e:React.FormEvent){e.preventEvent();const supabase=createClient();const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:`${location.origin}/reset-password`});setMessage(error?error.message:"Password reset instructions have been sent.");}return <main className="flex min-h-screen items-center justify-center px-6"><div className="card w-full max-w-md p-8"><h1 className="text-2xl font-bold">Reset password</h1><form onSubmit={submit} className="mt-6 space-y-4"><input className="input-field" type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/><p className="text-sm text-slate-400">{message}</p><button className="button-primary w-full">Send reset link</button><Link className="block text-center text-sm text-emerald-400" href="/login">Back to login</Link></form></div></main>;}
