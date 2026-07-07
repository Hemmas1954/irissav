import productsData from '../data/products.json';
import type { Product } from '../types';

const products = productsData as Product[];

// Future: Replace implementation with Sage X3 API call
// e.g. return await apiClient.get<Product[]>(`/products?q=${encodeURIComponent(query)}`);

export async function searchProducts(query: string): Promise<Product[]> {
  await delay(200); // Simulate API latency
  if (!query.trim()) return products;
  const q = query.toLowerCase().trim();
  return products.filter(
    (p) =>
      p.model.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export async function getProductById(id: string): Promise<Product | null> {
  await delay(150);
  return products.find((p) => p.id === id || p.model.toLowerCase() === id.toLowerCase()) ?? null;
}

export async function getAllProducts(): Promise<Product[]> {
  await delay(150);
  return products;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
