export const FILTERS: Record<string, { css: string; label: string; icon: string }> = {
  none:      { css: "none",                                         label: "Original",  icon: "✦" },
  grayscale: { css: "grayscale(100%)",                              label: "B&W",       icon: "◐" },
  sepia:     { css: "sepia(80%)",                                   label: "Sepia",     icon: "☕" },
  vintage:   { css: "sepia(40%) contrast(1.1) brightness(0.95)",   label: "Vintage",   icon: "🎞" },
  cool:      { css: "contrast(1.1) saturate(1.2) hue-rotate(10deg)", label: "Cool",   icon: "❄️" },
  warm:      { css: "sepia(20%) saturate(1.4) brightness(1.05)",   label: "Warm",      icon: "🌅" },
  dramatic:  { css: "contrast(1.5) saturate(0.8)",                 label: "Dramatic",  icon: "⚡" },
  bright:    { css: "brightness(1.25) contrast(1.05)",             label: "Bright",    icon: "☀️" },
  fade:      { css: "brightness(1.1) contrast(0.85) saturate(0.8)", label: "Fade",    icon: "🌫" },
  vivid:     { css: "saturate(1.8) contrast(1.1)",                 label: "Vivid",     icon: "🎨" },
  noir:      { css: "grayscale(100%) contrast(1.4) brightness(0.85)", label: "Noir",  icon: "🎭" },
  matte:     { css: "contrast(0.9) brightness(1.05) saturate(0.85)", label: "Matte",  icon: "🖼" },
};
