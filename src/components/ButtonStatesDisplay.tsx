import { useState } from 'react';
import { ButtonStates, generateCustomButtonStates, getButtonPurposes } from '@/lib/colorEngine';
import { Plus, X } from 'lucide-react';

interface CustomButton {
  name: string;
  purpose: string;
  states: ButtonStates;
}

function StateRow({ label, states, onRemove }: { label: string; states: ButtonStates; onRemove?: () => void }) {
  const stateNames = ['default', 'hover', 'pressed', 'disabled'] as const;
  const hasGradient = !!states.gradient;

  const gradientMap = {
    default: states.gradient,
    hover: states.gradientHover,
    pressed: states.gradientPressed,
    disabled: states.gradientDisabled,
  } as const;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-display font-semibold text-card-foreground">{label}</p>
        {onRemove && (
          <button
            onClick={onRemove}
            className="p-1 rounded hover:bg-destructive/10 transition-colors"
            title="Remove button"
          >
            <X className="w-3.5 h-3.5 text-destructive" />
          </button>
        )}
      </div>
      <div className="flex gap-2">
        {stateNames.map(s => {
          const grad = hasGradient ? gradientMap[s] : undefined;
          return (
            <div key={s} className="flex-1 text-center">
              <div
                className="h-10 rounded-md flex items-center justify-center text-xs font-medium shadow-sm"
                style={{
                  background: grad ? grad.css : states[s],
                  color: '#fff',
                  opacity: s === 'disabled' ? 0.6 : 1,
                }}
              >
                {label.split(' ')[0]}
              </div>
              <p className="text-[10px] text-muted-foreground mt-1 capitalize">{s}</p>
              {grad ? (
                <p className="text-[10px] font-mono text-muted-foreground">{grad.from} → {grad.to}</p>
              ) : (
                <p className="text-[10px] font-mono text-muted-foreground">{states[s]}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface Props {
  palette: { navNext: ButtonStates; navPrev: ButtonStates; navSubmit: ButtonStates };
  baseColor: string;
  darkMode: boolean;
}

export function ButtonStatesDisplay({ palette, baseColor, darkMode }: Props) {
  const [customButtons, setCustomButtons] = useState<CustomButton[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPurpose, setNewPurpose] = useState('primary');

  const purposes = getButtonPurposes();

  const handleAdd = () => {
    if (!newName.trim()) return;
    const states = generateCustomButtonStates(baseColor, newPurpose, darkMode);
    setCustomButtons(prev => [...prev, { name: newName.trim(), purpose: newPurpose, states }]);
    setNewName('');
    setNewPurpose('primary');
    setShowAdd(false);
  };

  const handleRemove = (index: number) => {
    setCustomButtons(prev => prev.filter((_, i) => i !== index));
  };

  // Regenerate custom button states when baseColor or darkMode changes
  const displayButtons = customButtons.map(b => ({
    ...b,
    states: generateCustomButtonStates(baseColor, b.purpose, darkMode),
  }));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-display font-bold text-foreground">Button States</h2>
        <button
          onClick={() => setShowAdd(true)}
          className="text-xs font-medium px-3 py-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors flex items-center gap-1"
        >
          <Plus className="w-3 h-3" /> Add Button
        </button>
      </div>

      {showAdd && (
        <div className="bg-card border border-border rounded-lg p-4 mb-4 space-y-3 animate-fade-in">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Button Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Start Quiz, Download..."
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                autoFocus
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Purpose</label>
              <select
                value={newPurpose}
                onChange={(e) => setNewPurpose(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary capitalize"
              >
                {purposes.map(p => (
                  <option key={p} value={p} className="capitalize">{p}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Live preview of the purpose */}
          {newName.trim() && (
            <div className="flex gap-2">
              {(['default', 'hover', 'pressed', 'disabled'] as const).map(s => {
                const preview = generateCustomButtonStates(baseColor, newPurpose, darkMode);
                return (
                  <div key={s} className="flex-1 text-center">
                    <div
                      className="h-8 rounded-md flex items-center justify-center text-[10px] font-medium"
                      style={{
                        backgroundColor: preview[s],
                        color: '#fff',
                        opacity: s === 'disabled' ? 0.6 : 1,
                      }}
                    >
                      {newName.trim().split(' ')[0]}
                    </div>
                    <p className="text-[9px] text-muted-foreground mt-0.5 capitalize">{s}</p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              onClick={() => { setShowAdd(false); setNewName(''); }}
              className="text-xs px-3 py-1.5 rounded-md text-muted-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!newName.trim()}
              className="text-xs font-medium px-4 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-all disabled:opacity-50"
            >
              Add Button
            </button>
          </div>
        </div>
      )}

      <div className="space-y-5 bg-card border border-border rounded-lg p-5">
        <StateRow label="Next Button" states={palette.navNext} />
        <StateRow label="Previous Button" states={palette.navPrev} />
        <StateRow label="Submit Button" states={palette.navSubmit} />
        {displayButtons.map((b, i) => (
          <StateRow
            key={`${b.name}-${i}`}
            label={`${b.name} Button`}
            states={b.states}
            onRemove={() => handleRemove(i)}
          />
        ))}
      </div>
    </div>
  );
}
