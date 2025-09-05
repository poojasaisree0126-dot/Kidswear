"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Currency = "INR" | "USD";

type Ctx = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  toggle: () => void;
  formatFromPair: (price_inr: number, price_usd: number) => string;
  formatAmount: (amount: number) => string;
  // for amounts in minor-units (cents/paise)
  formatPrice: (amountCents: number) => string;
};

const CurrencyContext = createContext<Ctx | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("INR");

  useEffect(() => {
    const saved = localStorage.getItem("cc_currency") as Currency | null;
    if (saved === "INR" || saved === "USD") setCurrency(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("cc_currency", currency);
  }, [currency]);

  const value = useMemo<Ctx>(() => {
    const toggle = () => setCurrency(c => (c === "INR" ? "USD" : "INR"));

    const formatFromPair = (inr: number, usd: number) => {
      return currency === "INR"
        ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(inr)
        : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(usd);
    };

    const formatAmount = (amount: number) => {
      return currency === "INR"
        ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount)
        : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
    };

    const formatPrice = (amountCents: number) => {
      const amount = amountCents / 100;
      return currency === "INR"
        ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount)
        : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
    };

    return { currency, setCurrency, toggle, formatFromPair, formatAmount, formatPrice };
  }, [currency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within <CurrencyProvider>");
  return ctx;
}
