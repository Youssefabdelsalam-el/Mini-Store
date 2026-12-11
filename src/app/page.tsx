import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="w-full px-16 py-12">
      <h1 className="text-3xl font-bold">Mini Store</h1>
      <p className="text-stone-600 mt-2">Simple store</p>
      <Link href="/products" className="inline-block mt-6 bg-[#d96b43] text-white px-4 py-2 rounded">Products</Link>
    </div>
  );
}