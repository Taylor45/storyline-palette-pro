import { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';

const tips = [
  "Aim for a contrast ratio of at least 4.5:1 for normal text to meet WCAG AA standards.",
  "Use the Accessibility Checker above to verify your color pairs pass WCAG guidelines.",
  "About 8% of men have some form of color vision deficiency — avoid relying on color alone to convey meaning.",
  "Large text (18px+ bold or 24px+ regular) only needs a 3:1 contrast ratio for WCAG AA.",
  "WCAG AAA requires a 7:1 contrast ratio for normal text — the gold standard for accessibility.",
  "Avoid placing red text on a green background (or vice versa) — it's the most common problematic combination for color-blind users.",
  "Always pair color indicators with icons or labels so information is accessible to everyone.",
  "Test your course in grayscale to ensure content is still understandable without color.",
];

export function UxTip() {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * tips.length));

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % tips.length);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 animate-fade-in">
        <Lightbulb className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-display font-semibold text-foreground mb-1">Accessibility Tip</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{tips[index]}</p>
        </div>
      </div>
    </div>
  );
}
