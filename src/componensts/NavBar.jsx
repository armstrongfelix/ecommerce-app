// src/components/NavBar.jsx
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import { FiAlignJustify } from "react-icons/fi";
import {
  MdStar,
  MdExpandMore,
  MdHelpOutline,
  MdOutlineShoppingCart,
  MdClose,
} from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";
import { BsPerson, BsPersonCircle } from "react-icons/bs";
import { FiLogOut, FiUser, FiShoppingBag, FiSettings } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const userMenuRef = useRef(null);

  const { getCartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  // Close user menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to products page with search query
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-12">
        {/* Logo and Mobile Menu Button */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="md:hidden rounded-md p-2 text-2xl text-slate-700 hover:bg-slate-100"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <MdClose /> : <FiAlignJustify />}
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-2xl font-bold font-['Segoe UI'] text-slate-900 hover:text-slate-500 active:text-amber-700 cursor-pointer">
              <span>JUMIA</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-white">
                <MdStar />
              </span>
            </div>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex-1 min-w-0 md:max-w-2xl">
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-3 rounded-full bg-gray-100 px-3 py-2 shadow-sm"
          >
            <IoSearchSharp className="text-2xl text-slate-600" />
            <input
              type="text"
              placeholder="Search products and brands"
              className="w-full bg-transparent text-base outline-none placeholder:text-slate-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="rounded-full bg-amber-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-amber-400 active:bg-amber-600"
            >
              Search
            </button>
          </form>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-4 text-base font-semibold md:flex">
          {/* User Account Dropdown */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 rounded-full px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-amber-500"
            >
              {isAuthenticated && user ? (
                <>
                  <BsPersonCircle className="text-2xl" />
                  <span className="max-w-[100px] truncate">
                    {user.name || user.email?.split("@")[0] || "User"}
                  </span>
                  <MdExpandMore
                    className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                  />
                </>
              ) : (
                <>
                  <BsPerson className="text-2xl" />
                  <span>Account</span>
                  <MdExpandMore
                    className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                  />
                </>
              )}
            </button>

            {/* Dropdown Menu */}
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                {isAuthenticated ? (
                  <>
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">
                        {user?.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user?.email}
                      </p>
                    </div>
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <FiUser className="text-lg" />
                      My Profile
                    </Link>
                    <Link
                      to="/orders"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <FiShoppingBag className="text-lg" />
                      My Orders
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <FiSettings className="text-lg" />
                      Settings
                    </Link>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                    >
                      <FiLogOut className="text-lg" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Help Button */}
          <div className="flex items-center gap-2 rounded-full px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-amber-500 cursor-pointer">
            <MdHelpOutline className="text-2xl" />
            <span>Help</span>
            <MdExpandMore />
          </div>

          {/* Cart Button with Badge */}
          <div className="flex items-center gap-2 rounded-full px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-amber-500 cursor-pointer relative">
            <Link to="/cart" className="flex items-center gap-2">
              <MdOutlineShoppingCart className="text-2xl" />
              <span>Cart</span>
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
                  {getCartCount()}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${menuOpen ? "block" : "hidden"} border-t border-slate-200 bg-white px-4 pb-4 md:hidden`}
      >
        <div className="space-y-3 pt-4">
          {/* User Section */}
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-3 px-4 py-3 bg-amber-50 rounded-lg">
                <BsPersonCircle className="text-3xl text-amber-500" />
                <div>
                  <p className="font-semibold text-gray-900">
                    {user?.name || "User"}
                  </p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>

              <Link
                to="/profile"
                className="flex w-full items-center gap-3 rounded-lg bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200 transition"
                onClick={() => setMenuOpen(false)}
              >
                <FiUser className="text-xl" />
                My Profile
              </Link>

              <Link
                to="/orders"
                className="flex w-full items-center gap-3 rounded-lg bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200 transition"
                onClick={() => setMenuOpen(false)}
              >
                <FiShoppingBag className="text-xl" />
                My Orders
              </Link>

              <Link
                to="/settings"
                className="flex w-full items-center gap-3 rounded-lg bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200 transition"
                onClick={() => setMenuOpen(false)}
              >
                <FiSettings className="text-xl" />
                Settings
              </Link>

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg bg-red-100 px-4 py-3 text-left text-base font-semibold text-red-700 hover:bg-red-200 transition"
              >
                <FiLogOut className="text-xl" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex w-full items-center gap-3 rounded-lg bg-amber-500 px-4 py-3 text-left text-base font-semibold text-white hover:bg-amber-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                <BsPerson className="text-xl" />
                Sign In
              </Link>

              <Link
                to="/register"
                className="flex w-full items-center gap-3 rounded-lg bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200 transition"
                onClick={() => setMenuOpen(false)}
              >
                <BsPerson className="text-xl" />
                Create Account
              </Link>
            </>
          )}

          <div className="h-px bg-gray-200 my-2"></div>

          {/* Help Link */}
          <button className="flex w-full items-center gap-3 rounded-lg bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200 transition">
            <MdHelpOutline className="text-xl" />
            Help Center
          </button>

          {/* Cart Link */}
          <Link
            to="/cart"
            className="flex w-full items-center justify-between rounded-lg bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200 transition relative"
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex items-center gap-3">
              <MdOutlineShoppingCart className="text-xl" />
              <span>Cart</span>
            </div>
            {getCartCount() > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {getCartCount()}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
