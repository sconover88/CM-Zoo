/**
 * WCAG 2.1 AA Color Contrast Checker
 * Verifies all brand color pairings meet:
 * - 4.5:1 for body text (normal text)
 * - 3:1 for large text / headings
 */

// Convert hex to RGB
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) throw new Error(`Invalid hex color: ${hex}`);
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  };
}

// Convert sRGB channel to linear
function sRGBtoLinear(channel) {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

// Compute relative luminance per WCAG 2.1
function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const R = sRGBtoLinear(r);
  const G = sRGBtoLinear(g);
  const B = sRGBtoLinear(b);
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

// Compute contrast ratio
function contrastRatio(hex1, hex2) {
  const L1 = relativeLuminance(hex1);
  const L2 = relativeLuminance(hex2);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

// Apply opacity to foreground over background
function applyOpacity(fgHex, bgHex, opacity) {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  const r = Math.round(fg.r * opacity + bg.r * (1 - opacity));
  const g = Math.round(fg.g * opacity + bg.g * (1 - opacity));
  const b = Math.round(fg.b * opacity + bg.b * (1 - opacity));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Define all color pairings to check
const pairings = [
  {
    name: "Body text: brown-900 on cream-50",
    fg: "#2c2118",
    bg: "#fefdfb",
    type: "body",
    usage: "Main body text on page background",
  },
  {
    name: "Narrative text: brown-800 on cream-50",
    fg: "#3d2e21",
    bg: "#fefdfb",
    type: "body",
    usage: "Narrative paragraph text",
  },
  {
    name: "Accordion items: brown-700 on white",
    fg: "#4a3728",
    bg: "#ffffff",
    type: "body",
    usage: "Accordion trigger text, strategic items",
  },
  {
    name: "Header title: cream-50 on brown-800",
    fg: "#fefdfb",
    bg: "#3d2e21",
    type: "heading",
    usage: "Page header title (serif heading)",
  },
  {
    name: "Footer text: cream-100 on brown-900",
    fg: "#fdf9f3",
    bg: "#2c2118",
    type: "heading",
    usage: "Concluding statement (serif, large text)",
  },
  {
    name: "Centennial text: orange-400 on brown-800",
    fg: "#e8863a",
    bg: "#3d2e21",
    type: "body",
    usage: "Centennial branding text in header",
  },
  {
    name: "Subtitle: brown-700/80 on white",
    fg: applyOpacity("#4a3728", "#ffffff", 0.8),
    bg: "#ffffff",
    type: "body",
    usage: "Pillar subtitle text with 80% opacity",
  },
  {
    name: "Collapsed summary: brown-700/70 on white",
    fg: applyOpacity("#4a3728", "#ffffff", 0.7),
    bg: "#ffffff",
    type: "body",
    usage: "Collapsed summary text with 70% opacity",
  },
  // Additional pairings found in components
  {
    name: "Heading: brown-900 on white (accordion)",
    fg: "#2c2118",
    bg: "#ffffff",
    type: "heading",
    usage: "Pillar name heading in accordion",
  },
  {
    name: "Layer heading: brown-900 on cream-50",
    fg: "#2c2118",
    bg: "#fefdfb",
    type: "heading",
    usage: "Layer section headings (h2)",
  },
  {
    name: "Intro text: brown-800 on cream-50",
    fg: "#3d2e21",
    bg: "#fefdfb",
    type: "body",
    usage: "Intro text paragraph",
  },
  {
    name: "Transition text: brown-700 on cream-50",
    fg: "#4a3728",
    bg: "#fefdfb",
    type: "body",
    usage: "Transition text between layers",
  },
  {
    name: "Transition label: sage-600 on cream-100",
    fg: "#546443",
    bg: "#fdf9f3",
    type: "body",
    usage: "Transition 'from → to' label (small uppercase)",
  },
  {
    name: "Strategic item label: brown-900 on white",
    fg: "#2c2118",
    bg: "#ffffff",
    type: "body",
    usage: "Strategic item labels in accordion content",
  },
  {
    name: "Item description: brown-700/80 on white",
    fg: applyOpacity("#4a3728", "#ffffff", 0.8),
    bg: "#ffffff",
    type: "body",
    usage: "Strategic item descriptions (small text)",
  },
  {
    name: "Transition text: brown-700 on cream-100",
    fg: "#4a3728",
    bg: "#fdf9f3",
    type: "body",
    usage: "Transition italic text on cream-100 background",
  },
];

// Run checks
console.log("=== WCAG 2.1 AA Color Contrast Audit ===\n");
console.log("Requirements:");
console.log("  Body text (normal): ≥ 4.5:1");
console.log("  Headings (large text): ≥ 3:1\n");
console.log("─".repeat(80));

let allPass = true;
const failures = [];

for (const pairing of pairings) {
  const ratio = contrastRatio(pairing.fg, pairing.bg);
  const threshold = pairing.type === "body" ? 4.5 : 3.0;
  const pass = ratio >= threshold;
  const status = pass ? "✅ PASS" : "❌ FAIL";

  if (!pass) {
    allPass = false;
    failures.push(pairing);
  }

  console.log(`\n${status} | ${pairing.name}`);
  console.log(`       Ratio: ${ratio.toFixed(2)}:1 (need ≥ ${threshold}:1)`);
  console.log(`       FG: ${pairing.fg} | BG: ${pairing.bg}`);
  console.log(`       Usage: ${pairing.usage}`);
}

console.log("\n" + "─".repeat(80));

if (allPass) {
  console.log("\n✅ ALL PAIRINGS PASS WCAG 2.1 AA\n");
} else {
  console.log(`\n❌ ${failures.length} PAIRING(S) FAILED:\n`);
  for (const f of failures) {
    const ratio = contrastRatio(f.fg, f.bg);
    const threshold = f.type === "body" ? 4.5 : 3.0;
    console.log(`  - ${f.name}`);
    console.log(`    Current: ${ratio.toFixed(2)}:1, Need: ${threshold}:1`);
    console.log(`    Suggestion: Darken foreground or lighten background`);
  }
}
