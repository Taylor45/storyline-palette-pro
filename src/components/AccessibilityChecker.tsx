import { StorylinePalette, contrastRatio, wcagLevel } from '@/lib/colorEngine';
import { Check, X, AlertTriangle } from 'lucide-react';

interface Pair {
  label: string;
  fg: string;
  bg: string;
}

export function AccessibilityChecker({ palette }: { palette: StorylinePalette }) {
  const pairs: Pair[] = [
    { label: 'Text on Background', fg: palette.text.hex, bg: palette.background.hex },
    { label: 'Text on Surface', fg: palette.text.hex, bg: palette.surface.hex },
    { label: 'Light Text on Primary', fg: '#FFFFFF', bg: palette.primary.hex },
    { label: 'Light Text on Secondary', fg: '#FFFFFF', bg: palette.secondary.hex },
    { label: 'Light Text on Accent', fg: '#FFFFFF', bg: palette.accent.hex },
    { label: 'Body Text on Background', fg: palette.textLight.hex, bg: palette.background.hex },
  ];

  return (
    <div>
      <h2 className="text-lg font-display font-bold text-foreground mb-4">Accessibility Check</h2>
      <div className="bg-card border border-border rounded-lg divide-y divide-border">
        {pairs.map(p => {
          const ratio = contrastRatio(p.fg, p.bg);
          const result = wcagLevel(ratio);
          return (
            <div key={p.label} className="flex items-center justify-between px-4 py-3 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <div className="w-6 h-6 rounded border border-border" style={{ backgroundColor: p.bg }} />
                  <div className="w-6 h-6 rounded border border-border" style={{ backgroundColor: p.fg }} />
                </div>
                <span className="text-sm text-card-foreground">{p.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground">{ratio.toFixed(1)}:1</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  result.pass
                    ? 'bg-success/10 text-success'
                    : 'bg-destructive/10 text-destructive'
                }`}>
                  {result.level}
                </span>
                {result.pass ? (
                  result.level === 'AA Large' ? <AlertTriangle className="w-4 h-4 text-warning" /> : <Check className="w-4 h-4 text-success" />
                ) : (
                  <X className="w-4 h-4 text-destructive" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
