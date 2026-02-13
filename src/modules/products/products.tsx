import React, { useState } from "react";
import { FaCartPlus } from "react-icons/fa";
import { useDispatch } from "react-redux";
import toast, { Toaster } from "react-hot-toast";
import { addToCart } from "../../redux/cartSlice";
import { useProducts } from "../../hooks/api/useProduct";
import { Card, CardHeader, CardTitle } from "../../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import Shimmer from "../../components/shimmer";

// Types
interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
}

interface ProductCardProps {
  item: Product;
  onAddToCart: (item: Product) => void;
}

// ProductCard Component
const ProductCard: React.FC<ProductCardProps> = ({ item, onAddToCart }) => {
  return (
    <Card className="group bg-white rounded-lg border border-gray-200 shadow-md hover:shadow-xl transition-transform duration-300 overflow-hidden flex flex-col transform hover:scale-105 pt-0">
      {item.image && (
        <div className="relative bg-gray-50 h-56 flex items-center justify-center p-4">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      )}

      <CardHeader className="flex flex-col justify-between flex-grow p-4 space-y-2">
        <CardTitle className="text-lg font-bold text-gray-800 line-clamp-2">
          {item.title}
        </CardTitle>
        <div className="space-y-1">
          <p className="text-xl font-semibold text-gray-900">
            ${item.price.toFixed(2)}
          </p>
          <p className="text-xs text-gray-900 uppercase">{item.category}</p>
        </div>
      </CardHeader>

      <div className="p-4 pt-0">
        <button
          onClick={() => onAddToCart(item)}
          className="w-full bg-black text-white text-sm font-medium py-2.5 rounded-lg hover:bg-gray-800 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <FaCartPlus size={16} />
          Add to Cart
        </button>
      </div>
    </Card>
  );
};


// Cards Component
interface CardsProps {
  selectedCategory: string;
  searchTerm: string;
}

const Cards: React.FC<CardsProps> = ({ selectedCategory, searchTerm }) => {
  const [sortOrder, setSortOrder] = useState<string>("none");
  const { data, isLoading, isError, error } = useProducts();
  const dispatch = useDispatch();

  const handleAddToCart = (item: Product) => {
    dispatch(addToCart(item));
    toast.success(`${item.title} added to cart!`);
  };

  // Filter by category
  let filteredData = selectedCategory === "All"
  ? data
  : data?.filter((item) => item.category.toLowerCase() === selectedCategory.toLowerCase());


  // Filter by search term
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filteredData = filteredData?.filter((item) =>
      item.title.toLowerCase().includes(term)
    );
  }

  // Sort products
  if (sortOrder === "priceLowHigh")
    filteredData = filteredData?.sort((a, b) => a.price - b.price);
  if (sortOrder === "priceHighLow")
    filteredData = filteredData?.sort((a, b) => b.price - a.price);

 if (isLoading)
    return (
      <Shimmer count={20} />
    );

  if (isError)
    return (
      <h1 className="text-center text-xl text-red-500">
        {error?.message || "Error loading products"}
      </h1>
    );

  return (
    <div
      className="pt-6 px-6 pb-12"
      style={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      }}
    >
      <Toaster position="top-right" reverseOrder={false} />

      {/* Header: Title + Sort */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
        <h2 className="text-4xl font-bold text-gray-900">🛒 My Store</h2>

        {/* Select */}
        <Select
          value={sortOrder}
          onValueChange={(value) => setSortOrder(value)}
        >
          <SelectTrigger className="w-48 bg-white">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Sort by</SelectItem>
            <SelectItem value="priceLowHigh">Price: Low to High</SelectItem>
            <SelectItem value="priceHighLow">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      {filteredData && filteredData.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredData.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          No items found in this category.
        </p>
      )}
    </div>
  );
};

export default Cards;
