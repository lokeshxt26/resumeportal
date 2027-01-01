import DarkBlueProfessionalTemplate from "./DarkBlueProfessionalTemplate";
import GreenGoldModernTemplate from "./GreenGoldModernTemplate";
import BlackYellowCreativeTemplate from "./BlackYellowCreativeTemplate";
import BrownMinimalProfessionalTemplate from "./BrownMinimalProfessionalTemplate";
import BlueCorporateTemplate from "./BlueCorporateTemplate";
import BlackMinimalExecutiveTemplate from "./BlackMinimalExecutiveTemplate";
import ModernTimelineTemplate from "./ModernTimelineTemplate";
import ElegantProfessionalTemplate from "./ElegantProfessionalTemplate";
import CreativeDesignerTemplate from "./CreativeDesignerTemplate";
import ATSFriendlyTemplate from "./ATSFriendlyTemplate";
import StudentFresherTemplate from "./StudentFresherTemplate";
import PremiumExecutiveTemplate from "./PremiumExecutiveTemplate";

export const TEMPLATES = [
  {
    id: "dark-blue-professional",
    name: "Dark Blue Professional",
    category: "Sidebar",
    description: "Dark blue header band, light-gray sidebar, circular photo, and icon-anchored timeline.",
    defaultPrimary: "#273447",
    defaultSecondary: "#4a6fa5",
    colorLabel: "Dark Blue & Slate",
    previewType: "header-sidebar-circle",
    component: DarkBlueProfessionalTemplate,
    badge: "Classic"
  },
  {
    id: "green-gold-modern",
    name: "Green and Gold Modern",
    category: "Sidebar",
    description: "Forest green sidebar with golden highlights, pill headings, and skill bars.",
    defaultPrimary: "#0a4f44",
    defaultSecondary: "#e0a53a",
    colorLabel: "Forest Green & Gold",
    previewType: "green-gold-pills",
    component: GreenGoldModernTemplate,
    badge: "Popular"
  },
  {
    id: "black-yellow-creative",
    name: "Black and Yellow Creative",
    category: "Sidebar",
    description: "Charcoal sidebar with sharp geometric yellow accents and vertical timeline.",
    defaultPrimary: "#242424",
    defaultSecondary: "#f5b800",
    colorLabel: "Charcoal & Amber",
    previewType: "black-yellow-diag",
    component: BlackYellowCreativeTemplate
  },
  {
    id: "brown-minimal-professional",
    name: "Brown Minimal Professional",
    category: "Sidebar",
    description: "Warm espresso sidebar paired with crisp white column and dumbbell timeline.",
    defaultPrimary: "#3b261d",
    defaultSecondary: "#8c6d5c",
    colorLabel: "Espresso & Stone",
    previewType: "brown-dumbbell",
    component: BrownMinimalProfessionalTemplate
  },
  {
    id: "blue-corporate",
    name: "Blue Corporate",
    category: "Sidebar",
    description: "Deep navy sidebar with slanted blue ribbon headers and corporate timeline.",
    defaultPrimary: "#0f2342",
    defaultSecondary: "#1d74d6",
    colorLabel: "Navy & Royal Blue",
    previewType: "blue-ribbons",
    component: BlueCorporateTemplate
  },
  {
    id: "black-minimal-executive",
    name: "Black Minimal Executive",
    category: "Two-Column",
    description: "Monochrome two-column layout with intersecting top header and slider skill bars.",
    defaultPrimary: "#161616",
    defaultSecondary: "#525252",
    colorLabel: "Black & White",
    previewType: "mono-intersect",
    component: BlackMinimalExecutiveTemplate
  },
  {
    id: "modern-timeline",
    name: "Modern Timeline",
    category: "Timeline",
    description: "Chronological milestone spine organizing experience, education, and projects.",
    defaultPrimary: "#1e40af",
    defaultSecondary: "#3b82f6",
    colorLabel: "Cobalt & Blue",
    previewType: "timeline-spine",
    component: ModernTimelineTemplate
  },
  {
    id: "elegant-professional",
    name: "Elegant Professional",
    category: "Single-Column",
    description: "Centered editorial serif header with balanced hairline dividers and white space.",
    defaultPrimary: "#1e293b",
    defaultSecondary: "#8c6d46",
    colorLabel: "Slate & Bronze",
    previewType: "editorial-centered",
    component: ElegantProfessionalTemplate
  },
  {
    id: "creative-designer",
    name: "Creative Designer",
    category: "Two-Column",
    description: "Asymmetric duotone header with numbered sections and project showcase blocks.",
    defaultPrimary: "#1e3a5f",
    defaultSecondary: "#e05a47",
    colorLabel: "Midnight & Coral",
    previewType: "duotone-right",
    component: CreativeDesignerTemplate
  },
  {
    id: "ats-friendly",
    name: "ATS Friendly",
    category: "Single-Column",
    description: "Parser-safe plain single-column resume with full clickable hyperlinks.",
    defaultPrimary: "#111827",
    defaultSecondary: "#1d4ed8",
    colorLabel: "Ink & Link Blue",
    previewType: "ats-clean",
    component: ATSFriendlyTemplate,
    badge: "ATS Safe"
  },
  {
    id: "student-fresher",
    name: "Student / Fresher",
    category: "Single-Column",
    description: "Highlights education, technical skills, projects, and certifications for graduates.",
    defaultPrimary: "#0f4c5c",
    defaultSecondary: "#2a9d8f",
    colorLabel: "Deep Teal & Sage",
    previewType: "fresher-bands",
    component: StudentFresherTemplate
  },
  {
    id: "premium-executive",
    name: "Premium Executive",
    category: "Executive",
    description: "Leadership layout with serif display title, summary callout, and competencies grid.",
    defaultPrimary: "#1c2b3a",
    defaultSecondary: "#a88346",
    colorLabel: "Charcoal Navy & Gold",
    previewType: "exec-bar",
    component: PremiumExecutiveTemplate,
    badge: "Executive"
  }
];

export const TEMPLATE_CATEGORIES = ["All", "Sidebar", "Two-Column", "Single-Column", "Timeline", "Executive"];

const TEMPLATE_ALIASES = {
  "modern-professional": "dark-blue-professional",
  "modern-tech": "dark-blue-professional",
  "classic-corporate": "blue-corporate",
  corporate: "blue-corporate",
  "minimal-elegant": "elegant-professional",
  minimalist: "elegant-professional",
  "creative-professional": "black-yellow-creative",
  "creative-split": "black-yellow-creative",
  compact: "ats-friendly",
  "luxe-gradient": "premium-executive",
  "executive-dark": "black-minimal-executive"
};

export function resolveResumeTemplate(templateId) {
  const mappedId = TEMPLATE_ALIASES[templateId] || templateId;
  return TEMPLATES.find((t) => t.id === mappedId) || TEMPLATES[0];
}

export const COLOR_THEMES = [
  { id: "dark-blue", name: "Dark Blue", hex: "#273447" },
  { id: "navy", name: "Deep Navy", hex: "#0f2342" },
  { id: "forest", name: "Forest Green", hex: "#0a4f44" },
  { id: "espresso", name: "Espresso Brown", hex: "#3b261d" },
  { id: "charcoal", name: "Charcoal Black", hex: "#1e1e1e" },
  { id: "teal", name: "Deep Teal", hex: "#0f4c5c" },
  { id: "cobalt", name: "Royal Cobalt", hex: "#1e40af" },
  { id: "burgundy", name: "Burgundy", hex: "#6b1f2e" }
];

export const SECONDARY_COLORS = [
  { id: "slate-blue", name: "Slate Blue", hex: "#4a6fa5" },
  { id: "gold", name: "Warm Gold", hex: "#e0a53a" },
  { id: "amber", name: "Amber Yellow", hex: "#f5b800" },
  { id: "royal-blue", name: "Royal Blue", hex: "#1d74d6" },
  { id: "bronze", name: "Bronze", hex: "#8c6d46" },
  { id: "coral", name: "Coral", hex: "#e05a47" },
  { id: "sage", name: "Teal Sage", hex: "#2a9d8f" },
  { id: "steel", name: "Steel Gray", hex: "#525252" }
];

export const FONT_OPTIONS = [
  { id: "inter", name: "Inter (Clean Sans)", value: "'Inter', sans-serif" },
  { id: "poppins", name: "Poppins (Modern Sans)", value: "'Poppins', 'Inter', sans-serif" },
  { id: "jakarta", name: "Plus Jakarta Sans", value: "'Plus Jakarta Sans', 'Inter', sans-serif" },
  { id: "merriweather", name: "Merriweather (Serif)", value: "'Merriweather', Georgia, serif" },
  { id: "georgia", name: "Georgia (Classic Serif)", value: "Georgia, serif" }
];
