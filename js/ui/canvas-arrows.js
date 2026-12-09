// Canvas text with ↑ ↓ ▸ drawn as real triangles, centred on the capitals.
//
// WHY: Press Start 2P's arrow glyphs are small and drawn low in the line, and on a machine
// without them the browser falls back to a different font, so a typed ↑ ↓ ▸ never sits on the
// text's centre and looks different on every visitor's computer (Trevor, 2026-12-09, the same
// finding as the DOM `.tri` markers in css/screens.css). A triangle drawn with a path is the
// same everywhere and is placed from the font's own measured capital height.
//
// Behaviour for a caller is exactly ctx.fillText(text, x, y): it honours the context's current
// font, fillStyle, globalAlpha, textAlign and textBaseline, and leaves them as it found them.
// Text with no arrow goes straight to ctx.fillText, so it is a drop-in replacement. Each arrow
// takes ONE character cell (the font is monospace), so a line laid out with a typed arrow keeps
// exactly the width and alignment it had - menu rows that pad the unselected ones with
// three spaces still line up.

const ARROWS = { '\u2191': 'up', '\u2193': 'down', '\u25B8': 'right' };
const ARROW_RE = /([\u2191\u2193\u25B8])/;

export function fillArrowText(ctx, text, x, y) {
  if (!ARROW_RE.test(text)) { ctx.fillText(text, x, y); return; }

  const size = parseFloat((/(\d+(?:\.\d+)?)px/.exec(ctx.font) || [])[1]) || 10;
  const cell = size;            // one monospace character cell
  const long = size * 0.84;     // the triangle's long side - matches the DOM markers (0.84em)
  const short = size * 0.7;     // ...and its depth (0.7em)

  const parts = text.split(ARROW_RE).filter((s) => s !== '');
  const width = parts.reduce(
    (sum, p) => sum + (ARROWS[p] ? cell : ctx.measureText(p).width), 0);

  const align = ctx.textAlign;
  let cursor = x;
  if (align === 'center') cursor = x - width / 2;
  else if (align === 'right' || align === 'end') cursor = x - width;

  // The capitals' ink centre, measured in whatever baseline the caller set: ascent and
  // descent of "H" are relative to that baseline, so this holds for alphabetic, middle, top.
  const m = ctx.measureText('H');
  const centreY = y + ((m.actualBoundingBoxDescent || 0) - (m.actualBoundingBoxAscent || size * 0.8)) / 2;

  ctx.textAlign = 'left';
  for (const p of parts) {
    const dir = ARROWS[p];
    if (dir) {
      const cx = cursor + cell / 2;
      ctx.beginPath();
      if (dir === 'up') {
        ctx.moveTo(cx, centreY - short / 2);
        ctx.lineTo(cx + long / 2, centreY + short / 2);
        ctx.lineTo(cx - long / 2, centreY + short / 2);
      } else if (dir === 'down') {
        ctx.moveTo(cx - long / 2, centreY - short / 2);
        ctx.lineTo(cx + long / 2, centreY - short / 2);
        ctx.lineTo(cx, centreY + short / 2);
      } else {                  // right
        ctx.moveTo(cx - short / 2, centreY - long / 2);
        ctx.lineTo(cx + short / 2, centreY);
        ctx.lineTo(cx - short / 2, centreY + long / 2);
      }
      ctx.closePath();
      ctx.fill();
      cursor += cell;
    } else {
      ctx.fillText(p, cursor, y);
      cursor += ctx.measureText(p).width;
    }
  }
  ctx.textAlign = align;
}
