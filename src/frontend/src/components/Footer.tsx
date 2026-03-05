import { Globe, Instagram, MapPin, Phone } from "lucide-react";
import { SiFacebook } from "react-icons/si";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="mt-16"
      style={{
        backgroundColor: "oklch(0.15 0.01 60)",
        color: "oklch(0.85 0.02 75)",
      }}
    >
      {/* Gold top border */}
      <div
        style={{
          height: "3px",
          background:
            "linear-gradient(to right, transparent, oklch(0.78 0.115 80), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3
              className="font-display font-bold text-2xl tracking-widest uppercase mb-2"
              style={{ color: "oklch(0.78 0.115 80)" }}
            >
              AJWAD
            </h3>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "oklch(0.58 0.06 75)" }}
            >
              The Perfume Store
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "oklch(0.70 0.02 75)" }}
            >
              Crafting luxurious fragrances rooted in the rich tradition of
              Arabian perfumery. Every bottle tells a story of artisan craft.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-5"
              style={{ color: "oklch(0.78 0.115 80)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", page: "home" },
                { label: "Shop", page: "shop" },
                { label: "About Us", page: "about" },
                { label: "Contact", page: "contact" },
                { label: "Admin Dashboard", page: "admin" },
              ].map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    data-ocid={`footer.${link.page}.link`}
                    className="text-sm transition-colors hover:text-amber-400"
                    style={{ color: "oklch(0.70 0.02 75)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-5"
              style={{ color: "oklch(0.78 0.115 80)" }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li
                className="flex gap-3 text-sm"
                style={{ color: "oklch(0.70 0.02 75)" }}
              >
                <MapPin
                  size={16}
                  className="shrink-0 mt-0.5"
                  style={{ color: "oklch(0.78 0.115 80)" }}
                />
                <span>
                  Noor Masjid Building, Railway Station Road, Mangalore
                </span>
              </li>
              <li
                className="flex gap-3 text-sm"
                style={{ color: "oklch(0.70 0.02 75)" }}
              >
                <Phone
                  size={16}
                  className="shrink-0"
                  style={{ color: "oklch(0.78 0.115 80)" }}
                />
                <a
                  href="tel:+919353622263"
                  className="hover:text-amber-400 transition-colors"
                >
                  +91 93536 22263
                </a>
              </li>
              <li
                className="flex gap-3 text-sm"
                style={{ color: "oklch(0.70 0.02 75)" }}
              >
                <Globe
                  size={16}
                  className="shrink-0"
                  style={{ color: "oklch(0.78 0.115 80)" }}
                />
                <a
                  href="https://ajwad.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition-colors"
                >
                  ajwad.in
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-4 mt-5">
              <a
                href="https://instagram.com/ajwadperfumeesofficial"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram.link"
                className="transition-colors hover:text-amber-400"
                style={{ color: "oklch(0.65 0.04 75)" }}
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/ajwad_mangalore"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.facebook.link"
                className="transition-colors hover:text-amber-400"
                style={{ color: "oklch(0.65 0.04 75)" }}
              >
                <SiFacebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
          style={{
            borderTop: "1px solid oklch(0.28 0.02 75 / 0.4)",
            color: "oklch(0.50 0.02 70)",
          }}
        >
          <p>© {currentYear} AJWAD The Perfume Store. All rights reserved.</p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-400 transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
