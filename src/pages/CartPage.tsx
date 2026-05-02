import { Link } from "react-router-dom";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Star } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart } = useCart();

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-sm p-8 text-center">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Your Amazon Cart is empty
            </h2>
            <p className="text-gray-600 mb-4">
              Check your Saved for later items below or continue shopping.
            </p>
            <Link
              to="/"
              className="inline-block bg-[#febd69] hover:bg-[#f3a847] text-gray-900 font-bold py-2 px-6 rounded-sm transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Cart Items */}
            <div className="flex-1 bg-white rounded-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-700">
                  Price
                </p>
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-sm text-[#007185] hover:underline hover:text-[#c7511f]"
                  >
                    Deselect all items
                  </button>
                )}
              </div>

              <hr className="border-gray-200 mb-4" />

              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                    {/* Image */}
                    <Link
                      to={`/product/${item.product.id}`}
                      className="shrink-0 w-24 h-24 bg-gray-50 flex items-center justify-center rounded"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="max-w-full max-h-full object-contain"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item.product.id}`}
                        className="text-sm font-medium text-gray-900 hover:text-[#c7511f] hover:underline line-clamp-2"
                      >
                        {item.product.title}
                      </Link>

                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(item.product.rating)
                                ? "text-[#ffa41c] fill-[#ffa41c]"
                                : "text-gray-300 fill-gray-300"
                            }`}
                          />
                        ))}
                        <span className="text-xs text-[#007185] hover:underline cursor-pointer">
                          {item.product.reviews.toLocaleString()}
                        </span>
                      </div>

                      <p className="text-xs text-[#007600] font-medium mt-1">In Stock</p>

                      <div className="flex items-center gap-3 mt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-gray-300 rounded-md bg-white">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="px-2 py-1 hover:bg-gray-100 border-r border-gray-300"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="px-2 py-1 hover:bg-gray-100 border-l border-gray-300"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-sm text-[#007185] hover:underline hover:text-[#c7511f]"
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="shrink-0 text-right">
                      <span className="text-lg font-bold text-[#b12704]">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-right">
                <p className="text-lg">
                  Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""}):{" "}
                  <span className="font-bold text-[#b12704]">${totalPrice.toFixed(2)}</span>
                </p>
              </div>
            </div>

            {/* Checkout Box */}
            <div className="lg:w-72 shrink-0">
              <div className="bg-white rounded-sm p-4 border border-gray-200">
                <div className="flex items-center gap-2 text-sm text-[#007600] mb-3">
                  <span className="inline-block w-2 h-2 bg-[#007600] rounded-full"></span>
                  Your order qualifies for FREE Shipping.
                </div>

                <p className="text-lg mb-4">
                  Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""}):{" "}
                  <span className="font-bold text-[#b12704]">${totalPrice.toFixed(2)}</span>
                </p>

                <div className="flex items-center gap-2 mb-4">
                  <input type="checkbox" id="gift" className="accent-[#ff9900]" />
                  <label htmlFor="gift" className="text-sm text-gray-700">
                    This order contains a gift
                  </label>
                </div>

                <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] text-sm font-medium py-2 rounded-full transition-colors mb-2">
                  Proceed to checkout
                </button>

                <Link
                  to="/"
                  className="block w-full bg-[#ffa41c] hover:bg-[#f8981c] border border-[#ff8f00] text-sm font-medium py-2 rounded-full transition-colors text-center"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
