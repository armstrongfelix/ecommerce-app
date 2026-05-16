// src/pages/CartPage.jsx
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { MdDelete, MdAdd, MdRemove, MdShoppingCart } from "react-icons/md";

function CartPage() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <MdShoppingCart className="text-6xl text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mb-6">
          Looks like you haven't added any items yet
        </p>
        <Link to="/products">
          <button className="px-6 py-3 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-white font-semibold rounded-lg transition">
            Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">
        Shopping Cart
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items Section */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 bg-gray-100 p-4 font-semibold text-gray-700">
              <div className="col-span-5">Product</div>
              <div className="col-span-3 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-1 text-center">Total</div>
              <div className="col-span-1"></div>
            </div>

            {cartItems.map((item) => (
              <div key={item.id} className="border-t border-gray-200 p-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Product Info */}
                  <div className="md:col-span-5 flex gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-contain rounded"
                    />
                    <div className="flex-1">
                      <Link to={`/products/${item.id}`}>
                        <h3 className="font-semibold text-gray-800 hover:text-amber-600 line-clamp-2">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-500 capitalize">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-3 text-left md:text-center">
                    <span className="md:hidden font-semibold mr-2">Price:</span>
                    <span className="text-gray-700">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-2 justify-start md:justify-center">
                      <span className="md:hidden font-semibold mr-2">Qty:</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1 rounded-md bg-gray-200 hover:bg-gray-300 transition"
                        aria-label="Decrease quantity"
                      >
                        <MdRemove />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1 rounded-md bg-gray-200 hover:bg-gray-300 transition"
                        aria-label="Increase quantity"
                      >
                        <MdAdd />
                      </button>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="md:col-span-1">
                    <div className="text-left md:text-center">
                      <span className="md:hidden font-semibold mr-2">
                        Total:
                      </span>
                      <span className="font-bold text-purple-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Delete Button */}
                  <div className="md:col-span-1 text-left md:text-center">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 transition"
                      aria-label="Remove item"
                    >
                      <MdDelete className="text-2xl" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between">
            <Link to="/products">
              <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition">
                Continue Shopping
              </button>
            </Link>
            <button
              onClick={clearCart}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Items (
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                </span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-purple-600">
                    ${(getCartTotal() + getCartTotal() * 0.1).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Proceed to Checkout Button - Links to Checkout Page */}
            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-white font-semibold py-3 rounded-lg transition duration-200"
            >
              Proceed to Checkout
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Free shipping on all orders
            </p>

            {/* Payment Methods Icons */}
            <div className="mt-6 pt-4 border-t">
              <p className="text-xs text-gray-500 text-center mb-2">
                Secure Payment Methods
              </p>
              <div className="flex justify-center gap-3">
                <span className="text-sm">💳 Visa</span>
                <span className="text-sm">💳 Mastercard</span>
                <span className="text-sm">💰 PayPal</span>
                <span className="text-sm">📱 Apple Pay</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
