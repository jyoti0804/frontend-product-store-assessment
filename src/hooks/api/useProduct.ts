import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Product } from "../../types/product";

// Fetch function that returns the list of products
const fetchProducts = async (): Promise<Product[]> => {
  try {
    const response = await axios.get("https://fakestoreapi.com/products");
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch products. Please try again."
    );
  }
};

// Custom hook to use the query for fetching products
export const useProducts = () => {
  // Handling query options
  return useQuery<Product[], Error>({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5, // 5 min caching
  });
};
