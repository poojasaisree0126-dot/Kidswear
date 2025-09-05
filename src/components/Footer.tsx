import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-white/70">
      <div className="mx-auto max-w-7xl px-4 py-8 grid gap-6 sm:grid-cols-3">
        <div>
          <h4 className="font-semibold mb-2">Indian Kidswear</h4>
          <p className="text-sm text-gray-600">Festive, comfy styles for little stars ✨</p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Links</h4>
          <ul className="space-y-1 text-sm">
            <li><Link href="/shop" className="hover:underline">Shop</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
            <li><Link href="/returns" className="hover:underline">Returns &amp; Refunds</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Follow</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:underline">Instagram</a></li>
            <li><a href="#" className="hover:underline">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 pb-6">
        © {new Date().getFullYear()} Indian Kidswear
      </div>
    </footer>
  );
}
