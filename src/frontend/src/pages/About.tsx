import { ArrowRight, Globe, Instagram, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { SiFacebook } from "react-icons/si";
import { PRODUCTS } from "../data/products";

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section
        className="py-20"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.01 60) 0%, oklch(0.18 0.03 75) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1"
            >
              <p
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
                style={{ color: "oklch(0.78 0.115 80)" }}
              >
                Our Story
              </p>
              <h1
                className="font-display font-bold leading-tight mb-5"
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                  color: "oklch(0.88 0.08 82)",
                }}
              >
                Crafting Scents
                <br />
                <span style={{ color: "oklch(0.78 0.115 80)" }}>
                  Since the Beginning
                </span>
              </h1>
              <p
                className="text-base leading-relaxed max-w-xl"
                style={{ color: "oklch(0.70 0.04 75)" }}
              >
                AJWAD was founded in the heart of Mangalore with a singular
                passion — to bring the finest Arabian fragrances to every home.
                Every bottle we create is a journey through ancient trade
                routes, carrying the soul of oud forests and saffron fields.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="grid grid-cols-2 gap-3 max-w-sm w-full"
            >
              {PRODUCTS.slice(6, 10).map((p, i) => (
                <div
                  key={p.id}
                  className="rounded-2xl overflow-hidden aspect-square"
                  style={{
                    transform:
                      i % 2 === 1 ? "translateY(16px)" : "translateY(0)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                    border: "1px solid oklch(0.78 0.115 80 / 0.2)",
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission + Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="font-display font-bold text-3xl md:text-4xl"
              style={{ color: "oklch(0.18 0.02 60)" }}
            >
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🌿",
                title: "Pure Ingredients",
                desc: "We source only the finest oud from Cambodia, saffron from Kashmir, and rose from Bulgaria. No compromises, ever.",
              },
              {
                icon: "✋",
                title: "Handcrafted",
                desc: "Each fragrance is carefully blended by master perfumers who have dedicated their lives to the art of scent.",
              },
              {
                icon: "🌍",
                title: "Authentic Heritage",
                desc: "Rooted in the rich 3,000-year tradition of Arabian perfumery, our scents carry the soul of ancient culture.",
              },
            ].map((val) => (
              <div
                key={val.title}
                className="p-6 rounded-2xl border"
                style={{ borderColor: "oklch(0.90 0.02 75)" }}
              >
                <span className="text-4xl mb-4 block">{val.icon}</span>
                <h3
                  className="font-display font-bold text-xl mb-3"
                  style={{ color: "oklch(0.18 0.02 60)" }}
                >
                  {val.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "oklch(0.45 0.03 60)" }}
                >
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { val: "20+", label: "Unique Fragrances" },
              { val: "5,000+", label: "Happy Customers" },
              { val: "100%", label: "Authentic Quality" },
              { val: "5★", label: "Customer Rating" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 shadow-sm"
                style={{ border: "1px solid oklch(0.92 0.01 75)" }}
              >
                <p
                  className="font-display font-bold text-3xl md:text-4xl mb-1"
                  style={{ color: "oklch(0.62 0.12 75)" }}
                >
                  {stat.val}
                </p>
                <p className="text-xs" style={{ color: "oklch(0.50 0.03 60)" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h2
                className="font-display font-bold text-3xl mb-6"
                style={{ color: "oklch(0.18 0.02 60)" }}
              >
                Visit Our Store
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="shrink-0 mt-0.5"
                    style={{ color: "oklch(0.62 0.12 75)" }}
                  />
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "oklch(0.25 0.02 60)" }}
                    >
                      Address
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "oklch(0.50 0.03 60)" }}
                    >
                      Noor Masjid Building,
                      <br />
                      Railway Station Road, Mangalore
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} style={{ color: "oklch(0.62 0.12 75)" }} />
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "oklch(0.25 0.02 60)" }}
                    >
                      Phone
                    </p>
                    <a
                      href="tel:+919353622263"
                      className="text-sm"
                      style={{ color: "oklch(0.50 0.03 60)" }}
                    >
                      +91 93536 22263
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Globe size={18} style={{ color: "oklch(0.62 0.12 75)" }} />
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "oklch(0.25 0.02 60)" }}
                    >
                      Website
                    </p>
                    <a
                      href="https://ajwad.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm"
                      style={{ color: "oklch(0.50 0.03 60)" }}
                    >
                      ajwad.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="mt-6">
                <p
                  className="text-sm font-semibold mb-3"
                  style={{ color: "oklch(0.25 0.02 60)" }}
                >
                  Follow Us
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/ajwadperfumeesofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105"
                    style={{
                      backgroundColor: "oklch(0.96 0.02 75)",
                      color: "oklch(0.35 0.02 60)",
                    }}
                  >
                    <Instagram
                      size={15}
                      style={{ color: "oklch(0.62 0.12 75)" }}
                    />
                    @ajwadperfumeesofficial
                  </a>
                </div>
                <div className="flex gap-4 mt-2">
                  <a
                    href="https://facebook.com/ajwad_mangalore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105"
                    style={{
                      backgroundColor: "oklch(0.96 0.02 75)",
                      color: "oklch(0.35 0.02 60)",
                    }}
                  >
                    <SiFacebook
                      size={15}
                      style={{ color: "oklch(0.62 0.12 75)" }}
                    />
                    ajwad_mangalore
                  </a>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div
              className="flex-1 rounded-3xl p-8"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.14 0.02 60) 0%, oklch(0.20 0.03 75) 100%)",
              }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: "oklch(0.78 0.115 80)" }}
              >
                Shop Online
              </p>
              <h3
                className="font-display font-bold text-2xl mb-4 leading-snug"
                style={{ color: "oklch(0.88 0.08 82)" }}
              >
                Explore Our Full Collection
              </h3>
              <p
                className="text-sm mb-6"
                style={{ color: "oklch(0.65 0.04 75)" }}
              >
                Browse 20+ luxury fragrances and find your signature scent. Free
                delivery on orders above ₹1,999.
              </p>
              <button
                type="button"
                onClick={() => onNavigate("shop")}
                data-ocid="about.shop_now.button"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
                style={{
                  backgroundColor: "oklch(0.78 0.115 80)",
                  color: "oklch(0.12 0.01 60)",
                }}
              >
                Shop Now <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
