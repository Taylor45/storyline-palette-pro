import { StorylinePalette, hexToHSL } from '@/lib/colorEngine';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';

function textColorFor(bgHex: string): string {
  const { l } = hexToHSL(bgHex);
  return l < 50 ? '#FFFFFF' : '#1a1a2e';
}

export function CoursePreview({ palette }: { palette: StorylinePalette }) {
  return (
    <div>
      <h2 className="text-lg font-display font-bold text-foreground mb-4">Live Course Preview</h2>
      <div
        className="rounded-lg border border-border overflow-hidden shadow-lg animate-fade-in"
        style={{ backgroundColor: palette.background.hex }}
      >
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between" style={{ backgroundColor: palette.primary.hex }}>
          <span className="text-sm font-semibold" style={{ color: '#FFFFFF' }}>Module 1: Introduction</span>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accent.hex }} />
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.8)' }}>Slide 3 of 12</span>
          </div>
        </div>

        {/* Progress */}
        <div className="h-1.5" style={{ backgroundColor: palette.progressTrack }}>
          <div className="h-full w-1/4 rounded-r-full transition-all" style={{ backgroundColor: palette.progressBar }} />
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-bold font-display" style={{ color: palette.text.hex }}>
            What is Instructional Design?
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: palette.textLight.hex }}>
            Instructional design is the systematic process of creating educational experiences that make learning more efficient, effective, and engaging.
          </p>

          {/* Card */}
          <div className="rounded-lg p-4 border" style={{ backgroundColor: palette.surface.hex, borderColor: palette.secondary.hex }}>
            <p className="text-xs font-semibold mb-2" style={{ color: palette.primary.hex }}>💡 Key Concept</p>
            <p className="text-sm" style={{ color: palette.text.hex }}>
              The ADDIE model (Analyze, Design, Develop, Implement, Evaluate) is one of the most widely used frameworks.
            </p>
          </div>

          {/* Knowledge Check */}
          <div className="rounded-lg p-4 border" style={{ borderColor: palette.accent.hex, backgroundColor: `${palette.accent.hex}10` }}>
            <p className="text-xs font-semibold mb-3" style={{ color: palette.accent.hex }}>Knowledge Check</p>
            <div className="space-y-2">
              {['Analyze', 'Design', 'Review'].map((opt, i) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <div
                    className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: i === 1 ? palette.primary.hex : palette.textLight.hex }}
                  >
                    {i === 1 && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.primary.hex }} />}
                  </div>
                  <span className="text-sm" style={{ color: palette.text.hex }}>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-6 py-4 flex items-center justify-between border-t" style={{ borderColor: palette.secondary.hex }}>
          <button
            className="px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1"
            style={{ backgroundColor: palette.navPrev.default, color: textColorFor(palette.navPrev.default) }}
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <button
            className="px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1"
            style={{ backgroundColor: palette.navSubmit.default, color: '#fff' }}
          >
            <Send className="w-3.5 h-3.5" /> Submit
          </button>
          <button
            className="px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1"
            style={{ backgroundColor: palette.navNext.default, color: '#fff' }}
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
