// src/hooks/useProducts.ts
import { useQuery } from "@tanstack/react-query";
import { fetchAllProducts, fetchCategories, fetchProductsByCategory } from "../api/fakestore";
import type { Product } from "../api/fakestore";

export function useCategories() {
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
}

export function useProducts(category: string | "all") {
  return useQuery<Product[]>({
    queryKey: ["products", category],
    queryFn: () =>
      category === "all"
        ? fetchAllProducts()
        : fetchProductsByCategory(category),
    staleTime: 0, 
  });
}
