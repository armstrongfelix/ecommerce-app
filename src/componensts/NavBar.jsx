// src/components/NavBar.jsx
import { useState } from "react";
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
import { BsPerson } from "react-icons/bs";
import { useCart } from "../context/CartContext";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { getCartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-12">
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="md:hidden rounded-md p-2 text-2xl text-slate-700 hover:bg-slate-100"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <MdClose /> : <FiAlignJustify />}
          </button>

          <div className="flex items-center gap-2 text-2xl font-bold font-['Segoe UI'] text-slate-900 hover:text-slate-500 active:text-amber-700 cursor-pointer ">
            <Link to="/" className="flex items-center gap-2">
              <span>JUMIA</span>
            </Link>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-white">
              <MdStar />
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-0 md:max-w-2xl">
          <div className="flex items-center gap-3 rounded-full bg-gray-100 px-3 py-2 shadow-sm">
            <IoSearchSharp className="text-2xl text-slate-600" />
            <input
              type="text"
              placeholder="Search products and brands"
              className="w-full bg-transparent text-base outline-none placeholder:text-slate-500"
            />
            <button className="rounded-full bg-amber-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-amber-400 active:bg-amber-600">
              Search
            </button>
          </div>
        </div>

        <div className="hidden items-center gap-4 text-base font-semibold md:flex">
          <div className="flex items-center gap-2 rounded-full px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-amber-500 cursor-pointer">
            <BsPerson className="text-2xl" />
            <span>Account</span>
            <MdExpandMore />
          </div>

          <div className="flex items-center gap-2 rounded-full px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-amber-500 cursor-pointer">
            <MdHelpOutline className="text-2xl" />
            <span>Help</span>
            <MdExpandMore />
          </div>

          <div className="flex items-center gap-2 rounded-full px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-amber-500 cursor-pointer relative">
            <Link to="/cart" className="flex items-center gap-2">
              <MdOutlineShoppingCart className="text-2xl" />
              <span>Cart</span>
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {getCartCount()}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`${menuOpen ? "block" : "hidden"} border-t border-slate-200 bg-white px-4 pb-4 md:hidden`}
      >
        <div className="space-y-3 pt-4">
          <button className="flex w-full items-center justify-between rounded-full bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200">
            <span className="flex items-center gap-3">
              <BsPerson className="text-2xl" />
              Account
            </span>
            <MdExpandMore />
          </button>

          <button className="flex w-full items-center justify-between rounded-full bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200">
            <span className="flex items-center gap-3">
              <MdHelpOutline className="text-2xl" />
              Help
            </span>
            <MdExpandMore />
          </button>

          <Link to="/cart" className="block">
            <div className="flex w-full items-center rounded-full bg-slate-100 px-4 py-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-200 relative">
              <MdOutlineShoppingCart className="text-2xl" />
              <span className="ml-3">Cart</span>
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {getCartCount()}
                </span>
              )}
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
