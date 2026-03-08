import { useState } from 'react';
import { generatePalette, GradientConfig } from '@/lib/colorEngine';
import { ColorPicker } from '@/components/ColorPicker';
import { PaletteDisplay } from '@/components/PaletteDisplay';
import { ButtonStatesDisplay } from '@/components/ButtonStatesDisplay';
import { AccessibilityChecker } from '@/components/AccessibilityChecker';
import { CoursePreview } from '@/components/CoursePreview';
import { ExportPanel } from '@/components/ExportPanel';
import { GradientCustomizer } from '@/components/GradientCustomizer';
import { Palette, Sun, Moon } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const Index = () => {
  const [baseColor, setBaseColor] = useState('#2563EB');
  const [darkMode, setDarkMode] = useState(false);
  const [gradientConfig, setGradientConfig] = useState<GradientConfig>({
    enabled: false,
    angle: 135,
  });

  const palette = generatePalette(baseColor, darkMode, gradientConfig);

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
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-muted-foreground" />
            <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            <Moon className="w-4 h-4 text-muted-foreground" />
            <Label className="text-sm text-muted-foreground ml-1 hidden sm:inline">
              {darkMode ? 'Dark Slides' : 'Light Slides'}
            </Label>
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
          <PaletteDisplay palette={palette} />
        </section>

        {/* Button States */}
        <section>
          <ButtonStatesDisplay palette={palette} />
        </section>

        {/* Two Column: Preview + Accessibility */}
        <div className="grid lg:grid-cols-2 gap-8">
          <section>
            <CoursePreview palette={palette} />
          </section>
          <div className="space-y-8">
            <section>
              <AccessibilityChecker palette={palette} />
            </section>
            <section>
              <ExportPanel palette={palette} />
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-6 mt-12">
        <p className="text-center text-xs text-muted-foreground mb-1">
          © {new Date().getFullYear()} Bruce Mabasa
        </p>
        <p className="text-left text-xs text-muted-foreground px-4 max-w-6xl mx-auto">
          Storyline Color Theme Generator — Designed for eLearning professionals
        </p>
      </footer>
    </div>
  );
};

export default Index;
