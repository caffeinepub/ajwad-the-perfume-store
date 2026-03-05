import { Badge } from "@/components/ui/badge";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navLinks = [
  { label: "Home", page: "home" },
  { label: "Shop", page: "shop" },
  { label: "About", page: "about" },
  { label: "Contact", page: "contact" },
];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNav(page: string) {
    onNavigate(page);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            className="flex flex-col items-start leading-none cursor-pointer"
            onClick={() => handleNav("home")}
            data-ocid="header.link"
          >
            <span
              className="font-display font-bold tracking-widest uppercase"
              style={{ fontSize: "1.5rem", color: "oklch(0.62 0.12 75)" }}
            >
              AJWAD
            </span>
            <span
              className="font-sans text-xs tracking-[0.2em] uppercase"
              style={{ color: "oklch(0.55 0.06 75)", marginTop: "-2px" }}
            >
              The Perfume Store
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.page}
                onClick={() => handleNav(link.page)}
                data-ocid={`nav.${link.page}.link`}
                className="text-sm font-medium transition-colors"
                style={{
                  color:
                    currentPage === link.page
                      ? "oklch(0.62 0.12 75)"
                      : "oklch(0.35 0.02 60)",
                  borderBottom:
                    currentPage === link.page
                      ? "2px solid oklch(0.62 0.12 75)"
                      : "2px solid transparent",
                  paddingBottom: "2px",
                }}
              >
                {link.label}
              </button>
            ))}
            {/* Subtle Admin link */}
            <button
              type="button"
              onClick={() => handleNav("admin")}
              data-ocid="nav.admin.link"
              className="text-xs transition-colors hover:opacity-80"
              style={{
                color: "oklch(0.65 0.03 60)",
                fontWeight: 400,
              }}
            >
              Admin
            </button>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative p-2 rounded-full transition-colors hover:bg-amber-50"
              onClick={() => handleNav("cart")}
              data-ocid="header.cart.button"
            >
              <ShoppingCart
                size={22}
                style={{ color: "oklch(0.40 0.04 60)" }}
              />
              {totalItems > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs font-bold rounded-full border-0"
                  style={{
                    backgroundColor: "oklch(0.62 0.12 75)",
                    color: "white",
                  }}
                >
                  {totalItems}
                </Badge>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="header.menu.toggle"
            >
              {mobileOpen ? (
                <X size={22} style={{ color: "oklch(0.35 0.02 60)" }} />
              ) : (
                <Menu size={22} style={{ color: "oklch(0.35 0.02 60)" }} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-stone-200 px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.page}
              onClick={() => handleNav(link.page)}
              data-ocid={`nav.mobile.${link.page}.link`}
              className="text-left text-sm font-medium py-2 border-b border-stone-100 last:border-0"
              style={{
                color:
                  currentPage === link.page
                    ? "oklch(0.62 0.12 75)"
                    : "oklch(0.35 0.02 60)",
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav("cart")}
            data-ocid="nav.mobile.cart.link"
            className="text-left text-sm font-medium py-2 border-b border-stone-100"
            style={{ color: "oklch(0.62 0.12 75)" }}
          >
            Cart ({totalItems})
          </button>
          {/* Subtle Admin link for mobile */}
          <button
            type="button"
            onClick={() => handleNav("admin")}
            data-ocid="nav.mobile.admin.link"
            className="text-left text-xs py-2 mt-1"
            style={{ color: "oklch(0.65 0.03 60)" }}
          >
            Admin
          </button>
        </div>
      )}
    </header>
  );
}
