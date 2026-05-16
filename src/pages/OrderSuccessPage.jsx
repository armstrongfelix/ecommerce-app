// src/pages/OrderSuccessPage.jsx
import { Link } from "react-router";
import {
  MdCheckCircle,
  MdShoppingBag,
  MdHome,
  MdReceipt,
} from "react-icons/md";
import { useEffect } from "react";

function OrderSuccessPage() {
  // Get order details from localStorage (set during checkout)
  const orderDetails = JSON.parse(localStorage.getItem("lastOrder") || "{}");

  // Generate a random order number if not exists
  const orderNumber =
    orderDetails.orderNumber ||
    `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const orderDate = orderDetails.orderDate || new Date().toLocaleDateString();
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  useEffect(() => {
    // Clear the order from localStorage after displaying
    // This prevents showing the same order on refresh
    return () => {
      // Keep it for this session only
      setTimeout(() => {
        localStorage.removeItem("lastOrder");
      }, 5000);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Success Animation Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Green Header */}
          <div className="bg-green-500 p-6 text-center">
            <div className="inline-block bg-white rounded-full p-3 mb-4 animate-bounce">
              <MdCheckCircle className="text-green-500 text-6xl" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Order Successfully Placed! 🎉
            </h1>
            <p className="text-green-100 text-lg">
              Thank you for shopping with Jumia
            </p>
          </div>

          {/* Order Info */}
          <div className="p-6 md:p-8">
            {/* Order Details Card */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 pb-4 border-b border-gray-200">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Order Number</p>
                  <p className="text-xl font-bold text-gray-800">
                    {orderNumber}
                  </p>
                </div>
                <div className="mt-2 md:mt-0">
                  <p className="text-sm text-gray-500 mb-1">Order Date</p>
                  <p className="text-gray-700 font-semibold">{orderDate}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">
                    Estimated Delivery
                  </p>
                  <p className="text-gray-700 font-semibold">
                    {estimatedDelivery.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                  <p className="text-gray-700 font-semibold capitalize">
                    {orderDetails.paymentMethod?.replace(/_/g, " ") ||
                      "Credit Card"}
                  </p>
                </div>
              </div>

              {/* Shipping Address */}
              {orderDetails.shippingAddress && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500 mb-2">Shipping Address</p>
                  <p className="text-gray-700">
                    {orderDetails.shippingAddress.fullName}
                    <br />
                    {orderDetails.shippingAddress.address}
                    <br />
                    {orderDetails.shippingAddress.city},{" "}
                    {orderDetails.shippingAddress.state}{" "}
                    {orderDetails.shippingAddress.zipCode}
                    <br />
                    Phone: {orderDetails.shippingAddress.phone}
                  </p>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MdReceipt className="text-amber-500" />
                Order Summary
              </h2>

              <div className="bg-gray-50 rounded-lg p-4 mb-4 max-h-64 overflow-y-auto">
                {orderDetails.items &&
                  orderDetails.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-3 py-3 border-b border-gray-200 last:border-0"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-contain rounded"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 text-sm line-clamp-2">
                          {item.title}
                        </p>
                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold text-purple-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${orderDetails.subtotal?.toFixed(2) || "0.00"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600">
                    {orderDetails.shipping === 0
                      ? "Free"
                      : `$${orderDetails.shipping?.toFixed(2) || "0.00"}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax (10%)</span>
                  <span>${orderDetails.tax?.toFixed(2) || "0.00"}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total Paid</span>
                    <span className="text-green-600">
                      ${orderDetails.total?.toFixed(2) || "0.00"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* What's Next */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-bold text-blue-800 mb-2">What's Next?</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>✓ You'll receive a confirmation email shortly</li>
                <li>✓ Our team will process your order within 24 hours</li>
                <li>✓ You can track your order status in your account</li>
                <li>✓ Expect delivery within 3-5 business days</li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <button className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-lg transition flex items-center justify-center gap-2">
                  <MdShoppingBag className="text-xl" />
                  Continue Shopping
                </button>
              </Link>
              <Link to="/">
                <button className="w-full sm:w-auto px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition flex items-center justify-center gap-2">
                  <MdHome className="text-xl" />
                  Back to Home
                </button>
              </Link>
            </div>

            {/* Customer Support */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Need help? Contact our customer support at{" "}
                <a
                  href="mailto:support@jumia.com"
                  className="text-amber-500 hover:underline"
                >
                  support@jumia.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
