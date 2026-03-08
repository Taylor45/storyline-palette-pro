import { useState } from 'react';
import { StorylinePalette } from '@/lib/colorEngine';
import { ChevronLeft, ChevronRight, Send, CheckCircle, BookOpen, Brain, PenLine, Award } from 'lucide-react';

function btnStyle(
  states: { default: string; hover: string; pressed: string; disabled: string; gradient?: { css: string }; gradientHover?: { css: string }; gradientPressed?: { css: string } },
  variant: 'default' | 'hover' | 'pressed' | 'disabled' = 'default',
  forceWhite = true
) {
  const bgMap = {
    default: states.gradient?.css || states.default,
    hover: states.gradientHover?.css || states.hover,
    pressed: states.gradientPressed?.css || states.pressed,
    disabled: states.disabled,
  };
  return {
    background: bgMap[variant],
    color: forceWhite ? '#fff' : undefined,
    opacity: variant === 'disabled' ? 0.5 : 1,
    cursor: variant === 'disabled' ? 'not-allowed' : 'pointer',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
  };
}

interface SlideProps {
  palette: StorylinePalette;
  onSubmit: () => void;
  onColorClick?: (pairId: string) => void;
  highlightedPair?: string | null;
}

// Slide 1: Content with Key Concept card
function Slide1({ palette }: SlideProps) {
  return (
    <div className="p-8 space-y-5">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm" style={{ backgroundColor: `${palette.primary.hex}15` }}>
          <BookOpen className="w-5 h-5" style={{ color: palette.primary.hex }} />
        </div>
        <div>
          <h3 className="text-xl font-bold font-display leading-tight" style={{ color: palette.text.hex }}>
            What is Instructional Design?
          </h3>
          <p className="text-xs mt-0.5" style={{ color: palette.textLight.hex }}>Foundations & Core Concepts</p>
        </div>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: palette.textLight.hex }}>
        Instructional design is the systematic process of creating educational experiences that make learning more efficient, effective, and engaging.
      </p>
      <div
        className="rounded-xl p-5 border shadow-sm"
        style={{
          backgroundColor: palette.surface.hex,
          borderColor: `${palette.primary.hex}25`,
          boxShadow: `0 2px 12px ${palette.primary.hex}08`,
        }}
      >
        <div className="flex items-center gap-2 mb-2.5">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: `${palette.primary.hex}15` }}>
            <span className="text-xs">💡</span>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: palette.primary.hex }}>Key Concept</p>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: palette.text.hex }}>
          The ADDIE model (Analyze, Design, Develop, Implement, Evaluate) is one of the most widely used frameworks.
        </p>
      </div>
      <div
        className="rounded-xl p-5 border"
        style={{
          backgroundColor: `${palette.accent.hex}08`,
          borderColor: `${palette.accent.hex}20`,
        }}
      >
        <div className="flex items-center gap-2 mb-2.5">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: `${palette.accent.hex}18` }}>
            <span className="text-xs">📌</span>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: palette.accent.hex }}>Remember</p>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: palette.text.hex }}>
          Good instructional design always starts with understanding your learners' needs.
        </p>
      </div>
    </div>
  );
}

// Slide 2: Knowledge Check with radio buttons
function Slide2({ palette, onSubmit }: SlideProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const options = ['Analyze', 'Design', 'Review', 'Memorize'];

  return (
    <div className="p-8 space-y-5">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm" style={{ backgroundColor: `${palette.accent.hex}15` }}>
          <Brain className="w-5 h-5" style={{ color: palette.accent.hex }} />
        </div>
        <div>
          <h3 className="text-xl font-bold font-display leading-tight" style={{ color: palette.text.hex }}>
            Knowledge Check
          </h3>
          <p className="text-xs mt-0.5" style={{ color: palette.textLight.hex }}>Test your understanding</p>
        </div>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: palette.textLight.hex }}>
        Which of the following is the first step in the ADDIE model?
      </p>
      <div className="space-y-2.5">
        {options.map((opt, i) => (
          <label
            key={opt}
            className="flex items-center gap-3 cursor-pointer p-3.5 rounded-xl border transition-all"
            style={{
              backgroundColor: selected === i ? `${palette.primary.hex}10` : palette.surface.hex,
              borderColor: selected === i ? `${palette.primary.hex}50` : `${palette.secondary.hex}80`,
              boxShadow: selected === i ? `0 0 0 1px ${palette.primary.hex}30` : 'none',
            }}
            onClick={() => setSelected(i)}
          >
            <div
              className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
              style={{ borderColor: selected === i ? palette.primary.hex : palette.textLight.hex }}
            >
              {selected === i && (
                <div className="w-2.5 h-2.5 rounded-full transition-transform" style={{ backgroundColor: palette.primary.hex }} />
              )}
            </div>
            <span className="text-sm font-medium" style={{ color: palette.text.hex }}>{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

// Slide 3: Text input / free response
function Slide3({ palette, onSubmit }: SlideProps) {
  const [answer, setAnswer] = useState('');

  return (
    <div className="p-8 space-y-5">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm" style={{ backgroundColor: `${palette.primary.hex}15` }}>
          <PenLine className="w-5 h-5" style={{ color: palette.primary.hex }} />
        </div>
        <div>
          <h3 className="text-xl font-bold font-display leading-tight" style={{ color: palette.text.hex }}>
            Reflection Activity
          </h3>
          <p className="text-xs mt-0.5" style={{ color: palette.textLight.hex }}>Share your thoughts</p>
        </div>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: palette.textLight.hex }}>
        In your own words, explain why learner analysis is important before designing a course.
      </p>
      <div className="space-y-3">
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer here..."
          rows={4}
          className="w-full rounded-xl border p-4 text-sm resize-none focus:outline-none focus:ring-2 transition-all shadow-sm"
          style={{
            backgroundColor: palette.surface.hex,
            borderColor: `${palette.secondary.hex}80`,
            color: palette.text.hex,
            // @ts-ignore
            '--tw-ring-color': palette.primary.hex,
          }}
        />
        <div className="flex items-center justify-between">
          <p className="text-xs" style={{ color: palette.textLight.hex }}>
            {answer.length > 0 ? `${answer.length} characters` : 'Start typing to begin...'}
          </p>
          {answer.length > 0 && (
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: palette.accent.hex }} />
              <span className="text-xs font-medium" style={{ color: palette.accent.hex }}>Draft saved</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Submit success modal
function SubmitModal({ palette, onClose }: { palette: StorylinePalette; onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center backdrop-blur-sm" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
      <div
        className="rounded-2xl p-8 mx-4 max-w-sm w-full shadow-2xl animate-fade-in text-center space-y-5"
        style={{ backgroundColor: palette.surface.hex }}
      >
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${palette.accent.hex}15`, boxShadow: `0 8px 32px ${palette.accent.hex}20` }}>
            <Award className="w-10 h-10" style={{ color: palette.accent.hex }} />
          </div>
        </div>
        <div>
          <h4 className="text-lg font-bold font-display mb-1.5" style={{ color: palette.text.hex }}>
            Well Done! 🎉
          </h4>
          <p className="text-sm leading-relaxed" style={{ color: palette.textLight.hex }}>
            Your answers have been recorded. Great job completing this module!
          </p>
        </div>
        <button
          onClick={onClose}
          className="px-8 py-3 rounded-xl text-sm font-bold transition-all hover:opacity-90 shadow-md"
          style={{ background: palette.navNext.gradient?.css || palette.primary.hex, color: '#fff', boxShadow: `0 4px 14px ${palette.primary.hex}40` }}
        >
          Continue Learning →
        </button>
      </div>
    </div>
  );
}

interface CoursePreviewProps {
  palette: StorylinePalette;
  onColorClick?: (pairId: string) => void;
  highlightedPair?: string | null;
}

export function CoursePreview({ palette, onColorClick, highlightedPair }: CoursePreviewProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showSubmit, setShowSubmit] = useState(false);
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null);
  const [pressedBtn, setPressedBtn] = useState<string | null>(null);
  const totalSlides = 3;

  const slideNames = ['Introduction', 'Knowledge Check', 'Reflection'];
  const slideIcons = [BookOpen, Brain, PenLine];

  const getBtnVariant = (name: string): 'default' | 'hover' | 'pressed' | 'disabled' => {
    if (pressedBtn === name) return 'pressed';
    if (hoveredBtn === name) return 'hover';
    return 'default';
  };

  const goNext = () => {
    if (currentSlide < totalSlides - 1) setCurrentSlide(currentSlide + 1);
  };

  const goPrev = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  const handleSubmit = () => {
    setShowSubmit(true);
  };

  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div>
      <h2 className="text-lg font-display font-bold text-foreground mb-4">Live Course Preview</h2>
      <div
        className="rounded-2xl border border-border overflow-hidden animate-fade-in relative"
        style={{
          backgroundColor: palette.background.hex,
          boxShadow: `0 4px 24px -4px ${palette.primary.hex}15, 0 12px 40px -8px rgba(0,0,0,0.12)`,
        }}
      >
        {/* Submit Modal */}
        {showSubmit && <SubmitModal palette={palette} onClose={() => setShowSubmit(false)} />}

        {/* Header */}
        <div
          className="px-6 py-4 flex items-center justify-between cursor-pointer transition-all hover:brightness-110"
          style={{
            background: palette.navNext.gradient?.css || palette.primary.hex,
            ...(highlightedPair === 'white-primary' ? { outline: '2px solid', outlineColor: palette.accent.hex, outlineOffset: '-2px' } : {}),
          }}
          onClick={() => onColorClick?.('white-primary')}
          title="Click to check: Light Text on Primary"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold block" style={{ color: '#FFFFFF' }}>
                Module 1: {slideNames[currentSlide]}
              </span>
              <span className="text-[10px] opacity-70" style={{ color: '#FFFFFF' }}>
                Instructional Design Fundamentals
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}>
            <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.9)' }}>
              {currentSlide + 1}/{totalSlides}
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="h-1" style={{ backgroundColor: palette.progressTrack }}>
          <div
            className="h-full rounded-r-full transition-all duration-500 ease-out"
            style={{ backgroundColor: palette.progressBar, width: `${progress}%` }}
          />
        </div>

        {/* Slide Navigation Tabs */}
        <div className="flex border-b px-2 pt-2" style={{ borderColor: `${palette.secondary.hex}60` }}>
          {slideNames.map((name, i) => {
            const Icon = slideIcons[i];
            return (
              <button
                key={name}
                onClick={() => setCurrentSlide(i)}
                className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-t-lg transition-all relative"
                style={{
                  color: i === currentSlide ? palette.primary.hex : palette.textLight.hex,
                  backgroundColor: i === currentSlide ? `${palette.primary.hex}08` : 'transparent',
                }}
              >
                <Icon className="w-3 h-3" />
                {name}
                {i === currentSlide && (
                  <div className="absolute bottom-0 left-2 right-2 h-0.5 rounded-t-full" style={{ backgroundColor: palette.primary.hex }} />
                )}
              </button>
            );
          })}
        </div>

        {/* Slide Content */}
        <div className="min-h-[320px]">
          {currentSlide === 0 && <Slide1 palette={palette} onSubmit={handleSubmit} onColorClick={onColorClick} highlightedPair={highlightedPair} />}
          {currentSlide === 1 && <Slide2 palette={palette} onSubmit={handleSubmit} onColorClick={onColorClick} highlightedPair={highlightedPair} />}
          {currentSlide === 2 && <Slide3 palette={palette} onSubmit={handleSubmit} onColorClick={onColorClick} highlightedPair={highlightedPair} />}
        </div>

        {/* Navigation */}
        <div className="px-6 py-4 flex items-center justify-between border-t" style={{ borderColor: `${palette.secondary.hex}60`, backgroundColor: `${palette.surface.hex}80` }}>
          <button
            className="px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-sm"
            style={btnStyle(palette.navPrev, currentSlide === 0 ? 'disabled' : getBtnVariant('prev'))}
            disabled={currentSlide === 0}
            onClick={goPrev}
            onMouseEnter={() => setHoveredBtn('prev')}
            onMouseLeave={() => { setHoveredBtn(null); setPressedBtn(null); }}
            onMouseDown={() => setPressedBtn('prev')}
            onMouseUp={() => setPressedBtn(null)}
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <button
            className="px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-sm"
            style={btnStyle(palette.navSubmit, getBtnVariant('submit'))}
            onClick={handleSubmit}
            onMouseEnter={() => setHoveredBtn('submit')}
            onMouseLeave={() => { setHoveredBtn(null); setPressedBtn(null); }}
            onMouseDown={() => setPressedBtn('submit')}
            onMouseUp={() => setPressedBtn(null)}
          >
            <Send className="w-3.5 h-3.5" /> Submit
          </button>
          <button
            className="px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-sm"
            style={btnStyle(palette.navNext, currentSlide === totalSlides - 1 ? 'disabled' : getBtnVariant('next'))}
            disabled={currentSlide === totalSlides - 1}
            onClick={goNext}
            onMouseEnter={() => setHoveredBtn('next')}
            onMouseLeave={() => { setHoveredBtn(null); setPressedBtn(null); }}
            onMouseDown={() => setPressedBtn('next')}
            onMouseUp={() => setPressedBtn(null)}
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
