"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function AuthTestPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("Test@123456"); // simple default
  const [msg, setMsg] = useState<string | null>(null);

  const doSignup = async () => {
    setMsg("Signing up…");
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: "http://localhost:3000/auth/callback" },
    });
    if (error) setMsg(`Error: ${error.message}`);
    else setMsg(`OK: ${data.user?.email}. Check your email if confirmation is ON.`);
  };

  const doLogin = async () => {
    setMsg("Logging in…");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMsg(`Error: ${error.message}`);
    else setMsg(`Logged in as ${data.user?.email}`);
  };

  const doLogout = async () => {
    await supabase.auth.signOut();
    setMsg("Logged out.");
  };

  const who = async () => {
    const { data } = await supabase.auth.getUser();
    setMsg(JSON.stringify(data.user, null, 2));
  };

  return (
    <main className="max-w-md mx-auto p-6 space-y-3">
      <h1 className="text-xl font-bold">Auth Test</h1>
      <input className="border p-2 w-full" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2 w-full" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <div className="flex gap-2 flex-wrap">
        <button onClick={doSignup} className="px-3 py-2 rounded bg-pink-600 text-white">Sign up</button>
        <button onClick={doLogin} className="px-3 py-2 rounded border">Log in</button>
        <button onClick={who} className="px-3 py-2 rounded border">Who am I?</button>
        <button onClick={doLogout} className="px-3 py-2 rounded border">Log out</button>
      </div>
      {msg && <pre className="bg-gray-50 p-3 rounded border text-sm whitespace-pre-wrap">{msg}</pre>}
    </main>
  );
}
