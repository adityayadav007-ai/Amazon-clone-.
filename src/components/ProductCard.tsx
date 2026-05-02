import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white border border-gray-200 rounded-sm flex flex-col hover:shadow-lg transition-shadow duration-200">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block p-4 flex items-center justify-center bg-gray-50 min-h-[200px]">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-[180px] object-contain hover:scale-105 transition-transform duration-200"
        />
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-[#c7511f] hover:underline">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? "text-[#ffa41c] fill-[#ffa41c]"
                    : "text-gray-300 fill-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-[#007185] hover:underline cursor-pointer">
            {product.reviews.toLocaleString()}
          </span>
        </div>

        {/* Price */}
        <div className="mt-1">
          <span className="text-xs align-top">$</span>
          <span className="text-xl font-bold text-gray-900">{Math.floor(product.price)}</span>
          <span className="text-xs align-top">{(product.price % 1).toFixed(2).substring(1)}</span>
        </div>

        <p className="text-xs text-gray-500 mt-1">Get it as soon as <span className="font-bold">Tomorrow</span></p>

        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(product)}
          className="mt-3 bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] text-sm font-medium py-1.5 px-4 rounded-full transition-colors w-full"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
