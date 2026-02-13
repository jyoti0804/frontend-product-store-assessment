import { Routes, Route } from "react-router-dom";
import Cards from './modules/products/products';
import { CartPage } from "./modules/products/components/cart-page"; 
import { Header } from './components/header';
import { Footer } from './components/footer';

interface RoutesProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  categories: string[];
}

export const AppRoutes: React.FC<RoutesProps> = ({
  selectedCategory,
  setSelectedCategory,
  searchTerm,
  setSearchTerm,
  categories
}) => {
  return (
    <>
      <Header
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <Routes>
        <Route
          path="/"
          element={<Cards selectedCategory={selectedCategory} searchTerm={searchTerm} />}
        />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      <Footer />
    </>
  );
};
