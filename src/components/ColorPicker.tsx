import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Pipette } from 'lucide-react';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
}

const PRESETS = ['#2563EB', '#7C3AED', '#059669', '#DC2626', '#D97706', '#0891B2', '#4F46E5', '#BE185D'];

export function ColorPicker({ color, onChange }: ColorPickerProps) {
  const [hexInput, setHexInput] = useState(color);

  const handleHexChange = (val: string) => {
    setHexInput(val);
    if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
      onChange(val);
    }
  };

  const handleNativeChange = (val: string) => {
    setHexInput(val.toUpperCase());
    onChange(val.toUpperCase());
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            type="color"
            value={color}
            onChange={e => handleNativeChange(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div
            className="w-14 h-14 rounded-lg border-2 border-border shadow-md cursor-pointer flex items-center justify-center"
            style={{ backgroundColor: color }}
          >
            <Pipette className="w-5 h-5 opacity-50" style={{ color: '#fff', mixBlendMode: 'difference' }} />
          </div>
        </div>
        <div className="flex-1">
          <label className="text-xs font-medium text-muted-foreground mb-1 block">HEX Code</label>
          <Input
            value={hexInput}
            onChange={e => handleHexChange(e.target.value.toUpperCase())}
            placeholder="#2563EB"
            className="font-mono text-sm"
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Quick Presets</label>
        <div className="flex gap-2 flex-wrap">
          {PRESETS.map(p => (
            <button
              key={p}
              onClick={() => { onChange(p); setHexInput(p); }}
              className="w-8 h-8 rounded-md border border-border shadow-sm hover:scale-110 transition-transform"
              style={{ backgroundColor: p }}
              title={p}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
