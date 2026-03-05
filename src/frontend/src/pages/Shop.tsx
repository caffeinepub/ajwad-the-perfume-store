import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { CATEGORIES, PRODUCTS } from "../data/products";

interface ShopProps {
  onNavigate: (page: string, params?: { productId?: number }) => void;
}

export default function Shop({ onNavigate }: ShopProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.active !== false);

    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    if (sortBy === "price_asc")
      list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc")
      list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "name_asc")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [activeCategory, search, sortBy]);

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
    >
      {/* Page Header */}
      <div
        className="py-12"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.14 0.02 60) 0%, oklch(0.20 0.03 75) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-2"
            style={{ color: "oklch(0.78 0.115 80)" }}
          >
            Our Collection
          </p>
          <h1
            className="font-display font-bold text-4xl md:text-5xl"
            style={{ color: "oklch(0.88 0.08 82)" }}
          >
            Shop All Fragrances
          </h1>
          <p className="text-sm mt-3" style={{ color: "oklch(0.65 0.04 75)" }}>
            {PRODUCTS.length} carefully curated scents
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Bar */}
        <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm border border-stone-100">
          {/* Search */}
          <div className="relative mb-5">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: "oklch(0.55 0.03 60)" }}
            />
            <input
              type="text"
              placeholder="Search fragrances..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="shop.search_input"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border outline-none transition-colors focus:ring-2"
              style={{
                borderColor: "oklch(0.88 0.02 75)",
                backgroundColor: "oklch(0.98 0.004 75)",
                color: "oklch(0.25 0.02 60)",
              }}
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-5">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-ocid={`shop.category.${cat.toLowerCase()}.tab`}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                style={
                  activeCategory === cat
                    ? {
                        backgroundColor: "oklch(0.62 0.12 75)",
                        color: "white",
                      }
                    : {
                        backgroundColor: "oklch(0.95 0.01 75)",
                        color: "oklch(0.40 0.03 60)",
                      }
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              size={14}
              style={{ color: "oklch(0.55 0.03 60)" }}
            />
            <span className="text-xs" style={{ color: "oklch(0.55 0.03 60)" }}>
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              data-ocid="shop.sort.select"
              className="text-sm border rounded-lg px-2 py-1 outline-none"
              style={{
                borderColor: "oklch(0.88 0.02 75)",
                color: "oklch(0.25 0.02 60)",
                backgroundColor: "white",
              }}
            >
              <option value="default">Default</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A-Z</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm mb-5" style={{ color: "oklch(0.50 0.03 60)" }}>
          Showing{" "}
          <strong style={{ color: "oklch(0.25 0.02 60)" }}>
            {filtered.length}
          </strong>{" "}
          {filtered.length === 1 ? "product" : "products"}
          {activeCategory !== "All" ? ` in "${activeCategory}"` : ""}
        </p>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20" data-ocid="shop.empty_state">
            <p className="text-4xl mb-4">🔍</p>
            <p
              className="font-semibold text-lg mb-2"
              style={{ color: "oklch(0.25 0.02 60)" }}
            >
              No fragrances found
            </p>
            <p className="text-sm" style={{ color: "oklch(0.50 0.03 60)" }}>
              Try a different search or category
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              data-ocid="shop.clear_filters.button"
              className="mt-4 text-sm font-semibold"
              style={{ color: "oklch(0.62 0.12 75)" }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
