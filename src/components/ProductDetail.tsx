'use client';

import { useState } from 'react';
import { useCurrency } from '@/contexts/CurrencyContext';

export type Product = {
  id: number | string;
  name: string;
  description: string;
  gender: string | null;
  price_inr: number;
  price_usd: number;
  image_url: string;
  sizes: string;
};

type Props = {
  product: Product;
  onAddToCart?: (p: Product, options: { size: string; qty: number }) => void;
  onAddToWishlist?: (p: Product, options: { size: string }) => void;
};

export default function ProductDetail({
  product,
  onAddToCart,
  onAddToWishlist,
}: Props) {
  const { formatPrice } = useCurrency();
  const [size, setSize] = useState(
    product.sizes.split(',')[0]?.trim() ?? ''
  );
  const [qty, setQty] = useState(1);

  const sizeOptions = product.sizes.split(',').map((s) => s.trim());

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product image */}
        <div className="w-full rounded-2xl overflow-hidden bg-gray-50">
          <div className="relative w-full aspect-square">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-sm text-gray-500">
                No image
              </div>
            )}
          </div>
        </div>

        {/* Product details */}
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold">{product.name}</h1>
          {product.gender && (
            <p className="mt-1 text-sm text-gray-500 capitalize">
              Gender: {product.gender}
            </p>
          )}

          <div className="mt-4 text-2xl font-bold">
            {formatPrice(product.price_inr, product.price_usd)}
          </div>

          <p className="mt-3 text-gray-700 leading-relaxed">
            {product.description || 'Lovely kidswear product.'}
          </p>

          {!!sizeOptions.length && (
            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">
                Select Age/Size
              </label>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`px-4 py-2 rounded-xl border transition ${
                      size === s ? 'border-black' : 'border-gray-300'
                    }`}
                    aria-pressed={size === s}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="inline-flex items-center rounded-xl border border-gray-300 overflow-hidden">
              <button
                type="button"
                className="px-3 py-2"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <input
                className="w-14 text-center outline-none py-2"
                type="number"
                min={1}
                value={qty}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setQty(Number.isFinite(n) && n > 0 ? Math.floor(n) : 1);
                }}
              />
              <button
                type="button"
                className="px-3 py-2"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => onAddToCart?.(product, { size, qty })}
              className="px-5 py-3 rounded-2xl bg-black text-white font-medium"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => onAddToWishlist?.(product, { size })}
              className="px-5 py-3 rounded-2xl border border-gray-300 font-medium"
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
