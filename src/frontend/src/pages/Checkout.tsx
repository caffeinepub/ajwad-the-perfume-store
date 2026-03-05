import { ArrowLeft, CheckCircle2, CreditCard, Truck } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

interface CheckoutProps {
  onNavigate: (page: string) => void;
}

interface OrderForm {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: "cod" | "online";
}

export default function Checkout({ onNavigate }: CheckoutProps) {
  const { items, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState<OrderForm>({
    name: "",
    phone: "",
    address: "",
    city: "Mangalore",
    pincode: "",
    paymentMethod: "cod",
  });
  const [errors, setErrors] = useState<Partial<OrderForm>>({});
  const [submitting, setSubmitting] = useState(false);

  const deliveryFee = totalPrice >= 1999 ? 0 : 99;
  const orderTotal = totalPrice + deliveryFee;

  if (items.length === 0) {
    return (
      <main
        className="min-h-screen flex flex-col items-center justify-center gap-4"
        style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
      >
        <p
          className="text-lg font-semibold"
          style={{ color: "oklch(0.25 0.02 60)" }}
        >
          No items in cart
        </p>
        <button
          type="button"
          onClick={() => onNavigate("shop")}
          data-ocid="checkout.back_to_shop.button"
          className="text-sm font-semibold"
          style={{ color: "oklch(0.62 0.12 75)" }}
        >
          Continue Shopping
        </button>
      </main>
    );
  }

  function validate(): boolean {
    const newErrors: Partial<OrderForm> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode))
      newErrors.pincode = "Enter a valid 6-digit pincode";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    // Save order to localStorage
    const orders = JSON.parse(
      localStorage.getItem("ajwad_orders") || "[]",
    ) as unknown[];
    const orderId = `ORD-${Date.now()}`;
    const newOrder = {
      id: orderId,
      customer: form.name,
      phone: form.phone,
      address: `${form.address}, ${form.city} - ${form.pincode}`,
      items: items.map((i) => ({
        name: i.product.name,
        qty: i.quantity,
        price: i.product.price,
      })),
      total: orderTotal,
      paymentMethod: form.paymentMethod,
      status: "pending",
      date: new Date().toISOString(),
    };
    orders.push(newOrder);
    localStorage.setItem("ajwad_orders", JSON.stringify(orders));

    clearCart();

    setTimeout(() => {
      setSubmitting(false);
      onNavigate("order-confirmation");
    }, 800);
  }

  function handleChange(field: keyof OrderForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <main
      className="min-h-screen py-10"
      style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate("cart")}
          data-ocid="checkout.back.button"
          className="flex items-center gap-2 text-sm font-medium mb-6"
          style={{ color: "oklch(0.50 0.03 60)" }}
        >
          <ArrowLeft size={16} /> Back to Cart
        </button>

        <h1
          className="font-display font-bold text-3xl mb-8"
          style={{ color: "oklch(0.18 0.02 60)" }}
        >
          Checkout
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="flex-1">
            <form onSubmit={handleSubmit} noValidate>
              {/* Delivery Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                <h2
                  className="font-semibold text-base mb-5 flex items-center gap-2"
                  style={{ color: "oklch(0.18 0.02 60)" }}
                >
                  <Truck size={18} style={{ color: "oklch(0.62 0.12 75)" }} />
                  Delivery Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "oklch(0.35 0.02 60)" }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Enter your full name"
                      data-ocid="checkout.name.input"
                      className="w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors"
                      style={{
                        borderColor: errors.name
                          ? "oklch(0.62 0.20 25)"
                          : "oklch(0.88 0.02 75)",
                        backgroundColor: "oklch(0.98 0.004 75)",
                        color: "oklch(0.25 0.02 60)",
                      }}
                    />
                    {errors.name && (
                      <p
                        className="text-xs mt-1"
                        style={{ color: "oklch(0.55 0.20 25)" }}
                        data-ocid="checkout.name.error_state"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "oklch(0.35 0.02 60)" }}
                    >
                      Phone Number *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      data-ocid="checkout.phone.input"
                      className="w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors"
                      style={{
                        borderColor: errors.phone
                          ? "oklch(0.62 0.20 25)"
                          : "oklch(0.88 0.02 75)",
                        backgroundColor: "oklch(0.98 0.004 75)",
                        color: "oklch(0.25 0.02 60)",
                      }}
                    />
                    {errors.phone && (
                      <p
                        className="text-xs mt-1"
                        style={{ color: "oklch(0.55 0.20 25)" }}
                        data-ocid="checkout.phone.error_state"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "oklch(0.35 0.02 60)" }}
                    >
                      Street Address *
                    </label>
                    <textarea
                      id="checkout-address"
                      value={form.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                      placeholder="Flat/House no, Street, Locality"
                      rows={2}
                      data-ocid="checkout.address.textarea"
                      className="w-full px-4 py-2.5 rounded-xl text-sm border outline-none resize-none transition-colors"
                      style={{
                        borderColor: errors.address
                          ? "oklch(0.62 0.20 25)"
                          : "oklch(0.88 0.02 75)",
                        backgroundColor: "oklch(0.98 0.004 75)",
                        color: "oklch(0.25 0.02 60)",
                      }}
                    />
                    {errors.address && (
                      <p
                        className="text-xs mt-1"
                        style={{ color: "oklch(0.55 0.20 25)" }}
                        data-ocid="checkout.address.error_state"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: "oklch(0.35 0.02 60)" }}
                      >
                        City *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => handleChange("city", e.target.value)}
                        placeholder="City"
                        data-ocid="checkout.city.input"
                        className="w-full px-4 py-2.5 rounded-xl text-sm border outline-none"
                        style={{
                          borderColor: errors.city
                            ? "oklch(0.62 0.20 25)"
                            : "oklch(0.88 0.02 75)",
                          backgroundColor: "oklch(0.98 0.004 75)",
                          color: "oklch(0.25 0.02 60)",
                        }}
                      />
                      {errors.city && (
                        <p
                          className="text-xs mt-1"
                          style={{ color: "oklch(0.55 0.20 25)" }}
                        >
                          {errors.city}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-pincode"
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: "oklch(0.35 0.02 60)" }}
                      >
                        Pincode *
                      </label>
                      <input
                        id="checkout-pincode"
                        type="text"
                        value={form.pincode}
                        onChange={(e) =>
                          handleChange("pincode", e.target.value)
                        }
                        placeholder="6-digit pincode"
                        maxLength={6}
                        data-ocid="checkout.pincode.input"
                        className="w-full px-4 py-2.5 rounded-xl text-sm border outline-none"
                        style={{
                          borderColor: errors.pincode
                            ? "oklch(0.62 0.20 25)"
                            : "oklch(0.88 0.02 75)",
                          backgroundColor: "oklch(0.98 0.004 75)",
                          color: "oklch(0.25 0.02 60)",
                        }}
                      />
                      {errors.pincode && (
                        <p
                          className="text-xs mt-1"
                          style={{ color: "oklch(0.55 0.20 25)" }}
                        >
                          {errors.pincode}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                <h2
                  className="font-semibold text-base mb-5 flex items-center gap-2"
                  style={{ color: "oklch(0.18 0.02 60)" }}
                >
                  <CreditCard
                    size={18}
                    style={{ color: "oklch(0.62 0.12 75)" }}
                  />
                  Payment Method
                </h2>

                <div className="space-y-3">
                  {[
                    {
                      id: "cod",
                      label: "Cash on Delivery",
                      desc: "Pay when your order arrives",
                      icon: "💵",
                    },
                    {
                      id: "online",
                      label: "Online Payment",
                      desc: "UPI, Cards, Net Banking",
                      icon: "💳",
                    },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className="flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all"
                      style={{
                        borderColor:
                          form.paymentMethod === method.id
                            ? "oklch(0.62 0.12 75)"
                            : "oklch(0.88 0.02 75)",
                        backgroundColor:
                          form.paymentMethod === method.id
                            ? "oklch(0.97 0.02 75)"
                            : "white",
                      }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={form.paymentMethod === method.id}
                        onChange={(e) =>
                          handleChange(
                            "paymentMethod",
                            e.target.value as "cod" | "online",
                          )
                        }
                        data-ocid={`checkout.payment.${method.id}.radio`}
                        className="hidden"
                      />
                      <span className="text-xl">{method.icon}</span>
                      <div>
                        <p
                          className="text-sm font-semibold"
                          style={{ color: "oklch(0.20 0.02 60)" }}
                        >
                          {method.label}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: "oklch(0.55 0.03 60)" }}
                        >
                          {method.desc}
                        </p>
                      </div>
                      <div
                        className="ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center"
                        style={{
                          borderColor:
                            form.paymentMethod === method.id
                              ? "oklch(0.62 0.12 75)"
                              : "oklch(0.75 0.02 60)",
                        }}
                      >
                        {form.paymentMethod === method.id && (
                          <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: "oklch(0.62 0.12 75)" }}
                          />
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-ocid="checkout.place_order.submit_button"
                className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all hover:scale-[1.01] disabled:opacity-70 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: "oklch(0.62 0.12 75)",
                  color: "white",
                  boxShadow: "0 4px 20px oklch(0.62 0.12 75 / 0.4)",
                }}
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Place Order · {formatPrice(orderTotal)}
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:w-80">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2
                className="font-semibold text-base mb-5"
                style={{ color: "oklch(0.18 0.02 60)" }}
              >
                Order Summary
              </h2>

              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3 items-start">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-xs font-medium line-clamp-1"
                        style={{ color: "oklch(0.25 0.02 60)" }}
                      >
                        {item.product.name}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.55 0.03 60)" }}
                      >
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "oklch(0.25 0.02 60)" }}
                    >
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="border-t pt-4 space-y-2"
                style={{ borderColor: "oklch(0.92 0.01 75)" }}
              >
                <div className="flex justify-between text-sm">
                  <span style={{ color: "oklch(0.50 0.03 60)" }}>Subtotal</span>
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
                <div
                  className="flex justify-between font-bold border-t pt-3"
                  style={{ borderColor: "oklch(0.92 0.01 75)" }}
                >
                  <span style={{ color: "oklch(0.18 0.02 60)" }}>Total</span>
                  <span style={{ color: "oklch(0.25 0.02 60)" }}>
                    {formatPrice(orderTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
