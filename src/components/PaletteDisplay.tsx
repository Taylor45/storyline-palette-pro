import { StorylinePalette, ColorSwatch } from '@/lib/colorEngine';
import { Copy, Check, Lock, Unlock } from 'lucide-react';
import { useState } from 'react';

type SwatchKey = 'primary' | 'secondary' | 'accent' | 'background' | 'surface' | 'text' | 'textLight';

const SWATCH_KEYS: SwatchKey[] = ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'textLight'];

interface SwatchCardProps {
  swatch: ColorSwatch;
  swatchKey: SwatchKey;
  isLocked: boolean;
  onToggleLock: (key: SwatchKey, hex: string) => void;
}

function SwatchCard({ swatch, swatchKey, isLocked, onToggleLock }: SwatchCardProps) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(swatch.hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="group animate-fade-in">
      <div
        className="h-20 rounded-t-lg relative cursor-pointer"
        style={{ backgroundColor: swatch.hex }}
        onClick={copy}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          {copied ? (
            <Check className="w-5 h-5" style={{ color: '#fff', mixBlendMode: 'difference' }} />
          ) : (
            <Copy className="w-4 h-4" style={{ color: '#fff', mixBlendMode: 'difference' }} />
          )}
        </div>
        {/* Lock button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleLock(swatchKey, swatch.hex);
          }}
          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full flex items-center justify-center transition-all"
          style={{
            backgroundColor: isLocked ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.3)',
          }}
          title={isLocked ? 'Unlock color' : 'Lock color'}
        >
          {isLocked ? (
            <Lock className="w-3 h-3 text-white" />
          ) : (
            <Unlock className="w-3 h-3 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </button>
      </div>
      <div className="bg-card border border-t-0 border-border rounded-b-lg p-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-display font-semibold text-card-foreground">{swatch.name}</p>
          {isLocked && <Lock className="w-3 h-3 text-muted-foreground" />}
        </div>
        <p className="text-xs font-mono text-muted-foreground">{swatch.hex}</p>
        <p className="text-xs text-muted-foreground mt-1">{swatch.usage}</p>
      </div>
    </div>
  );
}

interface PaletteDisplayProps {
  palette: StorylinePalette;
  lockedColors: Record<string, string>;
  onToggleLock: (key: SwatchKey, hex: string) => void;
  onClearLocks?: () => void;
}

export function PaletteDisplay({ palette, lockedColors, onToggleLock, onClearLocks }: PaletteDisplayProps) {
  const swatches: { key: SwatchKey; swatch: ColorSwatch }[] = SWATCH_KEYS.map(key => ({
    key,
    swatch: palette[key],
  }));

  const lockedCount = Object.keys(lockedColors).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-display font-bold text-foreground">Generated Palette</h2>
        {lockedCount > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Lock className="w-3 h-3" /> {lockedCount} locked
            </span>
            {onClearLocks && (
              <button
                onClick={onClearLocks}
                className="text-xs text-muted-foreground hover:text-foreground underline transition-colors"
              >
                Clear all
              </button>
            )}
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {swatches.map(({ key, swatch }) => (
          <SwatchCard
            key={key}
            swatch={swatch}
            swatchKey={key}
            isLocked={!!lockedColors[key]}
            onToggleLock={onToggleLock}
          />
        ))}
      </div>
    </div>
  );
}
