import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#faf8f5] mt-16">
      <div className="w-full px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
        <p>© 2026 Mini Store — built with Next.js</p>
        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-stone-800 transition">Home</Link>
          <Link href="/products" className="hover:text-stone-800 transition">Products</Link>
          <Link href="/about" className="hover:text-stone-800 transition">About</Link>
        </div>
      </div>
    </footer>
  );
}