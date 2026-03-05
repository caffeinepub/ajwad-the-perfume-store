import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { CartProvider } from "./context/CartContext";
import About from "./pages/About";
import Admin from "./pages/Admin";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import OrderConfirmation from "./pages/OrderConfirmation";
import ProductDetail from "./pages/ProductDetail";
import Shop from "./pages/Shop";
import { applySEOToDocument, getSEOSettings } from "./utils/seoManager";

type Page =
  | "home"
  | "shop"
  | "product"
  | "cart"
  | "checkout"
  | "order-confirmation"
  | "about"
  | "contact"
  | "admin";

interface NavState {
  page: Page;
  productId?: number;
}

// WhatsApp floating button
function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2"
      style={{ pointerEvents: "auto" }}
    >
      {/* Tooltip */}
      {hovered && (
        <div
          className="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shadow-lg"
          style={{
            backgroundColor: "oklch(0.18 0.02 60)",
            color: "white",
            pointerEvents: "none",
          }}
          data-ocid="whatsapp.tooltip"
        >
          Chat on WhatsApp
        </div>
      )}
      <a
        href="https://wa.me/919353622263?text=Hi%20AJWAD%2C%20I%20am%20interested%20in%20your%20fragrances"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.float.button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all hover:scale-110 active:scale-95"
        style={{
          backgroundColor: "#25D366",
          boxShadow: "0 4px 20px rgba(37, 211, 102, 0.45)",
        }}
        aria-label="Chat on WhatsApp"
      >
        {/* WhatsApp SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="white"
          role="img"
          aria-label="WhatsApp"
        >
          <title>WhatsApp</title>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}

function AppContent() {
  const [navState, setNavState] = useState<NavState>({ page: "home" });

  // Apply SEO on mount
  useEffect(() => {
    applySEOToDocument(getSEOSettings());
  }, []);

  function navigate(page: string, params?: { productId?: number }) {
    setNavState({ page: page as Page, productId: params?.productId });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const showHeaderFooter = navState.page !== "admin";
  const showWhatsApp = navState.page !== "admin";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "oklch(0.98 0.005 75)" }}
    >
      {showHeaderFooter && (
        <Header currentPage={navState.page} onNavigate={navigate} />
      )}

      <div className="flex-1">
        {navState.page === "home" && <Home onNavigate={navigate} />}
        {navState.page === "shop" && <Shop onNavigate={navigate} />}
        {navState.page === "product" && navState.productId !== undefined && (
          <ProductDetail productId={navState.productId} onNavigate={navigate} />
        )}
        {navState.page === "cart" && <Cart onNavigate={navigate} />}
        {navState.page === "checkout" && <Checkout onNavigate={navigate} />}
        {navState.page === "order-confirmation" && (
          <OrderConfirmation onNavigate={navigate} />
        )}
        {navState.page === "about" && <About onNavigate={navigate} />}
        {navState.page === "contact" && <Contact />}
        {navState.page === "admin" && <Admin />}
      </div>

      {showHeaderFooter && <Footer onNavigate={navigate} />}
      {showWhatsApp && <WhatsAppButton />}
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
