import { GradientConfig } from '@/lib/colorEngine';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Paintbrush } from 'lucide-react';

interface Props {
  config: GradientConfig;
  onChange: (config: GradientConfig) => void;
}

export function GradientCustomizer({ config, onChange }: Props) {
  const update = (partial: Partial<GradientConfig>) => onChange({ ...config, ...partial });

  return (
    <div className="bg-card border border-border rounded-lg p-5 space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Paintbrush className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-display font-bold text-foreground">Gradient Buttons</h3>
        </div>
        <div className="flex items-center gap-2">
          <Label className="text-xs text-muted-foreground">{config.enabled ? 'On' : 'Off'}</Label>
          <Switch checked={config.enabled} onCheckedChange={(enabled) => update({ enabled })} />
        </div>
      </div>

      {config.enabled && (
        <div className="space-y-4 pt-2">
          {/* Angle */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Angle: {config.angle}°</Label>
            <Slider
              value={[config.angle]}
              onValueChange={([angle]) => update({ angle })}
              min={0}
              max={360}
              step={15}
              className="w-full"
            />
          </div>

          {/* Custom colors */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">From Color (optional)</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.customFrom || '#2563EB'}
                  onChange={(e) => update({ customFrom: e.target.value })}
                  className="w-8 h-8 rounded cursor-pointer border border-border"
                />
                <input
                  type="text"
                  value={config.customFrom || ''}
                  placeholder="Auto"
                  onChange={(e) => update({ customFrom: e.target.value || undefined })}
                  className="flex-1 text-xs font-mono bg-muted border border-border rounded px-2 py-1.5 text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">To Color (optional)</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.customTo || '#7C3AED'}
                  onChange={(e) => update({ customTo: e.target.value })}
                  className="w-8 h-8 rounded cursor-pointer border border-border"
                />
                <input
                  type="text"
                  value={config.customTo || ''}
                  placeholder="Auto"
                  onChange={(e) => update({ customTo: e.target.value || undefined })}
                  className="flex-1 text-xs font-mono bg-muted border border-border rounded px-2 py-1.5 text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </div>

          {/* Preview swatch */}
          {(config.customFrom || config.customTo) && (
            <div
              className="h-10 rounded-md shadow-sm"
              style={{
                background: `linear-gradient(${config.angle}deg, ${config.customFrom || '#2563EB'}, ${config.customTo || '#7C3AED'})`,
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
