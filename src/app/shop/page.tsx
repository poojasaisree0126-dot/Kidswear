"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import ProductsGrid, { Product } from "@/components/ProductsGrid";
import GenderTabs from "@/components/GenderTabs";

type Tab = "GIRLS" | "BOYS";

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("GIRLS");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setDbError(null);
      const { data, error } = await supabase.from("products").select("*");
      if (error) {
        setDbError(error.message);
        setProducts([]);
      } else {
        setProducts((data ?? []) as Product[]);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // filter: include Unisex in both tabs
  const filtered: Product[] = useMemo(() => {
    const want = tab === "GIRLS" ? "girl" : "boy";
    return products.filter((p) => {
      const g = (p.Gender ?? "").toLowerCase();
      if (g.startsWith("uni")) return true;
      return g.startsWith(want);
    });
  }, [products, tab]);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-4">Shop</h1>

      <div className="mb-6">
        <GenderTabs value={tab} onChange={setTab} />
      </div>

      {loading && <p>Loading products...</p>}
      {!loading && dbError && <p className="text-red-600">Failed to load products: {dbError}</p>}
      {!loading && !dbError && filtered.length > 0 && <ProductsGrid products={filtered} />}
      {!loading && !dbError && filtered.length === 0 && <p>No products available.</p>}
    </main>
  );
}
