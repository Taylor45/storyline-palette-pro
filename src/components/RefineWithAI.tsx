import { useState } from 'react';
import { StorylinePalette } from '@/lib/colorEngine';
import { Sparkles, Loader2, Check } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface PaletteSuggestion {
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textLight: string;
  };
}

interface Props {
  palette: StorylinePalette;
  baseColor: string;
  darkMode: boolean;
  onApplySuggestion: (colors: Record<string, string>) => void;
}

export function RefineWithAI({ palette, baseColor, darkMode, onApplySuggestion }: Props) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<PaletteSuggestion[]>([]);
  const [appliedIndex, setAppliedIndex] = useState<number | null>(null);

  const handleRefine = async () => {
    setLoading(true);
    setSuggestions([]);
    setAppliedIndex(null);

    try {
      const { data, error } = await supabase.functions.invoke('refine-palette', {
        body: {
          baseColor,
          darkMode,
          currentPalette: {
            primary: palette.primary.hex,
            secondary: palette.secondary.hex,
            accent: palette.accent.hex,
            background: palette.background.hex,
            surface: palette.surface.hex,
            text: palette.text.hex,
            textLight: palette.textLight.hex,
          },
        },
      });

      if (error) throw error;

      if (data?.error) {
        toast.error(data.error);
        return;
      }

      const sug = data?.suggestions || data;
      if (Array.isArray(sug)) {
        setSuggestions(sug);
      } else if (sug?.suggestions) {
        setSuggestions(sug.suggestions);
      } else {
        throw new Error('Unexpected response format');
      }

      toast.success('AI generated 3 palette suggestions!');
    } catch (err: any) {
      console.error('Refine error:', err);
      toast.error(err.message || 'Failed to generate suggestions');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = (suggestion: PaletteSuggestion, index: number) => {
    onApplySuggestion(suggestion.colors);
    setAppliedIndex(index);
    toast.success(`Applied "${suggestion.name}" palette`);
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleRefine}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          background: `linear-gradient(135deg, ${palette.primary.hex}, ${palette.accent.hex})`,
          color: '#fff',
        }}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Generating AI Suggestions...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" /> Refine Color Palette with AI
          </>
        )}
      </button>

      {suggestions.length > 0 && (
        <div className="space-y-3 animate-fade-in">
          <p className="text-xs text-muted-foreground">Click a suggestion to apply it to your palette:</p>
          {suggestions.map((s, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md"
              style={{
                borderColor: appliedIndex === i ? palette.primary.hex : undefined,
                boxShadow: appliedIndex === i ? `0 0 0 2px ${palette.primary.hex}40` : undefined,
              }}
              onClick={() => handleApply(s, i)}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-card-foreground">{s.name}</span>
                {appliedIndex === i && <Check className="w-4 h-4 text-success" />}
              </div>
              <p className="text-xs text-muted-foreground mb-3">{s.description}</p>
              <div className="flex gap-1.5">
                {Object.entries(s.colors).map(([key, hex]) => (
                  <div key={key} className="flex flex-col items-center gap-1">
                    <div
                      className="w-8 h-8 rounded-md border border-border"
                      style={{ backgroundColor: hex }}
                      title={`${key}: ${hex}`}
                    />
                    <span className="text-[9px] text-muted-foreground truncate w-8 text-center">{key}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
