"use client";

import { useCurrency } from "@/contexts/CurrencyContext";

export default function Home() {
  const { formatPrice } = useCurrency();
  const startingPriceUSDc = 2499; // $24.99 in USD cents

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20">
        <h1 className="text-5xl font-extrabold text-pink-600 drop-shadow-md">🌸 Kidswear India 🌸</h1>
        <p className="mt-6 text-lg text-gray-700 max-w-2xl">
          Bright, comfy & festive outfits for babies and kids. Perfect for festivals, birthdays & everyday fun! 🎉
        </p>
        <button className="mt-8 px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transform transition">
          Shop from {formatPrice(startingPriceUSDc)}
        </button>
      </section>

      {/* Categories Preview */}
      <section className="py-16 px-6 bg-white/70">
        <h2 className="text-3xl font-bold text-center text-purple-700 mb-10">✨ Explore Categories ✨</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="rounded-2xl shadow-lg overflow-hidden bg-gradient-to-r from-yellow-200 to-pink-200 p-6 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Kurta Sets</h3>
            <p className="text-gray-600">Festive, colorful traditional wear</p>
          </div>
          <div className="rounded-2xl shadow-lg overflow-hidden bg-gradient-to-r from-blue-200 to-purple-200 p-6 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Lehenga & Skirts</h3>
            <p className="text-gray-600">Perfect for weddings & birthdays</p>
          </div>
          <div className="rounded-2xl shadow-lg overflow-hidden bg-gradient-to-r from-green-200 to-teal-200 p-6 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Onesies</h3>
            <p className="text-gray-600">Soft, comfy daily wear for little ones</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 text-center bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">🌟 New Arrivals Every Week 🌟</h2>
        <p className="text-gray-600 mb-8">Fresh styles for your kids — delivered to your door!</p>
        <button className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-full shadow-md hover:bg-purple-700 transition">
          Browse Collection
        </button>
      </section>
    </main>
  );
}
