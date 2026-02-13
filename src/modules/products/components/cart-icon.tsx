import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import type { RootState } from "../../../redux/store"; 
import { useNavigate } from "react-router-dom";

export const CartIcon: React.FC = () => {
  const cartItems = useSelector((state: RootState) => state.cart.data ?? []);
  const totalItems = cartItems.length; 
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/cart"); // Navigate to cart page
  };

  return (
    <div className="relative cursor-pointer" onClick={handleClick}>
      <FaShoppingCart size={28} className="text-black" />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </div>
  );
};
