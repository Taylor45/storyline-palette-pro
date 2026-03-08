import { StorylinePalette, ColorSwatch } from '@/lib/colorEngine';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

function SwatchCard({ swatch }: { swatch: ColorSwatch }) {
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
          {copied ? <Check className="w-5 h-5" style={{ color: '#fff', mixBlendMode: 'difference' }} /> : <Copy className="w-4 h-4" style={{ color: '#fff', mixBlendMode: 'difference' }} />}
        </div>
      </div>
      <div className="bg-card border border-t-0 border-border rounded-b-lg p-3">
        <p className="text-sm font-display font-semibold text-card-foreground">{swatch.name}</p>
        <p className="text-xs font-mono text-muted-foreground">{swatch.hex}</p>
        <p className="text-xs text-muted-foreground mt-1">{swatch.usage}</p>
      </div>
    </div>
  );
}

export function PaletteDisplay({ palette }: { palette: StorylinePalette }) {
  const swatches = [palette.primary, palette.secondary, palette.accent, palette.background, palette.surface, palette.text, palette.textLight];

  return (
    <div>
      <h2 className="text-lg font-display font-bold text-foreground mb-4">Generated Palette</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {swatches.map(s => (
          <SwatchCard key={s.name} swatch={s} />
        ))}
      </div>
    </div>
  );
}
