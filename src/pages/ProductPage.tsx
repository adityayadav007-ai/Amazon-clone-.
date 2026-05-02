import { useParams, useNavigate, Link } from "react-router-dom";
import { Star, ChevronRight, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductGrid from "@/components/ProductGrid";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-4">The product you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate("/")}
            className="bg-[#febd69] hover:bg-[#f3a847] text-gray-900 font-bold py-2 px-6 rounded-sm transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const cartItem = cart.find((item) => item.product.id === product.id);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2 text-xs text-gray-600 flex items-center gap-1">
          <Link to="/" className="hover:underline text-[#007185]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-900">{product.title}</span>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-sm p-4 md:p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Image */}
            <div className="md:w-1/3 flex items-center justify-center bg-gray-50 rounded p-4">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-[300px] object-contain"
              />
            </div>

            {/* Info */}
            <div className="md:w-1/3 flex flex-col">
              <h1 className="text-xl md:text-2xl font-medium text-gray-900 mb-2">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "text-[#ffa41c] fill-[#ffa41c]"
                          : "text-gray-300 fill-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[#007185] text-sm hover:underline cursor-pointer">
                  {product.reviews.toLocaleString()} ratings
                </span>
              </div>

              <hr className="border-gray-200 my-3" />

              {/* Price */}
              <div className="mb-3">
                <span className="text-sm text-gray-500">Price:</span>
                <div className="inline-flex items-baseline ml-1">
                  <span className="text-xs align-top">$</span>
                  <span className="text-3xl font-bold text-[#b12704]">{Math.floor(product.price)}</span>
                  <span className="text-sm align-top text-[#b12704]">{(product.price % 1).toFixed(2).substring(1)}</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2 text-sm text-gray-700 mb-4">
                <div className="flex items-start gap-2">
                  <Truck className="w-4 h-4 mt-0.5 text-gray-500" />
                  <span><span className="font-bold">FREE delivery</span> Tomorrow. Order within 3 hrs 20 mins.</span>
                </div>
                <div className="flex items-start gap-2">
                  <RotateCcw className="w-4 h-4 mt-0.5 text-gray-500" />
                  <span><span className="font-bold">30-day returns</span> with free return shipping.</span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 mt-0.5 text-gray-500" />
                  <span><span className="font-bold">2-year warranty</span> included with purchase.</span>
                </div>
              </div>

              <hr className="border-gray-200 my-3" />

              {/* Description */}
              <div>
                <h3 className="font-bold text-gray-900 mb-1">About this item</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            </div>

            {/* Buy Box */}
            <div className="md:w-1/3">
              <div className="border border-gray-300 rounded-md p-4">
                <div className="mb-3">
                  <span className="text-sm text-gray-500">Price:</span>
                  <div className="inline-flex items-baseline ml-1">
                    <span className="text-xs align-top">$</span>
                    <span className="text-2xl font-bold text-[#b12704]">{Math.floor(product.price)}</span>
                    <span className="text-sm align-top text-[#b12704]">{(product.price % 1).toFixed(2).substring(1)}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-3">
                  <span className="text-[#007185]">FREE delivery</span>{" "}
                  <span className="font-bold">Tomorrow</span>
                </p>

                <p className="text-sm text-[#007185] mb-4 hover:underline cursor-pointer">
                  Deliver to Your Location
                </p>

                <p className={`text-sm font-bold mb-4 ${product.id < 10 ? "text-[#007600]" : "text-[#c7511f]"}`}>
                  {product.id < 10 ? "In Stock" : "Only 3 left in stock - order soon."}
                </p>

                {cartItem && (
                  <div className="flex items-center gap-3 mb-3 bg-gray-50 p-2 rounded">
                    <span className="text-sm text-gray-700">In Cart:</span>
                    <div className="flex items-center gap-2">
                      <button className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded bg-white hover:bg-gray-100">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-6 text-center">{cartItem.quantity}</span>
                      <button className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded bg-white hover:bg-gray-100">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] text-sm font-medium py-2 rounded-full transition-colors mb-2"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                  className="w-full bg-[#ffa41c] hover:bg-[#f8981c] border border-[#ff8f00] text-sm font-medium py-2 rounded-full transition-colors"
                >
                  Buy Now
                </button>

                <div className="mt-3 text-xs text-gray-500">
                  <p>Ships from Amazon Clone</p>
                  <p>Sold by Amazon Clone</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-6">
            <ProductGrid products={relatedProducts} title="Customers also viewed" />
          </div>
        )}
      </div>
    </div>
  );
}
