export interface SEOSettings {
  title: string;
  description: string;
  keywords: string;
  ogImageUrl: string;
}

const SEO_KEY = "ajwad_seo_settings";

const DEFAULT_SEO: SEOSettings = {
  title: "AJWAD The Perfume Store — Luxury Arabian Fragrances in Mangalore",
  description:
    "Discover premium Arabian fragrances at AJWAD Perfume Store, Mangalore. Shop authentic oud, musk, floral, and oriental perfumes. Free delivery on orders above ₹1,999.",
  keywords:
    "ajwad perfume, Arabian fragrances, oud perfume Mangalore, luxury perfumes India, buy perfume online",
  ogImageUrl: "",
};

export function getSEOSettings(): SEOSettings {
  try {
    const stored = localStorage.getItem(SEO_KEY);
    if (stored)
      return {
        ...DEFAULT_SEO,
        ...(JSON.parse(stored) as Partial<SEOSettings>),
      };
  } catch {
    // ignore
  }
  return { ...DEFAULT_SEO };
}

export function saveSEOSettings(s: SEOSettings): void {
  localStorage.setItem(SEO_KEY, JSON.stringify(s));
}

function setMeta(name: string, content: string, useProperty = false): void {
  const attr = useProperty ? "property" : "name";
  let el = document.querySelector(
    `meta[${attr}="${name}"]`,
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function applySEOToDocument(s: SEOSettings): void {
  if (s.title) document.title = s.title;
  if (s.description) {
    setMeta("description", s.description);
    setMeta("og:description", s.description, true);
    setMeta("twitter:description", s.description);
  }
  if (s.keywords) setMeta("keywords", s.keywords);
  if (s.title) {
    setMeta("og:title", s.title, true);
    setMeta("twitter:title", s.title);
  }
  if (s.ogImageUrl) {
    setMeta("og:image", s.ogImageUrl, true);
    setMeta("twitter:image", s.ogImageUrl);
  }
  setMeta("og:type", "website", true);
  setMeta("twitter:card", s.ogImageUrl ? "summary_large_image" : "summary");
}
