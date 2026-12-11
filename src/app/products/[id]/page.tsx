'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { toast } from 'sonner';
import type { Product } from '@/types/product';

function ProductDetailsContent() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let ignore = false;
    setLoading(true);

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data: Product | null) => {
        if (!ignore) {
          setProduct(data && typeof data.id === 'number' ? data : null);
        }
      })
      .catch(() => {
        if (!ignore) setProduct(null);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  function AddToCart() {
  toast.success('Added successfully', {
    className: '!bg-emerald-600 !text-white !border-emerald-700',
  });
}

  if (loading) {
    return <p className="text-stone-500">Loading product...</p>;
  }

  if (!product) {
    return <p className="text-stone-500">Product not found.</p>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-5 aspect-square bg-[#ece7dc] rounded-2xl flex items-center justify-center p-10">
        <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
      </div>

      <div className="lg:col-span-5 pt-2">
        <p className="text-xs uppercase tracking-[0.14em] text-stone-500 mb-3">{product.category}</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 leading-tight mb-3">{product.title}</h1>
        <p className="text-2xl font-bold text-stone-900 mb-5">${Number(product.price).toFixed(2)}</p>
        <p className="text-sm text-stone-600 leading-relaxed mb-7">{product.description}</p>

        <div className="flex items-center gap-4 pb-8 border-b border-stone-200">
          <button type="button" onClick={AddToCart} className="bg-[#d96b43] hover:bg-[#c25b35] text-white text-xs font-semibold px-6 py-3 rounded-full transition cursor-pointer">Add to cart</button>
          <span className="text-xs font-medium text-emerald-700">In stock</span>
        </div>

        <div className="pt-5 space-y-2.5 text-xs">
          <div className="flex items-center justify-between max-w-sm">
            <span className="text-stone-400">SKU</span>
            <span className="text-stone-700 font-medium">MS-{String(product.id).padStart(5, '0')}</span>
          </div>
          <div className="flex items-center justify-between max-w-sm">
            <span className="text-stone-400">Category</span>
            <span className="text-stone-700 capitalize">{product.category}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailsPage() {
  return (
    <section className="w-full px-16 py-8">
      <Link href="/products" className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 mb-8 transition">
        Back to products
      </Link>
      <Suspense fallback={<p className="text-stone-500">Loading product...</p>}>
        <ProductDetailsContent />
      </Suspense>
    </section>
  );
}