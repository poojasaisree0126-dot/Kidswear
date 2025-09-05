"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabaseClient";
import { useCurrency } from "@/contexts/CurrencyContext";

export default function Navbar() {
  const { currency, setCurrency } = useCurrency();
  const [session, setSession] = useState<Session | null>(null);

  // ----- Auth state (Supabase) -----
  useEffect(() => {
    let unsub: (() => void) | undefined;

    // get current session on mount
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    // subscribe to auth changes
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, s) => {
      setSession(s);
    });
    unsub = () => sub.subscription.unsubscribe();

    return () => {
      if (unsub) unsub();
    };
  }, []);

  // ----- Styles -----
  const pill = "px-4 py-1.5 rounded-full text-sm border transition whitespace-nowrap";
  const pillOutlinePink = `${pill} border-pink-600 text-pink-600 hover:bg-pink-50`;
  const pillOutlineGray = `${pill} border-gray-300 text-gray-700 hover:bg-gray-50`;
  const pillSolidPink = `${pill} bg-pink-600 text-white hover:bg-pink-700 border-transparent`;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <nav
        className="mx-auto max-w-7xl px-4 py-3 grid grid-cols-3 items-center"
        role="navigation"
        aria-label="Main"
      >
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-pink-200/60 p-1.5">
              <img
                src="/brand/logo.jpg"
                alt="Chhota Couture logo"
                width={28}
                height={28}
                className="rounded-lg"
              />
            </span>
            <span className="text-lg font-bold tracking-wide">Chhota Couture</span>
          </Link>
        </div>

        {/* Center: Links */}
        <div className="hidden md:flex justify-center items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-pink-600">Home</Link>
          <Link href="/shop" className="text-sm font-medium hover:text-pink-600">Shop</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-pink-600">Contact</Link>
        </div>

        {/* Right: Currency / Wishlist / Cart / Auth */}
        <div className="flex justify-end items-center gap-3">
          {/* Currency */}
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as "USD" | "INR")}
            className={`${pillOutlinePink} appearance-none pr-8`}
            aria-label="Select currency"
            title="Select currency"
          >
            <option value="USD">🇺🇸 USD</option>
            <option value="INR">🇮🇳 INR</option>
          </select>

          {/* Wishlist / Cart */}
          <Link href="/wishlist" className={`${pillOutlinePink} flex items-center gap-1`}>
            <span aria-hidden>❤️</span><span className="hidden sm:inline">Wishlist</span>
          </Link>
          <Link href="/cart" className={`${pillOutlinePink} flex items-center gap-1`}>
            <span aria-hidden>🛒</span><span className="hidden sm:inline">Cart</span>
          </Link>

          {/* Auth actions */}
          {session ? (
            <div className="flex items-center gap-2">
              <span className="hidden lg:inline text-sm text-gray-600">
                {session.user.email}
              </span>
              <Link href="/account" className={pillOutlineGray}>Account</Link>
              <button
                onClick={async () => { await supabase.auth.signOut(); }}
                className={pillOutlineGray}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className={pillOutlineGray}>Log in</Link>
              <Link href="/signup" className={pillSolidPink}>Sign up</Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
