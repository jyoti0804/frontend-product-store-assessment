import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../../redux/store";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../../../redux/cartSlice";
import { useState, useEffect } from "react";

export const CartPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.cart.data ?? []);
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);

  const handleCheckout = () => {
    // Set success message
    setCheckoutMessage("Purchase successful!");
    dispatch(clearCart()); // Clear the cart

    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  useEffect(() => {
    if (cartItems.length === 0 && !checkoutMessage) {
      navigate("/");
    }
  }, [cartItems, checkoutMessage, navigate]);

  if (checkoutMessage) {
    return (
      <div className="p-6 text-center text-green-600 text-xl font-bold">
        {checkoutMessage}
      </div>
    );
  }

  // Calculate total safely
  const total = cartItems.reduce(
    (acc, item) =>
      acc + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Your Shopping Cart</h1>

      <ul className="space-y-6">
        {cartItems.map((item) => {
          const itemTotal = (Number(item.price) || 0) * (Number(item.quantity) || 1);
          return (
            <li
              key={item.id}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 p-4 border rounded-md"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-32 h-32 object-contain border p-2 rounded-md"
              />
              <div className="flex-1 flex flex-col justify-between">
                <h2 className="font-semibold text-lg">{item.title}</h2>
                <p className="text-gray-500 mt-1">Quantity: {item.quantity}</p>
                <p className="text-gray-700 mt-1">${(Number(item.price) || 0).toFixed(2)}</p>
              </div>
              <div className="font-bold text-lg">${itemTotal.toFixed(2)}</div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex justify-end items-center gap-6">
        <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
        <button
          onClick={handleCheckout}
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};
