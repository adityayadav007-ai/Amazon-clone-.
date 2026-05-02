import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="bg-[#131921] text-white sticky top-0 z-50">
      {/* Top Bar */}
      <div className="flex items-center gap-2 px-4 py-2">
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <span className="text-2xl font-bold tracking-tight">
            amazon<span className="text-[#febd69]">.clone</span>
          </span>
        </Link>

        {/* Search Bar - Desktop */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 mx-4 max-w-3xl"
        >
          <div className="flex w-full rounded overflow-hidden">
            <select className="bg-gray-100 text-gray-700 text-sm px-2 border-none outline-none cursor-pointer">
              <option>All</option>
              <option>Electronics</option>
              <option>Accessories</option>
              <option>Gaming</option>
            </select>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 px-3 py-2 text-gray-900 outline-none"
            />
            <button
              type="submit"
              className="bg-[#febd69] hover:bg-[#f3a847] px-4 py-2 transition-colors"
            >
              <Search className="w-5 h-5 text-gray-900" />
            </button>
          </div>
        </form>

        {/* Right Icons */}
        <div className="flex items-center gap-4 ml-auto">
          <Link to="/cart" className="flex items-center gap-1 hover:outline outline-1 outline-white p-1 rounded">
            <div className="relative">
              <ShoppingCart className="w-7 h-7" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#f08804] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="hidden sm:inline text-sm font-bold">Cart</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1 hover:outline outline-1 outline-white rounded"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <form
        onSubmit={handleSearch}
        className="md:hidden px-4 pb-2"
      >
        <div className="flex w-full rounded overflow-hidden">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 px-3 py-2 text-gray-900 outline-none text-sm"
          />
          <button
            type="submit"
            className="bg-[#febd69] hover:bg-[#f3a847] px-3 py-2 transition-colors"
          >
            <Search className="w-5 h-5 text-gray-900" />
          </button>
        </div>
      </form>

      {/* Sub Navigation */}
      <div className="bg-[#232f3e] text-white text-sm hidden md:flex items-center gap-6 px-4 py-1.5">
        <button className="flex items-center gap-1 hover:outline outline-1 outline-white px-1 rounded">
          <Menu className="w-4 h-4" />
          <span>All</span>
        </button>
        <Link to="/" className="hover:outline outline-1 outline-white px-1 rounded">Today's Deals</Link>
        <Link to="/" className="hover:outline outline-1 outline-white px-1 rounded">Customer Service</Link>
        <Link to="/" className="hover:outline outline-1 outline-white px-1 rounded">Registry</Link>
        <Link to="/" className="hover:outline outline-1 outline-white px-1 rounded">Gift Cards</Link>
        <Link to="/" className="hover:outline outline-1 outline-white px-1 rounded">Sell</Link>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#232f3e] text-white text-sm px-4 py-2 space-y-2">
          <Link to="/" className="block py-1 hover:text-[#febd69]">Today's Deals</Link>
          <Link to="/" className="block py-1 hover:text-[#febd69]">Customer Service</Link>
          <Link to="/" className="block py-1 hover:text-[#febd69]">Registry</Link>
          <Link to="/" className="block py-1 hover:text-[#febd69]">Gift Cards</Link>
          <Link to="/" className="block py-1 hover:text-[#febd69]">Sell</Link>
        </div>
      )}
    </nav>
  );
}
