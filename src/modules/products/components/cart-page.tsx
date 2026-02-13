import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../../redux/store";
import { useNavigate } from "react-router-dom";
import {
  clearCart,
  removeFromCart,
  updateItemQuantity,
} from "../../../redux/cartSlice";
import { useState, useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { ChevronLeft } from "lucide-react";

export const CartPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.cart.data ?? []);
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);

  // Handle checkout process
  const handleCheckout = () => {
    setCheckoutMessage("Purchase successful!");
    dispatch(clearCart()); // Clear the cart

    // Redirect after showing the message for 1.5 seconds
    setTimeout(() => {
      navigate("/"); // Redirect to home page after checkout
    }, 1500);
  };

  // Handle removal of items from cart
  const handleRemoveItem = (itemId: number) => {
    const item = cartItems.find((i) => i.id === itemId);
    if (item && item.quantity! > 1) {
      // Decrease item quantity
      dispatch(updateItemQuantity({ itemId, quantity: item.quantity! - 1 }));
    } else {
      // Remove item from cart if quantity is 1
      dispatch(removeFromCart(itemId));
    }
  };

  useEffect(() => {
    console.log("Checkout Message: ", checkoutMessage);
  }, [checkoutMessage]); // Debugging checkout message state

  // Calculate total price of all cart items
  const total = cartItems.reduce(
    (acc, item) =>
      acc + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  );

  // Display empty cart message with Go Back button
  if (cartItems.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600 text-xl font-semibold">
        <p>Your cart is empty.</p>
        <Button
          onClick={() => navigate(-1)}
          variant="outline"
          className="mt-4 text-gray-600 hover:bg-gray-200 border-gray-400"
        >
          <ChevronLeft className="mr-2" /> Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Go Back button for the cart page */}
      <Button
        onClick={() => navigate(-1)}
        variant="outline"
        className="mb-6 text-gray-600 hover:bg-gray-200 border-gray-400"
      >
        <ChevronLeft className="mr-2" /> Go Back
      </Button>

      <h1 className="text-3xl font-semibold mb-6">Shopping Cart</h1>

      {/* Display success message after checkout */}
      {checkoutMessage && (
        <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg shadow-lg">
          <p>{checkoutMessage}</p>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-8">
        {/* Cart Items Section */}
        <div className="flex-1">
          <ul className="space-y-6">
            {cartItems.map((item) => {
              return (
                <li
                  key={item.id}
                  className="flex items-center justify-between border-b pb-4 mb-4"
                >
                  <div className="flex items-center gap-4">
                    {/* Product Image */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 object-contain"
                    />
                    {/* Product Details */}
                    <div className="flex-1">
                      <h2 className="font-medium text-lg">{item.title}</h2>
                      <p className="text-sm text-gray-500">
                        Quantity:{" "}
                        {item.quantity !== undefined ? item.quantity : "N/A"}
                      </p>
                      <p className="text-sm text-gray-700">
                        ${(Number(item.price) || 0).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <Button
                    onClick={() => handleRemoveItem(item.id)}
                    variant="destructive"
                    className="px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
                  >
                    Remove
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Order Summary Section */}
        <div className="w-96 bg-gray-50 p-6 rounded-lg border shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between text-lg">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <Button
            onClick={handleCheckout}
            className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};
