import { StorylinePalette } from '@/lib/colorEngine';
import { ChevronLeft, ChevronRight, Send, BookOpen, Lightbulb, Target, Award, Brain, Puzzle } from 'lucide-react';

function btnStyle(states: { default: string; gradient?: { css: string } }) {
  const bg = states.gradient ? states.gradient.css : states.default;
  return { background: bg, color: '#fff' };
}

const modules = [
  { title: 'Understanding Core Concepts', icon: Brain },
  { title: 'Effective Strategies', icon: Target },
  { title: 'Refining Outputs', icon: Puzzle },
  { title: 'Applying Best Practices', icon: Award },
];

export function CoursePreview({ palette }: { palette: StorylinePalette }) {
  return (
    <div>
      <h2 className="text-lg font-display font-bold text-foreground mb-4">Live Course Preview</h2>
      <div
        className="rounded-lg border border-border overflow-hidden shadow-lg animate-fade-in"
        style={{ backgroundColor: palette.background.hex }}
      >
        {/* Header with gradient */}
        <div
          className="px-6 py-5 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${palette.primary.hex}, ${palette.accent.hex})`,
          }}
        >
          <div className="relative z-10">
            <h3 className="text-lg font-bold font-display" style={{ color: '#fff' }}>
              Summary
            </h3>
          </div>
          {/* Decorative circle */}
          <div
            className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-20"
            style={{ backgroundColor: '#fff' }}
          />
        </div>

        {/* Progress */}
        <div className="h-1" style={{ backgroundColor: palette.progressTrack }}>
          <div className="h-full w-full rounded-r-full transition-all" style={{ backgroundColor: palette.progressBar }} />
        </div>

        {/* Content area */}
        <div className="p-5 space-y-4">
          {/* Description */}
          <p className="text-xs leading-relaxed" style={{ color: palette.text.hex }}>
            This course explored key concepts and practical skills, demonstrating how effective strategies support high-quality, learner-centered instructional design.
          </p>

          {/* Module cards - 2x2 grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {modules.map(({ title, icon: Icon }) => (
              <div
                key={title}
                className="rounded-lg p-3 flex items-center gap-3"
                style={{ backgroundColor: palette.primary.hex }}
              >
                <div className="flex-1">
                  <p className="text-[10px] font-semibold leading-tight" style={{ color: '#fff' }}>
                    {title}
                  </p>
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2"
                  style={{ borderColor: 'rgba(255,255,255,0.4)', backgroundColor: 'rgba(255,255,255,0.15)' }}
                >
                  <Icon className="w-4 h-4" style={{ color: '#fff' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Knowledge check */}
          <div
            className="rounded-lg p-3 border"
            style={{ borderColor: palette.accent.hex, backgroundColor: `${palette.accent.hex}08` }}
          >
            <div className="flex items-center gap-1.5 mb-2">
              <Lightbulb className="w-3 h-3" style={{ color: palette.accent.hex }} />
              <p className="text-[10px] font-semibold" style={{ color: palette.accent.hex }}>Knowledge Check</p>
            </div>
            <p className="text-[10px] mb-2" style={{ color: palette.text.hex }}>
              Which phase comes first in the ADDIE model?
            </p>
            <div className="space-y-1.5">
              {['Analyze', 'Design', 'Develop'].map((opt, i) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <div
                    className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0"
                    style={{ borderColor: i === 0 ? palette.primary.hex : palette.textLight.hex }}
                  >
                    {i === 0 && <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: palette.primary.hex }} />}
                  </div>
                  <span className="text-[10px]" style={{ color: palette.text.hex }}>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom navigation bar */}
        <div
          className="px-5 py-3 flex items-center justify-between"
          style={{ backgroundColor: palette.primary.hex }}
        >
          <button
            className="px-3 py-1.5 rounded text-[10px] font-semibold flex items-center gap-1"
            style={btnStyle(palette.navPrev)}
          >
            <ChevronLeft className="w-3 h-3" /> Previous
          </button>
          <button
            className="px-3 py-1.5 rounded text-[10px] font-semibold flex items-center gap-1"
            style={btnStyle(palette.navSubmit)}
          >
            <Send className="w-2.5 h-2.5" /> Submit
          </button>
          <button
            className="px-3 py-1.5 rounded text-[10px] font-semibold flex items-center gap-1"
            style={btnStyle(palette.navNext)}
          >
            Next <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
