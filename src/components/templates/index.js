import CorporateTemplate from "./CorporateTemplate";
import ModernTechTemplate from "./ModernTechTemplate";
import MinimalistTemplate from "./MinimalistTemplate";
import CreativeSplitTemplate from "./CreativeSplitTemplate";
import ATSFriendlyTemplate from "./ATSFriendlyTemplate";

export const TEMPLATES = [
  {
    id: "modern-professional",
    name: "Modern Professional",
    description: "Structured top-accent layout with technical & soft skill tags",
    component: ModernTechTemplate,
    badge: "Popular"
  },
  {
    id: "classic-corporate",
    name: "Classic Corporate",
    description: "Traditional single-column layout built for corporate hiring",
    component: CorporateTemplate
  },
  {
    id: "minimal-elegant",
    name: "Minimal Elegant",
    description: "Clean editorial typography with balanced whitespace",
    component: MinimalistTemplate
  },
  {
    id: "creative-professional",
    name: "Creative Professional",
    description: "Two-column sidebar design highlighting skills and identity",
    component: CreativeSplitTemplate
  },
  {
    id: "ats-friendly",
    name: "ATS-Friendly",
    description: "Parser-optimized plain single-column layout for maximum readability",
    component: ATSFriendlyTemplate,
    badge: "ATS Safe"
  }
];

const TEMPLATE_ALIASES = {
  "modern-tech": "modern-professional",
  corporate: "classic-corporate",
  minimalist: "minimal-elegant",
  "creative-split": "creative-professional",
  compact: "ats-friendly",
  "luxe-gradient": "modern-professional",
  "executive-dark": "classic-corporate"
};

export function resolveResumeTemplate(templateId) {
  const mappedId = TEMPLATE_ALIASES[templateId] || templateId;
  return TEMPLATES.find((t) => t.id === mappedId) || TEMPLATES[0];
}

export const COLOR_THEMES = [
  { id: "navy", name: "Executive Navy", hex: "#1e3a8a" },
  { id: "royal", name: "Modern Blue", hex: "#2563eb" },
  { id: "emerald", name: "Forest Emerald", hex: "#065f46" },
  { id: "indigo", name: "Tech Indigo", hex: "#4338ca" },
  { id: "slate", name: "Corporate Slate", hex: "#1e293b" },
  { id: "crimson", name: "Burgundy Red", hex: "#991b1b" }
];

export const FONT_OPTIONS = [
  { id: "inter", name: "Inter (Modern Sans)", value: "'Inter', sans-serif" },
  { id: "roboto", name: "Roboto (Clean Sans)", value: "'Roboto', sans-serif" },
  { id: "merriweather", name: "Merriweather (Executive Serif)", value: "'Merriweather', serif" },
  { id: "georgia", name: "Georgia (Traditional Serif)", value: "Georgia, serif" }
];
