import { Link, useSearchParams } from "react-router-dom";
import { products } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";
import { ChevronRight } from "lucide-react";

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  const filteredProducts = searchQuery
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery) ||
          p.category.toLowerCase().includes(searchQuery)
      )
    : products;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Banner */}
      {!searchQuery && (
        <div className="relative bg-gradient-to-r from-[#232f3e] to-[#37475a] text-white">
          <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 flex items-center">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Great Prices,<br />Delivered Fast
              </h1>
              <p className="text-gray-300 mb-4 text-sm md:text-base">
                Shop electronics, accessories, and more with free delivery on eligible orders.
              </p>
              <Link
                to="/?search=electronics"
                className="inline-block bg-[#febd69] hover:bg-[#f3a847] text-gray-900 font-bold py-2 px-6 rounded-sm text-sm transition-colors"
              >
                Shop Now
              </Link>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&h=300&fit=crop"
                alt="Shopping banner"
                className="rounded-lg max-w-[350px] object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb */}
      {searchQuery && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-2 text-xs text-gray-600 flex items-center gap-1">
            <Link to="/" className="hover:underline text-[#007185]">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-900">Search: "{searchQuery}"</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Categories Row */}
        {!searchQuery && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { name: "Electronics", img: "https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?w=300&h=300&fit=crop", query: "electronics" },
              { name: "Accessories", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop", query: "accessories" },
              { name: "Gaming", img: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=300&h=300&fit=crop", query: "gaming" },
              { name: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop", query: "audio" },
            ].map((cat) => (
              <Link
                key={cat.name}
                to={`/?search=${cat.query}`}
                className="bg-white p-4 rounded-sm shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="font-bold text-sm mb-2">{cat.name}</h3>
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-32 object-cover rounded"
                />
                <p className="text-[#007185] text-xs mt-2 hover:underline">Shop now</p>
              </Link>
            ))}
          </div>
        )}

        {/* Results count */}
        {searchQuery && (
          <div className="mb-4">
            <h2 className="text-lg font-medium text-gray-900">
              {filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""} for "{searchQuery}"
            </h2>
          </div>
        )}

        {/* Product Grid */}
        <ProductGrid
          products={filteredProducts}
          title={searchQuery ? undefined : "Featured Products"}
        />
      </div>
    </div>
  );
}
