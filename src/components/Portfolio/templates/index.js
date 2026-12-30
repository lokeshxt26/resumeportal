import ModernDevPortfolio from "./ModernDevPortfolio";
import DarkFuturisticPortfolio from "./DarkFuturisticPortfolio";
import MinimalPortfolio from "./MinimalPortfolio";
import CreativeDesignerPortfolio from "./CreativeDesignerPortfolio";
import CorporatePortfolio from "./CorporatePortfolio";

export const PORTFOLIO_TEMPLATES = [
  {
    id: "modern-dev",
    name: "Modern Developer Portfolio",
    description: "Clean light hero with proficiency bars & interactive project grid",
    defaultAccent: "#2563eb",
    component: ModernDevPortfolio
  },
  {
    id: "dark-futuristic",
    name: "Dark Futuristic Portfolio",
    description: "High-contrast dark interface with monospace developer accents",
    defaultAccent: "#38bdf8",
    component: DarkFuturisticPortfolio
  },
  {
    id: "minimal-professional",
    name: "Minimal Professional Portfolio",
    description: "Editorial serif + sans aesthetic focused on clean readability",
    defaultAccent: "#111827",
    component: MinimalPortfolio
  },
  {
    id: "creative-designer",
    name: "Creative Designer Portfolio",
    description: "Bold color header & showcase grid tailored for visual builders",
    defaultAccent: "#db2777",
    component: CreativeDesignerPortfolio
  },
  {
    id: "corporate-portfolio",
    name: "Corporate Portfolio",
    description: "Executive dark-header profile with structured career sections",
    defaultAccent: "#1e3a8a",
    component: CorporatePortfolio
  }
];

export const PORTFOLIO_ACCENTS = [
  { name: "Blue", hex: "#2563eb" },
  { name: "Cyan", hex: "#0284c7" },
  { name: "Indigo", hex: "#4f46e5" },
  { name: "Rose", hex: "#db2777" },
  { name: "Emerald", hex: "#059669" },
  { name: "Slate", hex: "#1e293b" }
];

export function resolvePortfolioTemplate(id) {
  return PORTFOLIO_TEMPLATES.find((t) => t.id === id) || PORTFOLIO_TEMPLATES[0];
}
