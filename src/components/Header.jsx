import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  // ✅ Get cart state from Redux
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="bg-yellow-400 text-white p-4 shadow">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          ShoppyGlobe
        </Link>

        {/* Navigation */}
        <nav className="flex space-x-6 items-center">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <Link to="/cart" className="relative hover:underline">
            Cart 🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
