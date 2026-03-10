# Carousel Slide Templates — Sketch & Scribble

Reference for generating carousels in the Sketch & Scribble style. Uses `brand-scribble.css`.

---

## Style Overview

Hand-drawn whiteboard aesthetic. Cream paper backgrounds with ruled/grid/dot patterns. Handwriting font for headers, marker-style highlights, sticky notes, checklist boxes, and SVG doodles. Warm and approachable.

**Key differences from Professional:**
- No Gemini-generated backgrounds — use paper texture classes instead
- No Gemini illustrations — use inline SVG doodles (stars, arrows, clocks, shapes)
- All slides share the same cream paper base, differentiated by texture variant
- Sticky notes, highlight boxes, and tape decorations add visual variety
- Handwriting font (Caveat) for all headers and emphasis

---

## Paper Texture Classes

Every slide gets cream paper. Vary the texture overlay:

| Class | Look | Best for |
|-------|------|----------|
| (default) | Ruled lines | Most slides |
| `slide--grid` | Graph paper | List slides, frameworks |
| `slide--dots` | Dot grid | Quotes, emphasis |

---

## SVG Doodle Library

Add these as decorative elements. Place with `.doodle` container positioned absolutely.

**Star:**
```html
<div class="doodle" style="top: 60px; right: 100px; width: 120px; height: 120px;">
  <svg viewBox="0 0 120 120" fill="none">
    <path d="M60 10 L65 45 L100 50 L68 58 L72 95 L58 62 L22 70 L52 52 L40 20 L58 48Z" stroke="#E8854A" stroke-width="2.5" fill="rgba(232,133,74,0.08)"/>
  </svg>
</div>
```

**Hand-drawn arrow (curved):**
```html
<div class="doodle" style="bottom: 120px; right: 60px; width: 100px; height: 100px;">
  <svg viewBox="0 0 100 100" fill="none">
    <path d="M20 80 C30 30, 70 30, 80 10" stroke="#E8854A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M72 8 L80 10 L78 20" stroke="#E8854A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </svg>
</div>
```

**Clock:**
```html
<div class="doodle" style="top: 100px; right: 80px; width: 100px; height: 100px;">
  <svg viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="40" stroke="#E8854A" stroke-width="2.5" fill="none"/>
    <path d="M50 20 L50 50 L70 60" stroke="#E8854A" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="4" fill="#E8854A"/>
  </svg>
</div>
```

**Small circle:**
```html
<div class="doodle" style="bottom: 140px; left: 90px; width: 40px; height: 40px;">
  <svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="15" stroke="#E06B8F" stroke-width="2" stroke-dasharray="4 6"/></svg>
</div>
```

**Plus sign:**
```html
<div class="doodle" style="...">
  <svg viewBox="0 0 30 30" fill="none"><path d="M15 5 L15 25 M5 15 L25 15" stroke="#5CB85C" stroke-width="2.5" stroke-linecap="round"/></svg>
</div>
```

Mix doodles across slides. Use 1-3 per slide. Vary colors between `#E8854A` (orange), `#4A90D9` (blue), `#5CB85C` (green), `#E06B8F` (pink).

---

## 1. Cover Slide

```html
<div class="slide">
  [doodle decorations]
  <div class="slide__title">[Hook headline]</div>
  <div class="accent-rule">
    <svg viewBox="0 0 200 8"><path d="M0 4 Q25 0, 50 4 T100 4 T150 4 T200 4" stroke="#E8854A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>
  </div>
  <div class="slide__subtitle">[Subtitle with <span class="underline-orange">emphasis</span>]</div>
  <div class="slide__footer">
    <div class="slide__footer-text">willlowrey.com</div>
    <div class="slide__footer-text">swipe →</div>
  </div>
</div>
```

---

## 2. Content Slide

```html
<div class="slide slide--grid">
  <div class="slide__number">#2</div>
  <div class="slide__header">[Header with <span class="underline-yellow">emphasis</span>]</div>
  <div class="slide__body">[Main point]</div>
  <div class="slide__body">[Supporting with <span class="underline-pink">highlight</span>]</div>
  [doodle decorations]
  <div class="slide__footer">
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

---

## 3. Sticky Note Slide

For listing items with personality. Each point becomes a sticky note.

```html
<div class="slide slide--grid">
  <div class="slide__number">#2</div>
  <div class="slide__header">[Header]</div>
  <div class="sticky">
    <div class="tape tape--tl"></div>
    [EMOJI] [Point 1]
  </div>
  <div class="sticky sticky--blue">
    <div class="tape tape--tr"></div>
    [EMOJI] [Point 2]
  </div>
  <div class="sticky sticky--pink">
    <div class="tape tape--tl"></div>
    [EMOJI] [Point 3]
  </div>
  <div class="slide__footer">
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- Alternate sticky colors: default (yellow), `--blue`, `--pink`, `--green`
- Alternate tape position: `tape--tl`, `tape--tr`
- 3-4 stickies max per slide

---

## 4. Checklist Slide

For "what's changed" or requirement lists.

```html
<div class="slide slide--dots">
  <div class="slide__number">#3</div>
  <div class="slide__header">[Header with <span class="circled">emphasis</span>]</div>
  <ul class="checklist">
    <li class="checked">[Point 1]</li>
    <li class="checked">[Point 2]</li>
    <li class="checked">[Point 3]</li>
    <li>[Unchecked point — optional]</li>
  </ul>
  [arrow doodle]
  <div class="slide__footer">
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

---

## 5. Quote Slide

```html
<div class="slide slide--dots">
  <div class="slide__number">#6</div>
  <div class="slide__quote-mark">"</div>
  <div class="slide__quote">[Quote with <span class="underline-blue">emphasis</span>]</div>
  <div class="slide__body" style="font-family: var(--font-hand); font-weight: 500; font-size: 48px;">[Continuation]</div>
  [doodle decorations]
  <div class="slide__footer">
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

---

## 6. Highlight Box Slide

For a single key insight that needs emphasis.

```html
<div class="slide">
  <div class="slide__number">#4</div>
  <div class="slide__header">[Header]</div>
  <div class="slide__body">[Setup text]</div>
  <div class="highlight-box">
    <div class="slide__body" style="font-weight: 600; color: var(--ink); font-size: 40px;">
      [Key insight with <span class="underline-orange">emphasis</span>]
    </div>
  </div>
  [doodle decorations]
  <div class="slide__footer">
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

---

## 7. CTA Slide

```html
<div class="slide slide--grid">
  <div class="cta-text">[CTA message]</div>
  <div class="accent-rule" style="width: 300px;">
    <svg viewBox="0 0 300 8"><path d="M0 4 Q37 -2, 75 4 T150 4 T225 4 T300 4" stroke="#E8854A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>
  </div>
  <div class="cta-action">[Action text] →</div>
  [doodle decorations]
  <div class="slide__footer">
    <div class="slide__footer-text">willlowrey.com</div>
    <div class="slide__footer-text" style="font-size: 26px;">let's go! 🚀</div>
  </div>
</div>
```

---

## Composition Rules

1. **Slide count:** 6-10 slides (Cover + 4-8 content + CTA)
2. **First slide:** Always Cover (ruled paper)
3. **Last slide:** Always CTA (grid paper)
4. **Paper variety:** Cycle between default (ruled), `--grid`, and `--dots`. Avoid 3+ consecutive same texture.
5. **Word budget:** Max 50 words per slide, aim for 25-35
6. **Doodles:** 1-3 SVG doodles per slide. Vary colors (orange, blue, green, pink).
7. **No external images:** This style uses only CSS paper textures, SVG doodles, sticky notes, and marker highlights
8. **Slide numbers:** Show on all slides except Cover and CTA, prefixed with `#`
9. **Highlights:** Use marker underlines generously — 1-2 per slide. Vary colors.
