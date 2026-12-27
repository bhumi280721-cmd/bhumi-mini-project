export const COLOR_SWATCHES = [
  { name: "Cobalt Blue", value: "#2b6cb0" },
  { name: "Navy", value: "#1a365d" },
  { name: "Teal", value: "#319795" },
  { name: "Purple", value: "#673ab7" },
  { name: "Forest Green", value: "#276749" },
  { name: "Crimson", value: "#9b2c2c" },
  { name: "Amber", value: "#b7791f" },
  { name: "Charcoal", value: "#2d3748" },
];

export const SOURCE_COLLECTIONS = [
  "All Sources",
  "Zety Style",
  "Overleaf / LaTeX",
  "Resume.io Style",
  "Harvard & Top Universities",
  "Novorésumé & FlowCV",
  "Canva & Creative",
  "Enhancv & Kickresume",
  "Google Docs & Classic ATS",
];

const RAW_TEMPLATE_CATALOG = [
  // Core 6 IDs (kept backwards-compatible with Theme1..Theme6)
  { id: "Theme1", name: "ATS Classic", source: "Zety Style", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", recommendedTag: "Recommended", defaultColor: "#319795", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", personaIndex: 0 },
  { id: "Theme2", name: "Modern Split", source: "Zety Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", recommendedTag: "With Photo", defaultColor: "#2b6cb0", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", personaIndex: 1 },
  { id: "Theme3", name: "Minimal Serif", source: "Harvard & Top Universities", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", recommendedTag: "ATS Friendly", defaultColor: "#9b2c2c", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", personaIndex: 2 },
  { id: "Theme4", name: "Creative Grid", source: "Canva & Creative", style: "Creative", columns: 2, hasPhoto: false, experienceLevel: "Creative / Design", recommendedTag: "Creative", defaultColor: "#2b6cb0", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", personaIndex: 3 },
  { id: "Theme5", name: "Zety Cascade", source: "Zety Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", recommendedTag: "Most Popular", defaultColor: "#1a365d", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", personaIndex: 4 },
  { id: "Theme6", name: "Zety Crisp", source: "Zety Style", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", recommendedTag: "1-Column ATS", defaultColor: "#673ab7", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", personaIndex: 5 },

  // Zety Style (14 more = 18 total Zety)
  { name: "Zety Cubic", source: "Zety Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 4 },
  { name: "Zety Enfold", source: "Zety Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#276749", personaIndex: 1 },
  { name: "Zety Muse", source: "Zety Style", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 3 },
  { name: "Zety Iconic", source: "Zety Style", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 11 },
  { name: "Zety Concept", source: "Zety Style", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 6 },
  { name: "Zety Diamond", source: "Zety Style", style: "Creative", columns: 1, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "ats-classic", fontFamily: "Georgia, serif", defaultColor: "#9b2c2c", personaIndex: 7 },
  { name: "Zety Vibes", source: "Zety Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 1 },
  { name: "Zety Nanica", source: "Zety Style", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "jakes-latex", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 2 },
  { name: "Zety Influx", source: "Zety Style", style: "Modern", columns: 1, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 8 },
  { name: "Zety Primo", source: "Zety Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 0 },
  { name: "Zety Valera", source: "Zety Style", style: "Creative", columns: 1, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "timeline", fontFamily: "Georgia, serif", defaultColor: "#b7791f", personaIndex: 3 },
  { name: "Zety Newcast", source: "Zety Style", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 9 },
  { name: "Zety Initials", source: "Zety Style", style: "Creative", columns: 2, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 7 },
  { name: "Zety Minimo", source: "Zety Style", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 5 },

  // Overleaf / LaTeX (14 templates)
  { name: "Jake's Resume (Overleaf)", source: "Overleaf / LaTeX", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", recommendedTag: "Tech Favorite", layoutVariant: "jakes-latex", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 0 },
  { name: "Deedy Resume Reversed", source: "Overleaf / LaTeX", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 0 },
  { name: "AltaCV LaTeX", source: "Overleaf / LaTeX", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 2 },
  { name: "Awesome-CV (Posquit0)", source: "Overleaf / LaTeX", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#9b2c2c", personaIndex: 4 },
  { name: "Friggeri CV", source: "Overleaf / LaTeX", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 3 },
  { name: "ModernCV Classic", source: "Overleaf / LaTeX", style: "Minimal", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "timeline", fontFamily: "Georgia, serif", defaultColor: "#2b6cb0", personaIndex: 10 },
  { name: "ModernCV Casual", source: "Overleaf / LaTeX", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#276749", personaIndex: 11 },
  { name: "Twenty Seconds CV", source: "Overleaf / LaTeX", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 8 },
  { name: "Engineering Dense TeX", source: "Overleaf / LaTeX", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Georgia, serif", defaultColor: "#2d3748", personaIndex: 9 },
  { name: "PhD Academic LaTeX", source: "Overleaf / LaTeX", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 10 },
  { name: "Quant Finance TeX", source: "Overleaf / LaTeX", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#2d3748", personaIndex: 6 },
  { name: "CS Grad One-Pager", source: "Overleaf / LaTeX", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 11 },
  { name: "Data Science LaTeX", source: "Overleaf / LaTeX", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 2 },
  { name: "Clean Two-Col TeX", source: "Overleaf / LaTeX", style: "Minimal", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "swiss-minimal", fontFamily: "Georgia, serif", defaultColor: "#9b2c2c", personaIndex: 5 },

  // Resume.io Style (14 templates)
  { name: "Stockholm (Resume.io)", source: "Resume.io Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", recommendedTag: "Popular", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 1 },
  { name: "Toronto (Resume.io)", source: "Resume.io Style", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 0 },
  { name: "New York (Resume.io)", source: "Resume.io Style", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 6 },
  { name: "London (Resume.io)", source: "Resume.io Style", style: "Minimal", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "swiss-minimal", fontFamily: "Georgia, serif", defaultColor: "#2d3748", personaIndex: 5 },
  { name: "Sydney (Resume.io)", source: "Resume.io Style", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#276749", personaIndex: 7 },
  { name: "Dublin (Resume.io)", source: "Resume.io Style", style: "Simple / ATS", columns: 1, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 11 },
  { name: "Vienna (Resume.io)", source: "Resume.io Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 4 },
  { name: "Berlin (Resume.io)", source: "Resume.io Style", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 9 },
  { name: "Amsterdam (Resume.io)", source: "Resume.io Style", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#b7791f", personaIndex: 3 },
  { name: "Madrid (Resume.io)", source: "Resume.io Style", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#9b2c2c", personaIndex: 1 },
  { name: "Tokyo (Resume.io)", source: "Resume.io Style", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 8 },
  { name: "Lisbon (Resume.io)", source: "Resume.io Style", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 7 },
  { name: "Oslo (Resume.io)", source: "Resume.io Style", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 10 },
  { name: "Singapore (Resume.io)", source: "Resume.io Style", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 6 },

  // Harvard & Top Universities (10 templates)
  { name: "Harvard Business Classic", source: "Harvard & Top Universities", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Experienced", recommendedTag: "Ivy League", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 6 },
  { name: "Harvard Engineering ATS", source: "Harvard & Top Universities", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#2d3748", personaIndex: 0 },
  { name: "Stanford CS Clean", source: "Harvard & Top Universities", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#9b2c2c", personaIndex: 11 },
  { name: "MIT Technical One-Page", source: "Harvard & Top Universities", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 8 },
  { name: "Wharton Finance CV", source: "Harvard & Top Universities", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 6 },
  { name: "Oxford Academic Research", source: "Harvard & Top Universities", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 10 },
  { name: "Cambridge STEM Scholar", source: "Harvard & Top Universities", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "timeline", fontFamily: "Georgia, serif", defaultColor: "#276749", personaIndex: 2 },
  { name: "Berkeley Product Lead", source: "Harvard & Top Universities", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 1 },
  { name: "Columbia Strategy Brief", source: "Harvard & Top Universities", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "ats-classic", fontFamily: "Georgia, serif", defaultColor: "#2b6cb0", personaIndex: 5 },
  { name: "Yale Policy & Healthcare", source: "Harvard & Top Universities", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#319795", personaIndex: 10 },

  // Novorésumé & FlowCV (14 templates)
  { name: "Novorésumé Basic", source: "Novorésumé & FlowCV", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 11 },
  { name: "Novorésumé Executive", source: "Novorésumé & FlowCV", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 4 },
  { name: "Novorésumé Tech", source: "Novorésumé & FlowCV", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 0 },
  { name: "Novorésumé Creative", source: "Novorésumé & FlowCV", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 1 },
  { name: "FlowCV Minimal", source: "Novorésumé & FlowCV", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 5 },
  { name: "FlowCV Nordic", source: "Novorésumé & FlowCV", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#276749", personaIndex: 2 },
  { name: "FlowCV Clean Grid", source: "Novorésumé & FlowCV", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 3 },
  { name: "FlowCV Compact", source: "Novorésumé & FlowCV", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 9 },
  { name: "FlowCV Editorial", source: "Novorésumé & FlowCV", style: "Minimal", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "swiss-minimal", fontFamily: "Georgia, serif", defaultColor: "#9b2c2c", personaIndex: 7 },
  { name: "FlowCV Sidebar", source: "Novorésumé & FlowCV", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 1 },
  { name: "FlowCV Mono", source: "Novorésumé & FlowCV", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "timeline", fontFamily: "'Courier New', monospace", defaultColor: "#2d3748", personaIndex: 0 },
  { name: "FlowCV Serif", source: "Novorésumé & FlowCV", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#2d3748", personaIndex: 6 },
  { name: "FlowCV Ribbon", source: "Novorésumé & FlowCV", style: "Modern", columns: 1, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 10 },
  { name: "FlowCV Swiss", source: "Novorésumé & FlowCV", style: "Minimal", columns: 2, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#b7791f", personaIndex: 3 },

  // Canva & Creative (14 templates)
  { name: "Canva Pastel Studio", source: "Canva & Creative", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 1 },
  { name: "Canva Bold Header", source: "Canva & Creative", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 7 },
  { name: "Canva Minimalist Warm", source: "Canva & Creative", style: "Minimal", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "swiss-minimal", fontFamily: "Georgia, serif", defaultColor: "#b7791f", personaIndex: 1 },
  { name: "Canva Monochrome Pro", source: "Canva & Creative", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 3 },
  { name: "Canva Infographic Tech", source: "Canva & Creative", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 0 },
  { name: "Canva UX Portfolio", source: "Canva & Creative", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 1 },
  { name: "Canva Editorial Vogue", source: "Canva & Creative", style: "Creative", columns: 1, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "ats-classic", fontFamily: "Georgia, serif", defaultColor: "#9b2c2c", personaIndex: 7 },
  { name: "Canva Motion Artist", source: "Canva & Creative", style: "Creative", columns: 2, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 3 },
  { name: "Canva Brand Strategist", source: "Canva & Creative", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#9b2c2c", personaIndex: 7 },
  { name: "Canva Startup Pitch", source: "Canva & Creative", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#276749", personaIndex: 5 },
  { name: "Canva Clean Coral", source: "Canva & Creative", style: "Creative", columns: 1, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#9b2c2c", personaIndex: 1 },
  { name: "Canva Midnight Blue", source: "Canva & Creative", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 4 },
  { name: "Canva Geometric", source: "Canva & Creative", style: "Creative", columns: 2, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 3 },
  { name: "Canva Magazine", source: "Canva & Creative", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "top-banner", fontFamily: "Georgia, serif", defaultColor: "#b7791f", personaIndex: 7 },

  // Enhancv & Kickresume (12 templates)
  { name: "Enhancv Double Column", source: "Enhancv & Kickresume", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "sidebar-right-light", fontFamily: "Inter, sans-serif", defaultColor: "#276749", personaIndex: 2 },
  { name: "Enhancv Impact", source: "Enhancv & Kickresume", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 4 },
  { name: "Enhancv Timeline", source: "Enhancv & Kickresume", style: "Modern", columns: 1, hasPhoto: true, experienceLevel: "Fresher / Entry-Level", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 0 },
  { name: "Enhancv Compact", source: "Enhancv & Kickresume", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 11 },
  { name: "Enhancv Ivy League", source: "Enhancv & Kickresume", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 6 },
  { name: "Kickresume Dark Header", source: "Enhancv & Kickresume", style: "Modern", columns: 2, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "top-banner", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 9 },
  { name: "Kickresume Elegant", source: "Enhancv & Kickresume", style: "Minimal", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "sidebar-left-dark", fontFamily: "Georgia, serif", defaultColor: "#673ab7", personaIndex: 1 },
  { name: "Kickresume Modernist", source: "Enhancv & Kickresume", style: "Modern", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 5 },
  { name: "Kickresume Corporate", source: "Enhancv & Kickresume", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 6 },
  { name: "Kickresume Creative Pro", source: "Enhancv & Kickresume", style: "Creative", columns: 2, hasPhoto: true, experienceLevel: "Creative / Design", layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", defaultColor: "#9b2c2c", personaIndex: 3 },
  { name: "Kickresume Crisp", source: "Enhancv & Kickresume", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#276749", personaIndex: 8 },
  { name: "Kickresume Minimal", source: "Enhancv & Kickresume", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Inter, sans-serif", defaultColor: "#2d3748", personaIndex: 10 },

  // Google Docs & Classic ATS (12 templates)
  { name: "Google Docs Coral", source: "Google Docs & Classic ATS", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#9b2c2c", personaIndex: 11 },
  { name: "Google Docs Serif", source: "Google Docs & Classic ATS", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#2d3748", personaIndex: 10 },
  { name: "Google Docs Spearmint", source: "Google Docs & Classic ATS", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", defaultColor: "#276749", personaIndex: 0 },
  { name: "Google Docs Swiss", source: "Google Docs & Classic ATS", style: "Minimal", columns: 2, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "swiss-minimal", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 5 },
  { name: "Google Docs Modern Writer", source: "Google Docs & Classic ATS", style: "Modern", columns: 1, hasPhoto: false, experienceLevel: "Creative / Design", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#673ab7", personaIndex: 7 },
  { name: "Standard ATS Single-Col", source: "Google Docs & Classic ATS", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 0 },
  { name: "Federal / Gov Standard CV", source: "Google Docs & Classic ATS", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#2d3748", personaIndex: 9 },
  { name: "Healthcare & Clinical CV", source: "Google Docs & Classic ATS", style: "Simple / ATS", columns: 1, hasPhoto: true, experienceLevel: "Experienced", layoutVariant: "timeline", fontFamily: "Inter, sans-serif", defaultColor: "#319795", personaIndex: 10 },
  { name: "Mechanical & Hardware ATS", source: "Google Docs & Classic ATS", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#1a365d", personaIndex: 8 },
  { name: "Banking & Audit Classic", source: "Google Docs & Classic ATS", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", defaultColor: "#1a365d", personaIndex: 6 },
  { name: "Educator & Academic CV", source: "Google Docs & Classic ATS", style: "Minimal", columns: 1, hasPhoto: false, experienceLevel: "Experienced", layoutVariant: "ats-classic", fontFamily: "Georgia, serif", defaultColor: "#276749", personaIndex: 2 },
  { name: "Campus Placement Express", source: "Google Docs & Classic ATS", style: "Simple / ATS", columns: 1, hasPhoto: false, experienceLevel: "Fresher / Entry-Level", layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", defaultColor: "#2b6cb0", personaIndex: 11 },
];

const ThemeTemplateData = RAW_TEMPLATE_CATALOG.map((item, idx) => ({
  ...item,
  id: item.id || `tpl-${String(idx + 1).padStart(3, "0")}`,
  name: item.name
    .replace(/\s*\(Overleaf\)$/i, "")
    .replace(/\s*\(Resume\.io\)$/i, "")
    .replace(/\s*\(Posquit0\)$/i, "")
    .replace(/^Zety\s+/i, "")
    .replace(/^Canva\s+/i, "")
    .replace(/^Google Docs\s+/i, ""),
  recommendedTag: item.hasPhoto ? "Photo" : item.columns === 1 ? "Single Column" : "Two Column",
  description: "",
}));

export function getTemplateById(id, extraTemplates = []) {
  return (
    extraTemplates.find((t) => t.id === id) ||
    ThemeTemplateData.find((t) => t.id === id) ||
    ThemeTemplateData[0]
  );
}

export default ThemeTemplateData;
