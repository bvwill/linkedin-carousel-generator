# Carousel Slide Templates — Bright & Bold

Reference for generating carousels in the Bright & Bold style. Uses `brand-bright.css`.

---

## Style Overview

Warm gradients, chunky sans-serif type, large emoji as decorative art, frosted-glass cards and pills. Playful but professional. No external images needed — use emoji and CSS for all visuals.

**Key differences from Professional:**
- No Gemini-generated backgrounds or illustrations — use gradient classes and emoji art instead
- Background variety via gradient classes, not dark/light alternation
- Cards and pills replace arrow lists for a more visual treatment
- Large emoji (220px+) as decorative art on most slides
- Highlight underlines for emphasis

---

## Background Classes

Cycle through these gradient backgrounds. Never repeat the same gradient on consecutive slides.

| Class | Vibe | Best for |
|-------|------|----------|
| `slide--coral-amber` | Warm, energetic | Cover, urgency, CTA |
| `slide--teal-sky` | Fresh, positive | Lists, frameworks, CTA |
| `slide--cream` | Clean, neutral | Content, contrast after gradients |
| `slide--deep` | Dark, serious | Lists, quotes |
| `slide--plum` | Bold, creative | Emphasis slides |
| `slide--rose` | Soft, warm | Quotes, emotional content |

---

## 1. Cover Slide

```html
<div class="slide slide--coral-amber">
  <div class="blob blob--1"></div>
  <div class="blob blob--2"></div>
  <div class="emoji-art emoji-art--br">[EMOJI]</div>
  <div class="slide__title">[Hook headline]</div>
  <div class="slide__subtitle">[Optional subtitle with <span class="highlight">emphasis</span>]</div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- Pick an emoji that captures the topic's energy
- Use `highlight` span on key words in subtitle
- Add 1-2 decorative blobs for depth

---

## 2. Content Slide

```html
<div class="slide slide--cream">
  <div class="slide__number">2</div>
  <div class="emoji-art emoji-art--br" style="font-size: 180px; opacity: 0.7;">[EMOJI]</div>
  <div class="slide__header">[Header with optional <span class="highlight">emphasis</span>]</div>
  <div class="slide__body">[Main point]</div>
  <div class="slide__body" style="opacity: 0.6;">[Supporting text]</div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

---

## 3. Card List Slide

Replaces arrow lists. Each point gets its own frosted card with an emoji icon.

```html
<div class="slide slide--teal-sky">
  <div class="blob blob--3"></div>
  <div class="slide__number">3</div>
  <div class="slide__header">[List header]</div>
  <div class="card-stack">
    <div class="card"><span class="card-icon">[EMOJI]</span> [Point 1]</div>
    <div class="card"><span class="card-icon">[EMOJI]</span> [Point 2]</div>
    <div class="card"><span class="card-icon">[EMOJI]</span> [Point 3]</div>
    <div class="card"><span class="card-icon">[EMOJI]</span> [Point 4]</div>
  </div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- 3-4 cards max per slide
- Pick emoji that relate to each point, not generic

---

## 4. Pill Row Slide

For short, punchy items. Wraps naturally.

```html
<div class="slide slide--deep">
  <div class="blob blob--2"></div>
  <div class="slide__number">5</div>
  <div class="slide__header" style="color: var(--amber);">[Header]</div>
  <div class="pill-row">
    <div class="pill">[EMOJI] [Short phrase]</div>
    <div class="pill">[EMOJI] [Short phrase]</div>
    <div class="pill">[EMOJI] [Short phrase]</div>
  </div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

---

## 5. Quote Slide

```html
<div class="slide slide--rose">
  <div class="blob blob--3"></div>
  <div class="slide__number">6</div>
  <div class="slide__quote-mark">"</div>
  <div class="slide__quote">[Quote text with <span class="highlight">emphasis</span>]</div>
  <div class="slide__quote" style="font-size: 44px; opacity: 0.75;">[Continuation]</div>
  <div class="emoji-art emoji-art--br" style="font-size: 160px;">[EMOJI]</div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

---

## 6. CTA Slide

```html
<div class="slide slide--teal-sky">
  <div class="blob blob--2"></div>
  <div class="blob blob--1" style="opacity: 0.08;"></div>
  <div class="slide__header">[CTA message]</div>
  <div class="cta-action">[Action text] →</div>
  <div class="emoji-art emoji-art--br" style="font-size: 160px;">[EMOJI]</div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

---

## Composition Rules

1. **Slide count:** 6-10 slides (Cover + 4-8 content + CTA)
2. **First slide:** Always Cover
3. **Last slide:** Always CTA
4. **Background variety:** Cycle through gradients. Never repeat the same gradient consecutively.
5. **Word budget:** Max 50 words per slide, aim for 25-35
6. **Emoji art:** Most slides get a decorative emoji. Pick contextual ones, not random.
7. **No external images:** This style uses only CSS gradients, blobs, cards, pills, and emoji
8. **Slide numbers:** Show on all slides except Cover and CTA, displayed as circle badges
