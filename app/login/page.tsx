'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
export default function LoginPage(){
  const [email,setEmail]=useState('');
  const [msg,setMsg]=useState<string|null>(null);
  const send = async()=>{
    setMsg(null);
    const {error} = await supabase.auth.signInWithOtp({email});
    setMsg(error?error.message:'Check your email for a login link.');
  };
  return (
    <div className="max-w-md mx-auto card p-6">
      <h1 className="text-2xl font-semibold mb-2">Log in</h1>
      <label className="label">Email</label>
      <input className="input mb-3" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" />
      <button className="btn" onClick={send}>Send Magic Link</button>
      {msg && <p className="mt-3 text-sm">{msg}</p>}
    </div>
  );
}
