"use client";

import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabaseBrowser } from "@/lib/supabaseClient";

export default function LoginPage() {
  const supabase = supabaseBrowser();

  return (
    <main className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">Log in</h1>

      <Auth
        supabaseClient={supabase}
        view="sign_in"
        appearance={{ theme: ThemeSupa }}
        redirectTo="http://localhost:3000/auth/callback"
        providers={[]}
      />

      <p className="mt-4 text-sm text-gray-600 text-center">
        Don’t have an account?{" "}
        <a href="/signup" className="text-pink-700 underline">
          Sign up
        </a>
      </p>
    </main>
  );
}
