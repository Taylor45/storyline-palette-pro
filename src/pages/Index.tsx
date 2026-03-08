import { useState, useMemo } from 'react';
import { generatePalette, GradientConfig, StorylinePalette, ColorSwatch } from '@/lib/colorEngine';
import { ColorPicker } from '@/components/ColorPicker';
import { PaletteDisplay } from '@/components/PaletteDisplay';
import { ButtonStatesDisplay } from '@/components/ButtonStatesDisplay';
import { AccessibilityChecker } from '@/components/AccessibilityChecker';
import { CoursePreview } from '@/components/CoursePreview';
import { ExportPanel } from '@/components/ExportPanel';
import { GradientCustomizer } from '@/components/GradientCustomizer';
import { UxTip } from '@/components/UxTip';
import { RefineWithAI } from '@/components/RefineWithAI';
import { SavedPalettes } from '@/components/SavedPalettes';
import { Palette, Sun, Moon, RotateCcw } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const SWATCH_KEYS = ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'textLight'] as const;
export type SwatchKey = typeof SWATCH_KEYS[number];

function applyLocks(palette: StorylinePalette, locks: Record<string, string>): StorylinePalette {
  const result = { ...palette };
  for (const key of SWATCH_KEYS) {
    if (locks[key]) {
      result[key] = { ...result[key], hex: locks[key] } as ColorSwatch;
    }
  }
  return result;
}

const Index = () => {
  const [baseColor, setBaseColor] = useState('#06A5DB');
  const [darkMode, setDarkMode] = useState(true);
  const [gradientConfig, setGradientConfig] = useState<GradientConfig>({
    enabled: false,
    angle: 135,
  });
  const [lockedColors, setLockedColors] = useState<Record<string, string>>({});
  const [highlightedPair, setHighlightedPair] = useState<string | null>(null);
  const [colorOverrides, setColorOverrides] = useState<Record<string, { fg?: string; bg?: string }>>({});
  const [undoStack, setUndoStack] = useState<{ lockedColors: Record<string, string>; colorOverrides: Record<string, { fg?: string; bg?: string }> }[]>([]);

  const handleColorPairClick = (pairId: string) => {
    setHighlightedPair(prev => prev === pairId ? null : pairId);
  };

  const handleColorOverride = (pairId: string, type: 'fg' | 'bg', color: string) => {
    if (pairId === '__reset') {
      setColorOverrides({});
      return;
    }
    setColorOverrides(prev => ({
      ...prev,
      [pairId]: { ...prev[pairId], [type]: color },
    }));
  };

  // Map accessibility pair colors back to palette swatch keys
  const PAIR_TO_SWATCH: Record<string, { fg?: SwatchKey; bg?: SwatchKey }> = {
    'text-bg': { fg: 'text', bg: 'background' },
    'text-surface': { fg: 'text', bg: 'surface' },
    'white-primary': { bg: 'primary' },
    'white-secondary': { bg: 'secondary' },
    'white-accent': { bg: 'accent' },
    'light-bg': { fg: 'textLight', bg: 'background' },
  };

  const saveUndo = () => {
    setUndoStack(prev => [...prev, { lockedColors: { ...lockedColors }, colorOverrides: { ...colorOverrides } }]);
  };

  const handleUndo = () => {
    setUndoStack(prev => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setLockedColors(last.lockedColors);
      setColorOverrides(last.colorOverrides);
      return prev.slice(0, -1);
    });
  };

  const handleApplyToPalette = (pairId: string) => {
    const override = colorOverrides[pairId];
    const mapping = PAIR_TO_SWATCH[pairId];
    if (!override || !mapping) return;

    saveUndo();

    setLockedColors(prev => {
      const next = { ...prev };
      if (override.fg && mapping.fg) next[mapping.fg] = override.fg;
      if (override.bg && mapping.bg) next[mapping.bg] = override.bg;
      return next;
    });

    setColorOverrides(prev => {
      const next = { ...prev };
      delete next[pairId];
      return next;
    });
  };

  const handleApplyAllToPalette = () => {
    saveUndo();

    const newLocks = { ...lockedColors };
    for (const [pairId, override] of Object.entries(colorOverrides)) {
      const mapping = PAIR_TO_SWATCH[pairId];
      if (!mapping) continue;
      if (override.fg && mapping.fg) newLocks[mapping.fg] = override.fg;
      if (override.bg && mapping.bg) newLocks[mapping.bg] = override.bg;
    }
    setLockedColors(newLocks);
    setColorOverrides({});
  };

  const rawPalette = generatePalette(baseColor, darkMode, gradientConfig);
  const palette = applyLocks(rawPalette, lockedColors);

  const handleToggleLock = (key: SwatchKey, hex: string) => {
    setLockedColors(prev => {
      if (prev[key]) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: hex };
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container max-w-6xl mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Palette className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-foreground">Storyline Color Theme Generator</h1>
              <p className="text-sm text-muted-foreground">Generate complete eLearning color systems from a single brand color</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setBaseColor('#06A5DB');
                setDarkMode(true);
                setGradientConfig({ enabled: false, angle: 135 });
                setLockedColors({});
                setColorOverrides({});
                setUndoStack([]);
                setHighlightedPair(null);
              }}
              className="text-xs px-3 py-1.5 rounded-md border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors flex items-center gap-1"
              title="Reset everything to defaults"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-muted-foreground" />
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
              <Moon className="w-4 h-4 text-muted-foreground" />
              <Label className="text-sm text-muted-foreground ml-1 hidden sm:inline">
                {darkMode ? 'Dark Slides' : 'Light Slides'}
              </Label>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Color Picker Section */}
        <section className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-display font-bold text-foreground mb-1">Choose Your Brand Color</h2>
          <p className="text-sm text-muted-foreground mb-4">Pick a primary color or enter a HEX code to generate your complete theme.</p>
          <ColorPicker color={baseColor} onChange={setBaseColor} />
        </section>

        {/* Gradient Options */}
        <section>
          <GradientCustomizer config={gradientConfig} onChange={setGradientConfig} />
        </section>

        {/* Palette */}
        <section>
          <PaletteDisplay
            palette={palette}
            lockedColors={lockedColors}
            onToggleLock={handleToggleLock}
            onClearLocks={() => setLockedColors({})}
          />
        </section>

        {/* Button States */}
        <section>
          <ButtonStatesDisplay palette={palette} baseColor={baseColor} darkMode={darkMode} />
        </section>

        {/* Two Column: Preview + Accessibility */}
        <div className="grid lg:grid-cols-2 gap-8">
          <section>
            <CoursePreview palette={palette} onColorClick={handleColorPairClick} highlightedPair={highlightedPair} />
            <div className="mt-4">
              <RefineWithAI
                palette={palette}
                baseColor={baseColor}
                darkMode={darkMode}
                onApplySuggestion={(colors) => {
                  setLockedColors(prev => ({ ...prev, ...colors }));
                }}
              />
            </div>
          </section>
          <div className="space-y-8">
            <section>
              <AccessibilityChecker palette={palette} highlightedPair={highlightedPair} onPairSelect={handleColorPairClick} onColorOverride={handleColorOverride} colorOverrides={colorOverrides} onApplyToPalette={handleApplyToPalette} onApplyAll={handleApplyAllToPalette} onUndo={undoStack.length > 0 ? handleUndo : undefined} />
            </section>
            <section>
              <ExportPanel palette={palette} />
            </section>
            <section>
              <SavedPalettes
                palette={palette}
                baseColor={baseColor}
                darkMode={darkMode}
                onLoadPalette={(colors, bc, dm) => {
                  setBaseColor(bc);
                  setDarkMode(dm);
                  setLockedColors(colors);
                }}
              />
            </section>
          </div>
        </div>
      </main>

      {/* UX Tip */}
      <UxTip />

      <footer className="border-t border-border py-6">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Bruce Mabasa
        </p>
      </footer>
    </div>
  );
};

export default Index;
