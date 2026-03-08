import { ButtonStates, hexToHSL } from '@/lib/colorEngine';

function textColorFor(bgHex: string): string {
  const { l } = hexToHSL(bgHex);
  return l < 50 ? '#FFFFFF' : '#1a1a2e';
}

function StateRow({ label, states }: { label: string; states: ButtonStates }) {
  const stateNames = ['default', 'hover', 'pressed', 'disabled'] as const;
  return (
    <div className="animate-fade-in">
      <p className="text-sm font-display font-semibold text-card-foreground mb-2">{label}</p>
      <div className="flex gap-2">
        {stateNames.map(s => (
          <div key={s} className="flex-1 text-center">
            <div
              className="h-10 rounded-md flex items-center justify-center text-xs font-medium shadow-sm"
              style={{
                backgroundColor: states[s],
                color: textColorFor(states[s]),
                opacity: s === 'disabled' ? 0.6 : 1,
              }}
            >
              {label.split(' ')[0]}
            </div>
            <p className="text-[10px] text-muted-foreground mt-1 capitalize">{s}</p>
            <p className="text-[10px] font-mono text-muted-foreground">{states[s]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ButtonStatesDisplay({ palette }: { palette: { navNext: ButtonStates; navPrev: ButtonStates; navSubmit: ButtonStates } }) {
  return (
    <div>
      <h2 className="text-lg font-display font-bold text-foreground mb-4">Button States</h2>
      <div className="space-y-5 bg-card border border-border rounded-lg p-5">
        <StateRow label="Next Button" states={palette.navNext} />
        <StateRow label="Previous Button" states={palette.navPrev} />
        <StateRow label="Submit Button" states={palette.navSubmit} />
      </div>
    </div>
  );
}
