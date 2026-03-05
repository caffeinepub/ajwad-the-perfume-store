import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

interface CartProps {
  onNavigate: (page: string) => void;
}

export default function Cart({ onNavigate }: CartProps) {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  const deliveryFee = totalPrice >= 1999 ? 0 : 99;
  const orderTotal = totalPrice + deliveryFee;

  if (items.length === 0) {
    return (
      <main
        className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
        style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
      >
        <div
          className="p-8 rounded-full"
          style={{ backgroundColor: "oklch(0.94 0.03 75)" }}
        >
          <ShoppingBag size={48} style={{ color: "oklch(0.62 0.12 75)" }} />
        </div>
        <div className="text-center" data-ocid="cart.empty_state">
          <h2
            className="font-display font-bold text-2xl mb-2"
            style={{ color: "oklch(0.20 0.02 60)" }}
          >
            Your cart is empty
          </h2>
          <p className="text-sm mb-6" style={{ color: "oklch(0.55 0.03 60)" }}>
            Discover our collection of luxury fragrances
          </p>
          <button
            type="button"
            onClick={() => onNavigate("shop")}
            data-ocid="cart.continue_shopping.button"
            className="flex items-center gap-2 mx-auto px-6 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
            style={{
              backgroundColor: "oklch(0.62 0.12 75)",
              color: "white",
            }}
          >
            Shop Now <ArrowRight size={16} />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen py-10"
      style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1
          className="font-display font-bold text-3xl mb-8"
          style={{ color: "oklch(0.18 0.02 60)" }}
        >
          Shopping Cart
          <span
            className="font-sans text-sm font-normal ml-3"
            style={{ color: "oklch(0.55 0.03 60)" }}
          >
            ({items.length} {items.length === 1 ? "item" : "items"})
          </span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1">
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-5 mb-4 flex gap-4 shadow-sm border border-stone-100"
                  data-ocid={`cart.item.${index + 1}`}
                >
                  {/* Image */}
                  <button
                    type="button"
                    className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer p-0 border-0 bg-transparent"
                    onClick={() => onNavigate("product")}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div>
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "oklch(0.62 0.12 75)" }}
                        >
                          {item.product.category}
                        </span>
                        <h3
                          className="font-semibold text-sm leading-snug mt-0.5"
                          style={{ color: "oklch(0.20 0.02 60)" }}
                        >
                          {item.product.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id)}
                        data-ocid={`cart.delete_button.${index + 1}`}
                        className="text-stone-300 hover:text-red-400 transition-colors flex-shrink-0"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div
                        className="flex items-center rounded-lg border overflow-hidden"
                        style={{ borderColor: "oklch(0.88 0.02 75)" }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          data-ocid={`cart.qty_minus.${index + 1}`}
                          className="px-2.5 py-1.5 hover:bg-amber-50 transition-colors"
                          style={{ color: "oklch(0.35 0.02 60)" }}
                        >
                          <Minus size={12} />
                        </button>
                        <span
                          className="w-8 text-center text-sm font-semibold"
                          style={{ color: "oklch(0.25 0.02 60)" }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          data-ocid={`cart.qty_plus.${index + 1}`}
                          className="px-2.5 py-1.5 hover:bg-amber-50 transition-colors"
                          style={{ color: "oklch(0.35 0.02 60)" }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Price */}
                      <span
                        className="font-bold text-base"
                        style={{ color: "oklch(0.25 0.02 60)" }}
                      >
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:w-80">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 sticky top-24">
              <h2
                className="font-semibold text-lg mb-5"
                style={{ color: "oklch(0.18 0.02 60)" }}
              >
                Order Summary
              </h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span style={{ color: "oklch(0.50 0.03 60)" }}>
                    Subtotal ({items.length} items)
                  </span>
                  <span style={{ color: "oklch(0.25 0.02 60)" }}>
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "oklch(0.50 0.03 60)" }}>Delivery</span>
                  <span
                    style={{
                      color:
                        deliveryFee === 0
                          ? "oklch(0.55 0.12 142)"
                          : "oklch(0.25 0.02 60)",
                    }}
                  >
                    {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.62 0.12 75)" }}
                  >
                    Add {formatPrice(1999 - totalPrice)} more for free delivery
                  </p>
                )}
              </div>

              <div
                className="border-t pt-4 mb-6"
                style={{ borderColor: "oklch(0.92 0.01 75)" }}
              >
                <div className="flex justify-between font-bold">
                  <span style={{ color: "oklch(0.18 0.02 60)" }}>Total</span>
                  <span
                    className="text-lg"
                    style={{ color: "oklch(0.25 0.02 60)" }}
                  >
                    {formatPrice(orderTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("checkout")}
                data-ocid="cart.checkout.button"
                className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: "oklch(0.62 0.12 75)",
                  color: "white",
                  boxShadow: "0 4px 16px oklch(0.62 0.12 75 / 0.35)",
                }}
              >
                Proceed to Checkout <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("shop")}
                data-ocid="cart.continue_shopping.button"
                className="w-full mt-3 py-2.5 text-sm font-medium rounded-xl border transition-colors hover:bg-amber-50"
                style={{
                  borderColor: "oklch(0.88 0.02 75)",
                  color: "oklch(0.45 0.03 60)",
                }}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
