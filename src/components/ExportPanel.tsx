import { StorylinePalette } from '@/lib/colorEngine';
import { Copy, Check, Download } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function ExportPanel({ palette }: { palette: StorylinePalette }) {
  const [copied, setCopied] = useState(false);

  const hexList = [
    `Primary:      ${palette.primary.hex}`,
    `Secondary:    ${palette.secondary.hex}`,
    `Accent:       ${palette.accent.hex}`,
    `Background:   ${palette.background.hex}`,
    `Surface:      ${palette.surface.hex}`,
    `Text:         ${palette.text.hex}`,
    `Text Light:   ${palette.textLight.hex}`,
    `Progress Bar: ${palette.progressBar}`,
    `Highlight:    ${palette.highlight}`,
    ``,
    `--- Next Button ---`,
    `Default: ${palette.navNext.default}  Hover: ${palette.navNext.hover}`,
    `Pressed: ${palette.navNext.pressed}  Disabled: ${palette.navNext.disabled}`,
    ``,
    `--- Previous Button ---`,
    `Default: ${palette.navPrev.default}  Hover: ${palette.navPrev.hover}`,
    `Pressed: ${palette.navPrev.pressed}  Disabled: ${palette.navPrev.disabled}`,
    ``,
    `--- Submit Button ---`,
    `Default: ${palette.navSubmit.default}  Hover: ${palette.navSubmit.hover}`,
    `Pressed: ${palette.navSubmit.pressed}  Disabled: ${palette.navSubmit.disabled}`,
  ].join('\n');

  const copyAll = () => {
    navigator.clipboard.writeText(hexList);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    const blob = new Blob([hexList], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `storyline-theme-${palette.primary.hex.replace('#', '')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <h2 className="text-lg font-display font-bold text-foreground mb-4">Export Theme</h2>
      <div className="bg-card border border-border rounded-lg p-4">
        <pre className="text-xs font-mono text-card-foreground whitespace-pre-wrap mb-4 max-h-48 overflow-y-auto">
          {hexList}
        </pre>
        <div className="flex gap-2">
          <Button onClick={copyAll} variant="outline" size="sm" className="gap-1.5">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy All'}
          </Button>
          <Button onClick={download} variant="outline" size="sm" className="gap-1.5">
            <Download className="w-3.5 h-3.5" /> Download .txt
          </Button>
        </div>
      </div>
    </div>
  );
}
