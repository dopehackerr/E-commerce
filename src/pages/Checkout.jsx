import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    dispatch(clearCart());
    setTimeout(() => navigate("/"), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Checkout</h2>

      {orderPlaced ? (
        <div className="text-center text-green-600 text-xl font-semibold">
          ✅ Order placed successfully! Redirecting to Home...
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {/* User Details Form */}
          <form
            onSubmit={handleOrder}
            className="bg-white shadow rounded-2xl p-4 space-y-4"
          >
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-2 rounded-lg"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border p-2 rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Address"
              className="w-full border p-2 rounded-lg"
              required
            />
            <button
              type="submit"
              className="w-full py-2 rounded-2xl bg-green-600 text-white hover:bg-green-700 transition"
            >
              Place Order
            </button>
          </form>

          {/* Order Summary */}
          <div className="bg-white shadow rounded-2xl p-4">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            {cart.length === 0 ? (
              <p>No items in cart.</p>
            ) : (
              <ul className="space-y-2">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex justify-between border-b pb-2"
                  >
                    <span>
                      {item.title} x {item.quantity}
                    </span>
                    <span>${item.price * item.quantity}</span>
                  </li>
                ))}
              </ul>
            )}
            <h4 className="mt-4 font-semibold">
              Total: $
              {cart.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
              )}
            </h4>
          </div>
        </div>
      )}
    </div>
  );
}
