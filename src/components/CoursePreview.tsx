import { useState } from 'react';
import { StorylinePalette } from '@/lib/colorEngine';
import { ChevronLeft, ChevronRight, Send, CheckCircle, X } from 'lucide-react';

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
    opacity: variant === 'disabled' ? 0.6 : 1,
    cursor: variant === 'disabled' ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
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
    <div className="p-6 space-y-4">
      <h3 className="text-xl font-bold font-display" style={{ color: palette.text.hex }}>
        What is Instructional Design?
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: palette.textLight.hex }}>
        Instructional design is the systematic process of creating educational experiences that make learning more efficient, effective, and engaging.
      </p>
      <div className="rounded-lg p-4 border" style={{ backgroundColor: palette.surface.hex, borderColor: palette.secondary.hex }}>
        <p className="text-xs font-semibold mb-2" style={{ color: palette.primary.hex }}>💡 Key Concept</p>
        <p className="text-sm" style={{ color: palette.text.hex }}>
          The ADDIE model (Analyze, Design, Develop, Implement, Evaluate) is one of the most widely used frameworks.
        </p>
      </div>
      <div className="rounded-lg p-4" style={{ backgroundColor: `${palette.highlight}15` }}>
        <p className="text-xs font-semibold mb-1" style={{ color: palette.accent.hex }}>📌 Remember</p>
        <p className="text-sm" style={{ color: palette.text.hex }}>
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
    <div className="p-6 space-y-4">
      <h3 className="text-xl font-bold font-display" style={{ color: palette.text.hex }}>
        Knowledge Check
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: palette.textLight.hex }}>
        Which of the following is the first step in the ADDIE model?
      </p>
      <div className="rounded-lg p-4 border" style={{ borderColor: palette.accent.hex, backgroundColor: `${palette.accent.hex}10` }}>
        <div className="space-y-3">
          {options.map((opt, i) => (
            <label
              key={opt}
              className="flex items-center gap-3 cursor-pointer p-2 rounded-md transition-colors"
              style={{
                backgroundColor: selected === i ? `${palette.primary.hex}15` : 'transparent',
              }}
              onClick={() => setSelected(i)}
            >
              <div
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                style={{ borderColor: selected === i ? palette.primary.hex : palette.textLight.hex }}
              >
                {selected === i && (
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: palette.primary.hex }} />
                )}
              </div>
              <span className="text-sm" style={{ color: palette.text.hex }}>{opt}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// Slide 3: Text input / free response
function Slide3({ palette, onSubmit }: SlideProps) {
  const [answer, setAnswer] = useState('');

  return (
    <div className="p-6 space-y-4">
      <h3 className="text-xl font-bold font-display" style={{ color: palette.text.hex }}>
        Reflection Activity
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: palette.textLight.hex }}>
        In your own words, explain why learner analysis is important before designing a course.
      </p>
      <div className="space-y-3">
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer here..."
          rows={4}
          className="w-full rounded-lg border p-3 text-sm resize-none focus:outline-none focus:ring-2 transition-all"
          style={{
            backgroundColor: palette.surface.hex,
            borderColor: palette.secondary.hex,
            color: palette.text.hex,
            // @ts-ignore
            '--tw-ring-color': palette.primary.hex,
          }}
        />
        <p className="text-xs" style={{ color: palette.textLight.hex }}>
          {answer.length > 0 ? `${answer.length} characters` : 'Start typing to begin...'}
        </p>
      </div>
    </div>
  );
}

// Submit success modal
function SubmitModal({ palette, onClose }: { palette: StorylinePalette; onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div
        className="rounded-xl p-6 mx-4 max-w-sm w-full shadow-2xl animate-fade-in text-center space-y-4"
        style={{ backgroundColor: palette.surface.hex }}
      >
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: `${palette.accent.hex}20` }}>
            <CheckCircle className="w-10 h-10" style={{ color: palette.accent.hex }} />
          </div>
        </div>
        <h4 className="text-lg font-bold font-display" style={{ color: palette.text.hex }}>
          Submitted Successfully!
        </h4>
        <p className="text-sm" style={{ color: palette.textLight.hex }}>
          Your answers have been recorded. Great job completing this module!
        </p>
        <button
          onClick={onClose}
          className="px-6 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
          style={{ background: palette.navNext.gradient?.css || palette.primary.hex, color: '#fff' }}
        >
          Continue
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
        className="rounded-lg border border-border overflow-hidden shadow-lg animate-fade-in relative"
        style={{ backgroundColor: palette.background.hex }}
      >
        {/* Submit Modal */}
        {showSubmit && <SubmitModal palette={palette} onClose={() => setShowSubmit(false)} />}

        {/* Header */}
        <div
          className="px-6 py-4 flex items-center justify-between cursor-pointer transition-all hover:opacity-90"
          style={{
            backgroundColor: palette.primary.hex,
            ...(highlightedPair === 'white-primary' ? { outline: '2px solid', outlineColor: palette.accent.hex, outlineOffset: '-2px' } : {}),
          }}
          onClick={() => onColorClick?.('white-primary')}
          title="Click to check: Light Text on Primary"
        >
          <span className="text-sm font-semibold" style={{ color: '#FFFFFF' }}>
            Module 1: {slideNames[currentSlide]}
          </span>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accent.hex }} />
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Slide {currentSlide + 1} of {totalSlides}
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="h-1.5" style={{ backgroundColor: palette.progressTrack }}>
          <div
            className="h-full rounded-r-full transition-all duration-500"
            style={{ backgroundColor: palette.progressBar, width: `${progress}%` }}
          />
        </div>

        {/* Slide Content */}
        <div className="min-h-[280px]">
          {currentSlide === 0 && <Slide1 palette={palette} onSubmit={handleSubmit} onColorClick={onColorClick} highlightedPair={highlightedPair} />}
          {currentSlide === 1 && <Slide2 palette={palette} onSubmit={handleSubmit} onColorClick={onColorClick} highlightedPair={highlightedPair} />}
          {currentSlide === 2 && <Slide3 palette={palette} onSubmit={handleSubmit} onColorClick={onColorClick} highlightedPair={highlightedPair} />}
        </div>

        {/* Slide indicators */}
        <div className="flex justify-center gap-2 pb-3">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className="w-2.5 h-2.5 rounded-full transition-all"
              style={{
                backgroundColor: i === currentSlide ? palette.primary.hex : palette.progressTrack,
                transform: i === currentSlide ? 'scale(1.3)' : 'scale(1)',
              }}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="px-6 py-4 flex items-center justify-between border-t" style={{ borderColor: palette.secondary.hex }}>
          <button
            className="px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1"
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
            className="px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1"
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
            className="px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1"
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
