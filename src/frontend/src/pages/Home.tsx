import {
  ArrowRight,
  Award,
  Instagram,
  Shield,
  Sparkles,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import ProductCard from "../components/ProductCard";
import { PRODUCTS, formatPrice } from "../data/products";

interface HomeProps {
  onNavigate: (page: string, params?: { productId?: number }) => void;
}

const FEATURED = PRODUCTS.slice(0, 8);
const CATEGORIES = [
  { name: "Oud", emoji: "🌿", desc: "Ancient & Precious" },
  { name: "Musk", emoji: "🌙", desc: "Soft & Sensual" },
  { name: "Floral", emoji: "🌸", desc: "Blooming Beauty" },
  { name: "Oriental", emoji: "✨", desc: "Exotic Spices" },
  { name: "Woody", emoji: "🪵", desc: "Earthy & Warm" },
  { name: "Fresh", emoji: "💧", desc: "Clean & Crisp" },
];

function getHeroImage(index: number): string {
  const stored = localStorage.getItem(`ajwad_hero_img_${index}`);
  if (stored && stored.length > 0) return stored;
  return PRODUCTS[index - 1]?.image ?? "";
}

function getAboutImage(index: number): string {
  const stored = localStorage.getItem(`ajwad_about_img_${index}`);
  if (stored && stored.length > 0) return stored;
  return PRODUCTS[9 + index]?.image ?? "";
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <main>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.01 60) 0%, oklch(0.18 0.03 75) 50%, oklch(0.14 0.02 60) 100%)",
          minHeight: "85vh",
        }}
      >
        {/* Decorative mesh */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 40% at 70% 50%, oklch(0.78 0.115 80 / 0.12) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 40% 60% at 20% 70%, oklch(0.62 0.12 75 / 0.08) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 pt-16 pb-20 lg:pt-24 lg:pb-28">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs font-semibold tracking-[0.4em] uppercase mb-6"
              style={{ color: "oklch(0.78 0.115 80)" }}
            >
              Est. in the Art of Scent · Mangalore
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-bold leading-none mb-4"
              style={{
                fontSize: "clamp(3rem, 8vw, 6rem)",
                color: "oklch(0.88 0.08 82)",
                textShadow: "0 0 60px oklch(0.78 0.115 80 / 0.3)",
              }}
            >
              The Art
              <br />
              <span style={{ color: "oklch(0.78 0.115 80)" }}>of Scent</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg leading-relaxed mb-8 max-w-xl"
              style={{ color: "oklch(0.72 0.04 75)" }}
            >
              Luxury Arabian fragrances crafted with rare oud, precious saffron,
              and timeless resins. Discover your signature scent.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <button
                type="button"
                onClick={() => onNavigate("shop")}
                data-ocid="hero.shop_now.button"
                className="flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "oklch(0.78 0.115 80)",
                  color: "oklch(0.12 0.01 60)",
                  boxShadow: "0 4px 24px oklch(0.78 0.115 80 / 0.4)",
                }}
              >
                Shop Now <ArrowRight size={18} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                data-ocid="hero.about.button"
                className="flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold border transition-all hover:scale-105"
                style={{
                  borderColor: "oklch(0.78 0.115 80 / 0.5)",
                  color: "oklch(0.88 0.08 82)",
                }}
              >
                Our Story
              </button>
            </motion.div>
          </div>

          {/* Hero Image Grid — with localStorage overrides */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 grid grid-cols-2 gap-3 max-w-md w-full"
          >
            {[1, 2, 3, 4].map((n, i) => (
              <button
                type="button"
                key={n}
                className="rounded-2xl overflow-hidden aspect-square cursor-pointer p-0 border-0 bg-transparent"
                style={{
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                  border: "1px solid oklch(0.78 0.115 80 / 0.2)",
                  transform: i % 2 === 1 ? "translateY(16px)" : "translateY(0)",
                }}
                onClick={() =>
                  onNavigate("product", { productId: PRODUCTS[i]?.id })
                }
              >
                <img
                  src={getHeroImage(n)}
                  alt={PRODUCTS[i]?.name ?? `Product ${n}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section
        className="py-8 border-b"
        style={{
          backgroundColor: "oklch(0.98 0.005 75)",
          borderColor: "oklch(0.92 0.01 75)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                icon: <Truck size={20} />,
                title: "Free Delivery",
                sub: "On orders above ₹1,999",
              },
              {
                icon: <Shield size={20} />,
                title: "Authentic Guarantee",
                sub: "100% genuine fragrances",
              },
              {
                icon: <Award size={20} />,
                title: "Premium Quality",
                sub: "Handpicked ingredients",
              },
              {
                icon: <Sparkles size={20} />,
                title: "Gift Packaging",
                sub: "Complimentary wrapping",
              },
            ].map((badge) => (
              <div key={badge.title} className="flex items-center gap-3 p-4">
                <span style={{ color: "oklch(0.62 0.12 75)" }}>
                  {badge.icon}
                </span>
                <div>
                  <p
                    className="text-xs font-bold"
                    style={{ color: "oklch(0.25 0.02 60)" }}
                  >
                    {badge.title}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.55 0.03 60)" }}
                  >
                    {badge.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-2"
              style={{ color: "oklch(0.62 0.12 75)" }}
            >
              Explore
            </p>
            <h2
              className="font-display font-bold text-3xl md:text-4xl"
              style={{ color: "oklch(0.20 0.02 60)" }}
            >
              Shop by Category
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat.name}
                onClick={() => onNavigate("shop")}
                data-ocid={`categories.${cat.name.toLowerCase()}.button`}
                className="group flex flex-col items-center gap-2 p-5 rounded-2xl border transition-all hover:scale-105 hover:shadow-md"
                style={{
                  borderColor: "oklch(0.90 0.02 75)",
                  backgroundColor: "oklch(0.99 0.004 75)",
                }}
              >
                <span className="text-3xl">{cat.emoji}</span>
                <span
                  className="font-semibold text-sm"
                  style={{ color: "oklch(0.25 0.02 60)" }}
                >
                  {cat.name}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "oklch(0.55 0.03 60)" }}
                >
                  {cat.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-2"
                style={{ color: "oklch(0.62 0.12 75)" }}
              >
                Bestsellers
              </p>
              <h2
                className="font-display font-bold text-3xl md:text-4xl"
                style={{ color: "oklch(0.20 0.02 60)" }}
              >
                Featured Collection
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("shop")}
              data-ocid="featured.view_all.button"
              className="hidden sm:flex items-center gap-2 text-sm font-semibold transition-colors"
              style={{ color: "oklch(0.62 0.12 75)" }}
            >
              View All <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {FEATURED.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
                index={i}
              />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <button
              type="button"
              onClick={() => onNavigate("shop")}
              data-ocid="featured.view_all_mobile.button"
              className="px-6 py-2.5 rounded-full text-sm font-semibold border transition-all"
              style={{
                borderColor: "oklch(0.62 0.12 75)",
                color: "oklch(0.62 0.12 75)",
              }}
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section
        className="py-20"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.14 0.02 60) 0%, oklch(0.20 0.03 75) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Images — with localStorage overrides */}
            <div className="flex gap-4 flex-shrink-0">
              {[1, 2].map((n, i) => (
                <div
                  key={n}
                  className="rounded-2xl overflow-hidden w-36 h-44"
                  style={{
                    transform: i === 1 ? "translateY(20px)" : "translateY(0)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
                    border: "1px solid oklch(0.78 0.115 80 / 0.25)",
                  }}
                >
                  <img
                    src={getAboutImage(n)}
                    alt={`About ${n}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Text */}
            <div>
              <p
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
                style={{ color: "oklch(0.78 0.115 80)" }}
              >
                Our Story
              </p>
              <h2
                className="font-display font-bold text-3xl md:text-4xl leading-tight mb-4"
                style={{ color: "oklch(0.88 0.08 82)" }}
              >
                Born from the
                <br />
                Heritage of Arabia
              </h2>
              <p
                className="text-base leading-relaxed mb-6 max-w-lg"
                style={{ color: "oklch(0.70 0.04 75)" }}
              >
                AJWAD was born in Mangalore with a passion for authentic Arabian
                fragrances. We source the finest oud from Cambodia, saffron from
                Kashmir, and blend them into scents that transcend time.
              </p>
              <div className="flex items-center gap-6 mb-8">
                {[
                  { val: "20+", label: "Fragrances" },
                  { val: "5K+", label: "Happy Customers" },
                  { val: "100%", label: "Authentic" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p
                      className="font-display font-bold text-2xl"
                      style={{ color: "oklch(0.78 0.115 80)" }}
                    >
                      {stat.val}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.60 0.04 75)" }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                data-ocid="about_teaser.read_more.button"
                className="flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: "oklch(0.78 0.115 80)" }}
              >
                Read Our Story <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section
        className="py-16"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.10 0.01 60) 0%, oklch(0.15 0.02 70) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.20 30) 0%, oklch(0.60 0.22 320) 50%, oklch(0.55 0.20 260) 100%)",
                }}
              >
                <Instagram size={20} style={{ color: "white" }} />
              </div>
              <h2
                className="font-display font-bold text-3xl md:text-4xl"
                style={{ color: "oklch(0.88 0.08 82)" }}
              >
                Follow Us on Instagram
              </h2>
            </div>
            <a
              href="https://www.instagram.com/ajwadperfumeesofficial/"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="instagram.profile.link"
              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{ color: "oklch(0.78 0.115 80)" }}
            >
              @ajwadperfumeesofficial
            </a>
          </div>

          {/* 20-image grid */}
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 md:gap-3 mb-8">
            {PRODUCTS.map((product, i) => (
              <motion.a
                key={product.id}
                href="https://www.instagram.com/ajwadperfumeesofficial/"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={`instagram.item.${i + 1}`}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 5) * 0.06 }}
                className="block relative rounded-xl overflow-hidden group cursor-pointer"
                style={{ aspectRatio: "4/5" }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
                >
                  <Instagram size={22} style={{ color: "white" }} />
                  <span className="text-white text-xs font-semibold px-2 text-center leading-tight">
                    {product.name}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Footer CTA */}
          <div className="text-center">
            <p
              className="text-sm mb-4"
              style={{ color: "oklch(0.62 0.04 75)" }}
            >
              Follow{" "}
              <span style={{ color: "oklch(0.78 0.115 80)" }}>
                @ajwadperfumeesofficial
              </span>{" "}
              for daily fragrance inspiration
            </p>
            <a
              href="https://www.instagram.com/ajwadperfumeesofficial/"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="instagram.follow.button"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.20 30) 0%, oklch(0.60 0.22 320) 50%, oklch(0.55 0.20 260) 100%)",
                color: "white",
                boxShadow: "0 4px 20px rgba(200,50,150,0.3)",
              }}
            >
              <Instagram size={16} />
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Price range banner */}
      <section
        className="py-12"
        style={{
          backgroundColor: "oklch(0.78 0.115 80)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p
            className="font-display font-bold text-2xl md:text-3xl mb-2"
            style={{ color: "oklch(0.12 0.01 60)" }}
          >
            Starting from {formatPrice(1299)}
          </p>
          <p className="text-sm mb-5" style={{ color: "oklch(0.20 0.02 60)" }}>
            Luxury fragrances for every budget · Free delivery on orders ₹1,999+
          </p>
          <button
            type="button"
            onClick={() => onNavigate("shop")}
            data-ocid="banner.shop_now.button"
            className="px-8 py-3 rounded-full font-bold text-sm transition-all hover:scale-105"
            style={{
              backgroundColor: "oklch(0.12 0.01 60)",
              color: "oklch(0.88 0.08 82)",
            }}
          >
            Explore Collection
          </button>
        </div>
      </section>
    </main>
  );
}
