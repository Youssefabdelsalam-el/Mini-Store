'use client';

import { useEffect, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types/product';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data: Product[]) => {
        if (!ignore && Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch(() => {
        if (!ignore) setProducts([]);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="w-full px-16 py-10">
      <h1 className="text-3xl font-bold text-stone-900 mb-1">All Products</h1>
      <p className="text-sm text-stone-500 mb-6">Browse the full catalog, pulled live from the store&apos;s API.</p>
      {loading ? (
        <p className="text-stone-500">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-stone-500">No products available right now.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </section>
  );
}