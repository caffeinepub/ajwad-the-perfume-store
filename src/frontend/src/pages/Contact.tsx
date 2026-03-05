import { Clock, Globe, Instagram, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { SiFacebook } from "react-icons/si";

export default function Contact() {
  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
    >
      {/* Page Header */}
      <div
        className="py-14"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.01 60) 0%, oklch(0.20 0.03 75) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-2"
            style={{ color: "oklch(0.78 0.115 80)" }}
          >
            Get in Touch
          </p>
          <h1
            className="font-display font-bold text-4xl md:text-5xl"
            style={{ color: "oklch(0.88 0.08 82)" }}
          >
            Contact Us
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 shadow-sm"
            style={{ border: "1px solid oklch(0.90 0.02 75)" }}
            data-ocid="contact.panel"
          >
            <h2
              className="font-display font-bold text-2xl mb-6"
              style={{ color: "oklch(0.18 0.02 60)" }}
            >
              Store Information
            </h2>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div
                  className="p-2.5 rounded-xl flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.94 0.04 75)" }}
                >
                  <MapPin size={18} style={{ color: "oklch(0.62 0.12 75)" }} />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold mb-0.5"
                    style={{ color: "oklch(0.20 0.02 60)" }}
                  >
                    Address
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.50 0.03 60)" }}
                  >
                    Noor Masjid Building,
                    <br />
                    Railway Station Road,
                    <br />
                    Mangalore, Karnataka
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="p-2.5 rounded-xl flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.94 0.04 75)" }}
                >
                  <Phone size={18} style={{ color: "oklch(0.62 0.12 75)" }} />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold mb-0.5"
                    style={{ color: "oklch(0.20 0.02 60)" }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+919353622263"
                    data-ocid="contact.phone.link"
                    className="text-sm font-medium transition-colors hover:text-amber-600"
                    style={{ color: "oklch(0.50 0.03 60)" }}
                  >
                    +91 93536 22263
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="p-2.5 rounded-xl flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.94 0.04 75)" }}
                >
                  <Globe size={18} style={{ color: "oklch(0.62 0.12 75)" }} />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold mb-0.5"
                    style={{ color: "oklch(0.20 0.02 60)" }}
                  >
                    Website
                  </p>
                  <a
                    href="https://ajwad.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="contact.website.link"
                    className="text-sm font-medium transition-colors hover:text-amber-600"
                    style={{ color: "oklch(0.50 0.03 60)" }}
                  >
                    ajwad.in
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="p-2.5 rounded-xl flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.94 0.04 75)" }}
                >
                  <Clock size={18} style={{ color: "oklch(0.62 0.12 75)" }} />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold mb-0.5"
                    style={{ color: "oklch(0.20 0.02 60)" }}
                  >
                    Store Hours
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "oklch(0.50 0.03 60)" }}
                  >
                    Mon – Sat: 10 AM – 9 PM
                    <br />
                    Sunday: 11 AM – 8 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div
              className="mt-8 pt-6 border-t"
              style={{ borderColor: "oklch(0.92 0.01 75)" }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "oklch(0.55 0.03 60)" }}
              >
                Social Media
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://instagram.com/ajwadperfumeesofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.instagram.link"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:scale-[1.01]"
                  style={{ backgroundColor: "oklch(0.96 0.02 75)" }}
                >
                  <Instagram
                    size={18}
                    style={{ color: "oklch(0.62 0.12 75)" }}
                  />
                  <div>
                    <p
                      className="text-xs font-semibold"
                      style={{ color: "oklch(0.25 0.02 60)" }}
                    >
                      Instagram
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.55 0.03 60)" }}
                    >
                      @ajwadperfumeesofficial
                    </p>
                  </div>
                </a>
                <a
                  href="https://facebook.com/ajwad_mangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.facebook.link"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:scale-[1.01]"
                  style={{ backgroundColor: "oklch(0.96 0.02 75)" }}
                >
                  <SiFacebook
                    size={18}
                    style={{ color: "oklch(0.62 0.12 75)" }}
                  />
                  <div>
                    <p
                      className="text-xs font-semibold"
                      style={{ color: "oklch(0.25 0.02 60)" }}
                    >
                      Facebook
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.55 0.03 60)" }}
                    >
                      ajwad_mangalore
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map placeholder + message */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Map placeholder */}
            <div
              className="flex-1 rounded-3xl overflow-hidden flex flex-col items-center justify-center text-center p-8 min-h-52"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.14 0.02 60) 0%, oklch(0.20 0.03 75) 100%)",
                border: "1px solid oklch(0.28 0.02 75 / 0.5)",
              }}
            >
              <MapPin
                size={40}
                style={{ color: "oklch(0.78 0.115 80)" }}
                className="mb-4"
              />
              <p
                className="font-display font-bold text-xl mb-2"
                style={{ color: "oklch(0.88 0.08 82)" }}
              >
                Noor Masjid Building
              </p>
              <p className="text-sm" style={{ color: "oklch(0.65 0.04 75)" }}>
                Railway Station Road, Mangalore
              </p>
              <a
                href="https://maps.google.com/?q=Noor+Masjid+Building+Railway+Station+Road+Mangalore"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.directions.button"
                className="mt-5 px-5 py-2.5 rounded-full text-xs font-semibold transition-all hover:scale-105"
                style={{
                  backgroundColor: "oklch(0.78 0.115 80)",
                  color: "oklch(0.12 0.01 60)",
                }}
              >
                Get Directions
              </a>
            </div>

            {/* Quick contact card */}
            <div
              className="bg-white rounded-3xl p-6 shadow-sm"
              style={{ border: "1px solid oklch(0.90 0.02 75)" }}
            >
              <h3
                className="font-semibold text-base mb-3"
                style={{ color: "oklch(0.18 0.02 60)" }}
              >
                Have a question?
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "oklch(0.50 0.03 60)" }}
              >
                Call or WhatsApp us directly. We typically respond within
                minutes during store hours.
              </p>
              <a
                href="https://wa.me/919353622263"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp.button"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all hover:scale-[1.01]"
                style={{
                  backgroundColor: "oklch(0.68 0.18 145)",
                  color: "white",
                }}
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
