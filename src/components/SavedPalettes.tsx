import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { StorylinePalette } from '@/lib/colorEngine';
import { Bookmark, Trash2, Download, Loader2, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import type { Json } from '@/integrations/supabase/types';

interface SavedPalette {
  id: string;
  name: string;
  base_color: string;
  dark_mode: boolean;
  colors: Record<string, string>;
  created_at: string;
}

function getDeviceId(): string {
  let id = localStorage.getItem('storyline-device-id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('storyline-device-id', id);
  }
  return id;
}

interface Props {
  palette: StorylinePalette;
  baseColor: string;
  darkMode: boolean;
  onLoadPalette: (colors: Record<string, string>, baseColor: string, darkMode: boolean) => void;
}

export function SavedPalettes({ palette, baseColor, darkMode, onLoadPalette }: Props) {
  const [saved, setSaved] = useState<SavedPalette[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showNameInput, setShowNameInput] = useState(false);
  const [paletteName, setPaletteName] = useState('');

  const deviceId = getDeviceId();

  const fetchSaved = async () => {
    const { data, error } = await supabase
      .from('saved_palettes')
      .select('*')
      .eq('device_id', deviceId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Fetch error:', error);
    } else {
      setSaved((data || []).map(d => ({
        ...d,
        colors: d.colors as unknown as Record<string, string>,
      })));
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSaved();
  }, []);

  const handleSave = async () => {
    if (!paletteName.trim()) {
      toast.error('Please enter a palette name');
      return;
    }

    setSaving(true);
    const colors: Record<string, string> = {
      primary: palette.primary.hex,
      secondary: palette.secondary.hex,
      accent: palette.accent.hex,
      background: palette.background.hex,
      surface: palette.surface.hex,
      text: palette.text.hex,
      textLight: palette.textLight.hex,
    };

    const { error } = await supabase.from('saved_palettes').insert({
      name: paletteName.trim(),
      base_color: baseColor,
      dark_mode: darkMode,
      colors: colors as unknown as Json,
      device_id: deviceId,
    });

    if (error) {
      toast.error('Failed to save palette');
      console.error(error);
    } else {
      toast.success(`Saved "${paletteName.trim()}"`);
      setPaletteName('');
      setShowNameInput(false);
      fetchSaved();
    }
    setSaving(false);
  };

  const handleDelete = async (id: string, name: string) => {
    const { error } = await supabase
      .from('saved_palettes')
      .delete()
      .eq('id', id)
      .eq('device_id', deviceId);

    if (error) {
      toast.error('Failed to delete');
    } else {
      toast.success(`Deleted "${name}"`);
      setSaved(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleLoad = (p: SavedPalette) => {
    onLoadPalette(p.colors, p.base_color, p.dark_mode);
    toast.success(`Loaded "${p.name}"`);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-display font-bold text-foreground flex items-center gap-2">
          <Bookmark className="w-5 h-5" /> Saved Palettes
        </h2>
        {!showNameInput ? (
          <button
            onClick={() => setShowNameInput(true)}
            className="text-xs font-medium px-3 py-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors flex items-center gap-1"
          >
            <Pencil className="w-3 h-3" /> Save Current
          </button>
        ) : null}
      </div>

      {showNameInput && (
        <div className="bg-card border border-border rounded-lg p-4 mb-4 space-y-3 animate-fade-in">
          <label className="text-sm text-card-foreground font-medium">Name your palette</label>
          <input
            type="text"
            value={paletteName}
            onChange={(e) => setPaletteName(e.target.value)}
            placeholder="e.g. Corporate Blue, Warm Learning..."
            className="w-full px-3 py-2 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
          />
          <div className="flex items-center gap-2">
            {/* Preview swatches */}
            <div className="flex gap-1 flex-1">
              {[palette.primary.hex, palette.secondary.hex, palette.accent.hex, palette.background.hex, palette.surface.hex].map((hex, i) => (
                <div key={i} className="w-6 h-6 rounded border border-border" style={{ backgroundColor: hex }} />
              ))}
            </div>
            <button
              onClick={() => { setShowNameInput(false); setPaletteName(''); }}
              className="text-xs px-3 py-1.5 rounded-md text-muted-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving || !paletteName.trim()}
              className="text-xs font-medium px-4 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-1"
            >
              {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Bookmark className="w-3 h-3" />}
              Save
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-8 text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin mr-2" /> Loading...
        </div>
      ) : saved.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-6 text-center">
          <p className="text-sm text-muted-foreground">No saved palettes yet. Save your current palette to access it later!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {saved.map((p) => (
            <div
              key={p.id}
              className="bg-card border border-border rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:shadow-md transition-all group"
              onClick={() => handleLoad(p)}
            >
              <div className="flex gap-1">
                {Object.values(p.colors).slice(0, 5).map((hex, i) => (
                  <div key={i} className="w-5 h-5 rounded border border-border" style={{ backgroundColor: hex as string }} />
                ))}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-card-foreground truncate">{p.name}</p>
                <p className="text-[10px] text-muted-foreground">
                  {p.dark_mode ? '🌙 Dark' : '☀️ Light'} · {p.base_color}
                </p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => { e.stopPropagation(); handleLoad(p); }}
                  className="p-1.5 rounded-md hover:bg-muted transition-colors"
                  title="Load palette"
                >
                  <Download className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(p.id, p.name); }}
                  className="p-1.5 rounded-md hover:bg-destructive/10 transition-colors"
                  title="Delete palette"
                >
                  <Trash2 className="w-3.5 h-3.5 text-destructive" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
