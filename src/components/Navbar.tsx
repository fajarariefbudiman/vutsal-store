import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";

export const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 left-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Left: Logo */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-green-500"
        >
          Vutsal Store<span className="text-green-500">.</span>
        </Link>

        {/* Center: Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-700">
          <Link
            to="/home"
            className="hover:text-green-500 transition"
          >
            HOME
          </Link>
          <Link
            to="/products"
            className="hover:text-green-500 transition"
          >
            PRODUCTS
          </Link>
          <Link
            to="/contact"
            className="hover:text-green-500 transition"
          >
            CONTACT
          </Link>
        </div>

        {/* Right: Buttons */}
        <div className="flex items-center space-x-4">
          <Link
            to="/test-ride"
            className="text-sm font-medium hover:text-green-500 transition"
          >
            Register
          </Link>
          <Button className="bg-green-500 hover:bg-gray-900 text-white rounded-full px-5">Login</Button>
          <Link to="/cart">
            <ShoppingCart className="h-5 w-5 text-gray-800 hover:text-green-500 transition" />
          </Link>
        </div>
      </div>
    </nav>
  );
};
