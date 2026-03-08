import { useState, useRef } from 'react';
import { StorylinePalette, contrastRatio, wcagLevel } from '@/lib/colorEngine';
import { Check, X, AlertTriangle, Pipette, Undo2 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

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
  onColorOverride?: (pairId: string, type: 'fg' | 'bg', color: string) => void;
  colorOverrides?: Record<string, { fg?: string; bg?: string }>;
  onApplyToPalette?: (pairId: string) => void;
  onApplyAll?: () => void;
  onUndo?: () => void;
}

function ColorSwatch({ color, onChange, label }: { color: string; onChange?: (c: string) => void; label: string }) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="relative group">
      <div
        className="w-6 h-6 rounded border border-border cursor-pointer transition-all hover:scale-110 hover:shadow-md"
        style={{ backgroundColor: color }}
        onClick={() => inputRef.current?.click()}
        title={`${label}: ${color} — click to change`}
      />
      {onChange && (
        <input
          ref={inputRef}
          type="color"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      )}
      <Pipette className="w-2.5 h-2.5 absolute -bottom-0.5 -right-0.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
}

export function AccessibilityChecker({ palette, highlightedPair, onPairSelect, onColorOverride, colorOverrides, onApplyToPalette, onApplyAll, onUndo }: Props) {
  const basePairs = getAccessibilityPairs(palette);

  // Apply overrides
  const pairs = basePairs.map(p => ({
    ...p,
    fg: colorOverrides?.[p.id]?.fg || p.fg,
    bg: colorOverrides?.[p.id]?.bg || p.bg,
  }));

  const hasOverrides = colorOverrides && Object.keys(colorOverrides).length > 0;
  const passingOverrides = hasOverrides ? Object.entries(colorOverrides).filter(([id]) => {
    const p = pairs.find(pair => pair.id === id);
    return p && wcagLevel(contrastRatio(p.fg, p.bg)).pass;
  }) : [];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-display font-bold text-foreground">Accessibility Check</h2>
        <div className="flex items-center gap-2">
          {onUndo && (
            <button
              className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 border border-border rounded-md px-2 py-1 hover:bg-muted"
              onClick={onUndo}
              title="Undo last applied color"
            >
              <Undo2 className="w-3 h-3" /> Undo
            </button>
          )}
          {hasOverrides && (
            <button
              className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
              onClick={() => onColorOverride?.('__reset', 'fg', '')}
            >
              Reset all
            </button>
          )}
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg divide-y divide-border">
        {pairs.map((p, idx) => {
          const ratio = contrastRatio(p.fg, p.bg);
          const result = wcagLevel(ratio);
          const isHighlighted = highlightedPair === p.id;
          const isOverridden = colorOverrides?.[p.id]?.fg || colorOverrides?.[p.id]?.bg;
          return (
            <div
              key={p.id}
              className="flex items-center justify-between px-4 py-3 animate-fade-in transition-all"
              style={{
                backgroundColor: isHighlighted ? `${p.bg}20` : undefined,
                boxShadow: isHighlighted ? `inset 3px 0 0 ${p.fg}` : undefined,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <ColorSwatch
                    color={p.bg}
                    label="Background"
                    onChange={(c) => onColorOverride?.(p.id, 'bg', c)}
                  />
                  <ColorSwatch
                    color={p.fg}
                    label="Foreground"
                    onChange={(c) => onColorOverride?.(p.id, 'fg', c)}
                  />
                </div>
                <button
                  className={`text-sm text-left ${isHighlighted ? 'font-semibold' : ''} text-card-foreground hover:underline cursor-pointer`}
                  onClick={() => onPairSelect?.(isHighlighted ? null : p.id)}
                >
                  {p.label}
                  {isOverridden && <span className="ml-1 text-xs text-muted-foreground">(edited)</span>}
                </button>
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
                  result.level === 'AA Large' ? (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <AlertTriangle className="w-4 h-4 text-warning cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-xs text-xs p-3 space-y-1 shadow-lg shadow-black/20 border border-border">
                        <p className="font-semibold">AA Large Text Only</p>
                        <p>Contrast ratio {ratio.toFixed(1)}:1 meets WCAG 2.1 AA for large text (18px+ bold or 24px+ regular) but not for normal body text. Consider increasing contrast for smaller text.</p>
                      </TooltipContent>
                    </Tooltip>
                  ) : (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Check className="w-4 h-4 text-success cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-xs text-xs p-3 space-y-1 shadow-lg shadow-black/20 border border-border">
                        <p className="font-semibold">{result.level === 'AAA' ? 'AAA — Excellent' : 'AA — Good'}</p>
                        <p>{result.level === 'AAA'
                          ? `Contrast ratio ${ratio.toFixed(1)}:1 exceeds the highest WCAG 2.1 standard (7:1). Excellent readability for all users including those with low vision.`
                          : `Contrast ratio ${ratio.toFixed(1)}:1 meets WCAG 2.1 AA (4.5:1) for normal text. Readable for most users including those with moderate visual impairments.`
                        }</p>
                      </TooltipContent>
                    </Tooltip>
                  )
                ) : (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <X className="w-4 h-4 text-destructive cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-xs text-xs p-3 space-y-1 shadow-lg shadow-black/20 border border-border">
                      <p className="font-semibold">Fails WCAG Requirements</p>
                      <p>Contrast ratio {ratio.toFixed(1)}:1 is below the minimum 3:1 threshold. Text will be difficult to read for users with visual impairments. Increase the difference between foreground and background colors.</p>
                    </TooltipContent>
                  </Tooltip>
                )}
                {isOverridden && result.pass && onApplyToPalette && (
                  <button
                    className="text-xs px-2 py-0.5 rounded-md font-medium transition-all hover:opacity-80"
                    style={{ backgroundColor: pairs.find(pp => pp.id === p.id)?.bg, color: pairs.find(pp => pp.id === p.id)?.fg || '#fff' }}
                    onClick={(e) => { e.stopPropagation(); onApplyToPalette(p.id); }}
                    title="Apply this color to the main palette"
                  >
                    Apply
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between mt-2">
        <p className="text-xs text-muted-foreground">
          🎨 Click any color swatch to test alternative colors. {highlightedPair && '🔗 Synced with course preview.'}
        </p>
        {passingOverrides.length > 0 && onApplyAll && (
          <button
            className="text-xs font-medium px-3 py-1 rounded-md bg-success/10 text-success hover:bg-success/20 transition-colors"
            onClick={onApplyAll}
          >
            Apply all ({passingOverrides.length})
          </button>
        )}
      </div>
    </div>
  );
}
