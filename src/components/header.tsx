import { CartIcon } from "../modules/products/components/cart-icon"; 
import { FaSearch } from "react-icons/fa";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

interface HeaderProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  categories?: string[];
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedCategory,
  setSelectedCategory,
  categories = [],
  searchTerm,
  setSearchTerm,
}) => {
  return (
    <header className="w-full bg-white shadow-md px-6 py-4 flex flex-col md:flex-row justify-between items-center  z-50">
      {/* Logo */}
      <a href="/" className="text-2xl font-bold text-gray-900 hover:text-gray-700 mb-4 md:mb-0">
        My Shop
      </a>

      {/* Search + Category */}
      <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
        {/* Search Box with Icon */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
          />
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>

        {/* Select Dropdown */}
        {categories.length > 0 && (
          <Select
            value={selectedCategory}
            onValueChange={(value) => setSelectedCategory(value)}
          >
            <SelectTrigger className="w-48  rounded-lg border border-gray-300 bg-white shadow-sm hover:shadow-md transition-all focus:ring-2 focus:ring-black focus:border-black">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {/* Cart Icon */}
      <div className="relative mt-4 md:mt-0 cursor-pointer">
        <CartIcon />
      </div>
    </header>
  );
};
