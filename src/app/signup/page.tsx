"use client";

import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabaseBrowser } from "@/lib/supabaseClient";

export default function SignupPage() {
  const supabase = supabaseBrowser();

  return (
    <main className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">Create account</h1>

      <Auth
        supabaseClient={supabase}
        view="sign_up"
        appearance={{ theme: ThemeSupa }}
        redirectTo="http://localhost:3000/auth/callback"
        providers={[]} // you can add "google" or "github" later if you want
      />

      <p className="mt-4 text-sm text-gray-600 text-center">
        Already have an account?{" "}
        <a href="/login" className="text-pink-700 underline">
          Log in
        </a>
      </p>
    </main>
  );
}
