import { ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";

interface ProductCardProps {
  product: Product;
  onNavigate: (page: string, params?: { productId?: number }) => void;
  index?: number;
}

export default function ProductCard({
  product,
  onNavigate,
  index = 0,
}: ProductCardProps) {
  const { addItem } = useCart();

  function handleAddToCart(e: React.MouseEvent) {
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart`, {
      description: formatPrice(product.price),
    });
  }

  return (
    <motion.div
      className="bg-white rounded-xl overflow-hidden cursor-pointer group"
      style={{
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        border: "1px solid oklch(0.92 0.01 75)",
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.14)" }}
      onClick={() => onNavigate("product", { productId: product.id })}
      data-ocid={`shop.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category Badge */}
        <span
          className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{
            backgroundColor: "oklch(0.78 0.115 80 / 0.9)",
            color: "oklch(0.15 0.01 60)",
          }}
        >
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Rating stars (decorative) */}
        <div className="flex gap-0.5 mb-2">
          {["1", "2", "3", "4", "5"].map((n) => (
            <Star
              key={n}
              size={12}
              fill="oklch(0.78 0.115 80)"
              style={{ color: "oklch(0.78 0.115 80)" }}
            />
          ))}
        </div>

        <h3
          className="font-semibold text-sm leading-snug mb-1 line-clamp-1"
          style={{ color: "oklch(0.20 0.02 60)" }}
        >
          {product.name}
        </h3>
        <p
          className="text-xs leading-relaxed line-clamp-2 mb-3"
          style={{ color: "oklch(0.50 0.03 60)" }}
        >
          {product.description}
        </p>

        {/* Price + Add to Cart */}
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-bold text-base"
            style={{ color: "oklch(0.25 0.02 60)" }}
          >
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={handleAddToCart}
            data-ocid={`shop.add_to_cart.${index + 1}`}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition-all hover:scale-105 active:scale-95"
            style={{
              backgroundColor: "oklch(0.62 0.12 75)",
              color: "white",
            }}
          >
            <ShoppingCart size={13} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}
