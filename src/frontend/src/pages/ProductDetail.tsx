import { ArrowLeft, Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { PRODUCTS, formatPrice } from "../data/products";

interface ProductDetailProps {
  productId: number;
  onNavigate: (page: string, params?: { productId?: number }) => void;
}

export default function ProductDetail({
  productId,
  onNavigate,
}: ProductDetailProps) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const { addItem, items, updateQuantity } = useCart();
  const [qty, setQty] = useState(1);

  const related = PRODUCTS.filter(
    (p) => p.id !== productId && p.category === product?.category,
  ).slice(0, 4);

  const cartItem = items.find((i) => i.product.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-2xl">Product not found</p>
        <button
          type="button"
          onClick={() => onNavigate("shop")}
          className="text-sm font-semibold"
          style={{ color: "oklch(0.62 0.12 75)" }}
        >
          Back to Shop
        </button>
      </div>
    );
  }

  function handleAddToCart() {
    if (!product) return;
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + qty);
    } else {
      for (let i = 0; i < qty; i++) addItem(product);
    }
    toast.success(`${product.name} added to cart`, {
      description: `${qty} × ${formatPrice(product.price)}`,
    });
  }

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <button
          type="button"
          onClick={() => onNavigate("shop")}
          data-ocid="product.back.button"
          className="flex items-center gap-2 text-sm font-medium mb-6 transition-colors"
          style={{ color: "oklch(0.50 0.03 60)" }}
        >
          <ArrowLeft size={16} /> Back to Shop
        </button>

        {/* Product Layout */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Category Badge */}
              <span
                className="absolute top-5 left-5 text-xs font-bold px-3 py-1.5 rounded-full"
                style={{
                  backgroundColor: "oklch(0.78 0.115 80)",
                  color: "oklch(0.12 0.01 60)",
                }}
              >
                {product.category}
              </span>
            </motion.div>

            {/* Details */}
            <motion.div
              className="p-8 md:p-10 flex flex-col justify-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {["1", "2", "3", "4", "5"].map((n) => (
                  <Star
                    key={n}
                    size={16}
                    fill="oklch(0.78 0.115 80)"
                    style={{ color: "oklch(0.78 0.115 80)" }}
                  />
                ))}
                <span
                  className="text-xs ml-2"
                  style={{ color: "oklch(0.55 0.03 60)" }}
                >
                  (4.8 / 5)
                </span>
              </div>

              <h1
                className="font-display font-bold text-3xl md:text-4xl leading-tight mb-3"
                style={{ color: "oklch(0.18 0.02 60)" }}
              >
                {product.name}
              </h1>

              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: "oklch(0.45 0.03 60)" }}
              >
                {product.description}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span
                  className="font-display font-bold text-4xl"
                  style={{ color: "oklch(0.25 0.02 60)" }}
                >
                  {formatPrice(product.price)}
                </span>
                <span
                  className="text-sm line-through"
                  style={{ color: "oklch(0.70 0.02 60)" }}
                >
                  {formatPrice(Math.round(product.price * 1.2))}
                </span>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: "oklch(0.92 0.08 142)",
                    color: "oklch(0.35 0.12 142)",
                  }}
                >
                  20% OFF
                </span>
              </div>

              {/* Stock */}
              <p
                className="text-xs mb-6"
                style={{ color: "oklch(0.55 0.03 60)" }}
              >
                {product.stock > 10 ? (
                  <span style={{ color: "oklch(0.55 0.12 142)" }}>
                    ✓ In Stock ({product.stock} units)
                  </span>
                ) : (
                  <span style={{ color: "oklch(0.62 0.15 25)" }}>
                    ⚠ Only {product.stock} left!
                  </span>
                )}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span
                  className="text-sm font-medium"
                  style={{ color: "oklch(0.35 0.02 60)" }}
                >
                  Qty:
                </span>
                <div
                  className="flex items-center rounded-xl border overflow-hidden"
                  style={{ borderColor: "oklch(0.88 0.02 75)" }}
                >
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    data-ocid="product.qty_minus.button"
                    className="px-3 py-2 transition-colors hover:bg-amber-50"
                    style={{ color: "oklch(0.35 0.02 60)" }}
                  >
                    <Minus size={14} />
                  </button>
                  <span
                    className="w-10 text-center text-sm font-semibold"
                    style={{ color: "oklch(0.25 0.02 60)" }}
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    data-ocid="product.qty_plus.button"
                    className="px-3 py-2 transition-colors hover:bg-amber-50"
                    style={{ color: "oklch(0.35 0.02 60)" }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  data-ocid="product.add_to_cart.button"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    backgroundColor: "oklch(0.62 0.12 75)",
                    color: "white",
                    boxShadow: "0 4px 16px oklch(0.62 0.12 75 / 0.35)",
                  }}
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart();
                    onNavigate("checkout");
                  }}
                  data-ocid="product.buy_now.button"
                  className="flex-1 py-3.5 rounded-xl font-semibold border transition-all hover:scale-[1.02]"
                  style={{
                    borderColor: "oklch(0.62 0.12 75)",
                    color: "oklch(0.62 0.12 75)",
                  }}
                >
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div
                className="mt-8 grid grid-cols-2 gap-3 border-t pt-6"
                style={{ borderColor: "oklch(0.92 0.01 75)" }}
              >
                {[
                  "Free delivery above ₹1,999",
                  "Gift wrapping available",
                  "100% authentic",
                  "Easy returns",
                ].map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "oklch(0.45 0.03 60)" }}
                  >
                    <span style={{ color: "oklch(0.62 0.12 75)" }}>✓</span>
                    {feat}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2
              className="font-display font-bold text-2xl mb-6"
              style={{ color: "oklch(0.20 0.02 60)" }}
            >
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((p, i) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onNavigate={onNavigate}
                  index={i}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
