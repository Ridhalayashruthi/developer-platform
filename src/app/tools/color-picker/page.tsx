"use client";

import { useState } from "react";
import ToolPageShell from "@/components/tools/ToolPageShell";
import ToolGuide from "@/components/tools/ToolGuide";
import { TOOL_GUIDES } from "@/constants/toolGuides";
import { CopyOutput, editor, panel, secondaryAction } from "@/features/tools/data-conversion/ToolActions";
import { contrastRatio, normalizeHex, rgbOf } from "@/features/tools/tool-utils/calculations";

function toHsl(r: number, g: number, b: number) {
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z), min = Math.min(x, y, z), d = max - min, l = (max + min) / 2;
  const h = !d ? 0 : max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return `hsl(${Math.round(h * 60) % 360}, ${Math.round((d ? d / (1 - Math.abs(2 * l - 1)) : 0) * 100)}%, ${Math.round(l * 100)}%)`;
}

export default function ColorPickerPage() {
  const [foreground, setForeground] = useState("#5639A8");
  const [background, setBackground] = useState("#FFFFFF");
  const fg = normalizeHex(foreground), bg = normalizeHex(background);
  const rgb = fg && rgbOf(fg);
  const ratio = fg && bg ? contrastRatio(fg, bg) : null;
  const formats = fg && rgb ? [fg, `rgb(${rgb.join(", ")})`, toHsl(...rgb), `--color-primary: ${fg};`] : [];
  return (
    <ToolPageShell href="/tools/color-picker" title="Color Picker & Contrast Checker" description="Pick a color, copy HEX, RGB, HSL or CSS, and check how readable it is on a background color.">
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={panel} aria-label="Color inputs">
          <h2 className="text-lg font-semibold">Choose text and background colors</h2>
          {([
            { id: "foreground", label: "Text color HEX", value: foreground, color: fg, set: setForeground },
            { id: "background", label: "Background color HEX", value: background, color: bg, set: setBackground },
          ]).map(({ id, label, value, color, set }) => (
            <div className="mt-4" key={id}>
              <label htmlFor={id} className="text-sm font-medium">{label}</label>
              <div className="flex items-center gap-2">
                <input id={id} value={value} spellCheck={false} onChange={(event) => set(event.target.value)}
                  className={editor} aria-invalid={!color || undefined} />
                <input type="color" aria-label={id === "foreground" ? "Pick text color" : "Pick background color"}
                  value={color ?? "#000000"} className="mt-2 size-11 shrink-0" onChange={(event) => set(event.target.value)} />
              </div>
              {!color && <p role="status" className="mt-1 text-sm text-danger">Enter a 3- or 6-digit HEX color, such as #1a2 or #112233.</p>}
            </div>
          ))}
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={secondaryAction} onClick={() => { setForeground(background); setBackground(foreground); }}>Swap colors</button>
            <button type="button" className={secondaryAction} onClick={() => { setForeground("#5639A8"); setBackground("#FFFFFF"); }}>Reset</button>
          </div>
        </section>
        <section className={panel} aria-label="Color results">
          <h2 className="text-lg font-semibold">Contrast &amp; formats</h2>
          {ratio !== null && fg && bg && <>
            <div className="mt-3 rounded-lg border border-border p-4 text-lg font-semibold" style={{ color: fg, backgroundColor: bg }}>Sample text on your background</div>
            <p className="mt-3 text-sm text-foreground" role="status">
              <strong>{ratio.toFixed(2)}:1</strong> · {ratio >= 4.5 ? "Meets AA for normal and large text." : ratio >= 3 ? "Meets AA for large text only." : "Below AA for normal and large text."}
            </p>
          </>}
          {!!formats.length && <ul className="mt-3 divide-y divide-border">
            {formats.map((value, index) => (
              <li key={index} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2">
                <code className="wrap-break-word text-sm">{value}</code><CopyOutput key={value} value={value} className={secondaryAction + " w-28"} label={["Copy HEX", "Copy RGB", "Copy HSL", "Copy CSS"][index]} />
              </li>
            ))}
          </ul>}
          <p className="mt-3 text-sm text-muted-foreground">See <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" className="text-brand underline">WCAG contrast guidance</a>. The check applies to this pair of solid colors, not to an entire page.</p>
        </section>
      </div>
      <ToolGuide {...TOOL_GUIDES["color-picker"]} />
    </ToolPageShell>
  );
}
