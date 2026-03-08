import { StorylinePalette, contrastRatio, wcagLevel } from '@/lib/colorEngine';
import { Check, X, AlertTriangle } from 'lucide-react';

export interface AccessibilityPair {
  id: string;
  label: string;
  fg: string;
  bg: string;
}

export function getAccessibilityPairs(palette: StorylinePalette): AccessibilityPair[] {
  return [
    { id: 'text-bg', label: 'Text on Background', fg: palette.text.hex, bg: palette.background.hex },
    { id: 'text-surface', label: 'Text on Surface', fg: palette.text.hex, bg: palette.surface.hex },
    { id: 'white-primary', label: 'Light Text on Primary', fg: '#FFFFFF', bg: palette.primary.hex },
    { id: 'white-secondary', label: 'Light Text on Secondary', fg: '#FFFFFF', bg: palette.secondary.hex },
    { id: 'white-accent', label: 'Light Text on Accent', fg: '#FFFFFF', bg: palette.accent.hex },
    { id: 'light-bg', label: 'Body Text on Background', fg: palette.textLight.hex, bg: palette.background.hex },
  ];
}

interface Props {
  palette: StorylinePalette;
  highlightedPair?: string | null;
  onPairSelect?: (id: string | null) => void;
}

export function AccessibilityChecker({ palette, highlightedPair, onPairSelect }: Props) {
  const pairs = getAccessibilityPairs(palette);

  return (
    <div>
      <h2 className="text-lg font-display font-bold text-foreground mb-4">Accessibility Check</h2>
      <div className="bg-card border border-border rounded-lg divide-y divide-border">
        {pairs.map(p => {
          const ratio = contrastRatio(p.fg, p.bg);
          const result = wcagLevel(ratio);
          const isHighlighted = highlightedPair === p.id;
          return (
            <div
              key={p.id}
              className="flex items-center justify-between px-4 py-3 animate-fade-in cursor-pointer transition-all"
              style={{
                backgroundColor: isHighlighted ? `${p.bg}20` : undefined,
                boxShadow: isHighlighted ? `inset 3px 0 0 ${p.fg}` : undefined,
              }}
              onClick={() => onPairSelect?.(isHighlighted ? null : p.id)}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <div className="w-6 h-6 rounded border border-border" style={{ backgroundColor: p.bg }} />
                  <div className="w-6 h-6 rounded border border-border" style={{ backgroundColor: p.fg }} />
                </div>
                <span className={`text-sm ${isHighlighted ? 'font-semibold' : ''} text-card-foreground`}>{p.label}</span>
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
      {highlightedPair && (
        <p className="text-xs text-muted-foreground mt-2 animate-fade-in">
          🔗 Synced with preview — click an element in the course preview or here to inspect contrast.
        </p>
      )}
    </div>
  );
}
