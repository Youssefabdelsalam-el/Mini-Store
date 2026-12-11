import Link from 'next/link';
import type { Product } from '@/types/product';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white border border-stone-200/80 rounded-xl overflow-hidden flex flex-col justify-between">
      <div>
        <div className="aspect-4/3 bg-[#ece7dc] flex items-center justify-center p-6">
          <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
        </div>
        <div className="px-5 pt-4 pb-2">
          <p className="text-[10px] uppercase tracking-[0.12em] text-stone-400 mb-1">{product.category}</p>
          <h2 className="font-bold text-stone-900 text-base line-clamp-1">{product.title}</h2>
        </div>
      </div>

      <div className="px-5 pt-3 pb-5 flex items-center justify-between">
        <span className="font-bold text-stone-900 text-base">${Number(product.price).toFixed(2)}</span>
        <Link href={`/products/${product.id}`} className="bg-[#d96b43] hover:bg-[#c25b35] text-white text-xs font-medium px-4 py-2 rounded-full transition">View details</Link>
      </div>
    </div>
  );
}