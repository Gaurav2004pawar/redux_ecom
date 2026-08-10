
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <nav className="bg-blue-600 text-white px-6 py-4">
      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold">ShopEasy</h1>

        {/* Menu */}
        <div className="flex items-center gap-6">
          <Link to={'/'} className="hover:text-gray-200">
            Home
          </Link>

          <Link to={'/cart'} className="relative hover:text-gray-200">
            Cart
            <span className="ml-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-red-500 px-2 text-sm font-semibold text-white">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

