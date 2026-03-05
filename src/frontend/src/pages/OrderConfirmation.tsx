import { ArrowRight, CheckCircle2, Package } from "lucide-react";
import { motion } from "motion/react";

interface OrderConfirmationProps {
  onNavigate: (page: string) => void;
}

export default function OrderConfirmation({
  onNavigate,
}: OrderConfirmationProps) {
  const orderId = `ORD-${Date.now().toString().slice(-8)}`;

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
      style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-lg"
        style={{ border: "1px solid oklch(0.90 0.02 75)" }}
        data-ocid="order_confirmation.panel"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.2,
            type: "spring",
            stiffness: 200,
          }}
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ backgroundColor: "oklch(0.93 0.06 145)" }}
        >
          <CheckCircle2 size={40} style={{ color: "oklch(0.55 0.15 145)" }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          <h1
            className="font-display font-bold text-3xl mb-2"
            style={{ color: "oklch(0.18 0.02 60)" }}
          >
            Order Placed!
          </h1>
          <p className="text-sm mb-4" style={{ color: "oklch(0.50 0.03 60)" }}>
            Thank you for shopping with AJWAD
          </p>

          {/* Order ID */}
          <div
            className="rounded-xl px-5 py-3 mb-6 inline-block"
            style={{ backgroundColor: "oklch(0.96 0.02 75)" }}
          >
            <p
              className="text-xs font-medium"
              style={{ color: "oklch(0.55 0.03 60)" }}
            >
              Order ID
            </p>
            <p
              className="font-bold text-sm font-mono mt-0.5"
              style={{ color: "oklch(0.62 0.12 75)" }}
            >
              {orderId}
            </p>
          </div>

          {/* Tracking info */}
          <div className="space-y-3 mb-8">
            {[
              {
                icon: <Package size={16} />,
                title: "Order Confirmed",
                desc: "We've received your order",
                done: true,
              },
              {
                icon: "📦",
                title: "Processing",
                desc: "Your order is being prepared",
                done: false,
              },
              {
                icon: "🚚",
                title: "Out for Delivery",
                desc: "Estimated 3-5 business days",
                done: false,
              },
            ].map((step) => (
              <div
                key={step.title}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  backgroundColor: step.done
                    ? "oklch(0.93 0.06 145 / 0.5)"
                    : "oklch(0.97 0.006 75)",
                }}
              >
                <span
                  style={{
                    color: step.done
                      ? "oklch(0.55 0.15 145)"
                      : "oklch(0.65 0.03 60)",
                  }}
                >
                  {step.icon}
                </span>
                <div className="text-left">
                  <p
                    className="text-xs font-semibold"
                    style={{
                      color: step.done
                        ? "oklch(0.40 0.10 145)"
                        : "oklch(0.35 0.02 60)",
                    }}
                  >
                    {step.title}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.55 0.03 60)" }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs mb-6" style={{ color: "oklch(0.55 0.03 60)" }}>
            For queries, contact us at{" "}
            <a
              href="tel:+919353622263"
              className="font-semibold"
              style={{ color: "oklch(0.62 0.12 75)" }}
            >
              +91 93536 22263
            </a>
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onNavigate("shop")}
              data-ocid="order_confirmation.shop_again.button"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
              style={{
                backgroundColor: "oklch(0.62 0.12 75)",
                color: "white",
              }}
            >
              Continue Shopping <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("home")}
              data-ocid="order_confirmation.go_home.button"
              className="flex-1 py-3 rounded-xl font-semibold text-sm border transition-all hover:bg-amber-50"
              style={{
                borderColor: "oklch(0.88 0.02 75)",
                color: "oklch(0.45 0.03 60)",
              }}
            >
              Go Home
            </button>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
