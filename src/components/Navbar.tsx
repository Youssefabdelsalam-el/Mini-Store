import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-[#faf8f5]/95 backdrop-blur border-b border-stone-200">
      <div className="w-full px-16 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-lg text-stone-900">
          <span className="w-2.5 h-2.5 bg-[#d96b43] rounded-full" />
          <span>Mini Store</span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-stone-600">
          <Link href="/" className="hover:text-stone-900 transition">Home</Link>
          <Link href="/products" className="hover:text-stone-900 transition">Products</Link>
          <Link href="/about" className="hover:text-stone-900 transition">About</Link>
        </nav>
      </div>
    </header>
  );
}