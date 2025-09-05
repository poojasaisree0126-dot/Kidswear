"use client";

import { useCurrency } from "@/contexts/CurrencyContext";

export type Product = {
  id?: string;
  Name: string;
  Gender: string;              // 'Girl' | 'Boy' | 'Unisex' | ...
  Description?: string;
  price_inr: number;
  price_usd: number;
  Sizes?: string;
  Stock?: number;
  hero_image_url?: string;
};

export default function ProductsGrid({ products }: { products: Product[] }) {
  const { formatFromPair } = useCurrency();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p, idx) => (
        <article
          key={p.id ?? `${p.Name}-${idx}`}
          className="bg-white rounded-2xl shadow-sm border border-pink-100 overflow-hidden hover:shadow-md transition"
        >
          <div className="aspect-[4/3] bg-gray-50 overflow-hidden">
            <img
              src={p.hero_image_url ?? "/placeholder.png"}
              alt={p.Name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="p-4 space-y-2">
            <h3 className="font-semibold leading-tight">{p.Name}</h3>
            {p.Description && <p className="text-sm text-gray-600 line-clamp-2">{p.Description}</p>}

            <div className="flex items-center justify-between pt-1">
              <span className="text-pink-600 font-semibold">
                {formatFromPair(p.price_inr, p.price_usd)}
              </span>
              {p.Sizes && <span className="text-xs text-gray-500">{p.Sizes}</span>}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs rounded-full bg-pink-50 text-pink-700 px-2 py-0.5">{p.Gender}</span>
              {typeof p.Stock === "number" && (
                <span className="text-xs text-gray-400">Stock: {p.Stock}</span>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
