# Carousel Slide Templates

Reference for generating carousel HTML. Each slide uses classes from `brand-system.css`.

---

## 1. Cover Slide

Always the first slide. Charcoal background. Stops the scroll.

```html
<div class="slide slide--dark">
  <div class="slide__title">[Hook headline — max 10 words]</div>
  <div class="accent-rule"></div>
  <div class="slide__subtitle">[Optional subtitle — max 15 words]</div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- Headline should be punchy, first-person, identity-challenging
- Match the hook style from Will's text posts
- Subtitle is optional — use only if it adds clarity

---

## 2. Content Slide

The workhorse. One idea per slide. Can be dark or light.

```html
<div class="slide slide--light">
  <div class="slide__number">2</div>
  <div class="slide__header">[Header — max 6 words]</div>
  <div class="slide__body">[1-2 sentences — max 40 words]</div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- Alternate dark/light backgrounds for visual rhythm
- Header captures the point; body supports it
- Keep text large and scannable — mobile-first

---

## 3. Arrow List Slide

Matches Will's signature arrow list format from text posts.

```html
<div class="slide slide--dark">
  <div class="slide__number">3</div>
  <div class="slide__header">[List context header]</div>
  <ul class="arrow-list">
    <li>[Point 1 — max 12 words]</li>
    <li>[Point 2 — max 12 words]</li>
    <li>[Point 3 — max 12 words]</li>
  </ul>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- 3-4 items max per slide
- Each item is a standalone takeaway
- If more than 4 points, split across multiple arrow list slides

---

## 4. Quote Slide

For coaching stories, PM quotes, or data callouts.

```html
<div class="slide slide--dark">
  <div class="slide__number">4</div>
  <div class="slide__quote">"[Quote text — max 25 words]"</div>
  <div class="slide__attribution">— [Attribution]</div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- Use for "A PM told me..." moments
- Can also be used for stats: "Only 24% of PM candidates have a GitHub profile"
- Keep quotes short and punchy

---

## 5. Framework Slide

For step-by-step content, comparisons, or structured frameworks.

```html
<div class="slide slide--light">
  <div class="slide__number">5</div>
  <div class="framework-step">
    <div class="framework-step__number">1</div>
    <div class="framework-step__label">[Step name]</div>
    <div class="framework-step__desc">[Brief description — max 15 words]</div>
  </div>
  <div class="framework-step">
    <div class="framework-step__number">2</div>
    <div class="framework-step__label">[Step name]</div>
    <div class="framework-step__desc">[Brief description — max 15 words]</div>
  </div>
  <div class="framework-step">
    <div class="framework-step__number">3</div>
    <div class="framework-step__label">[Step name]</div>
    <div class="framework-step__desc">[Brief description — max 15 words]</div>
  </div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- 2-4 steps max per slide
- Works for "What / So What / Now What", bootcamp week breakdown, etc.
- Number color uses accent for visual pop

---

## 6. CTA Slide

Always the last slide. Charcoal background. Clear call to action.

```html
<div class="slide slide--dark">
  <div class="cta-text">[Call to action message — max 12 words]</div>
  <div class="accent-rule"></div>
  <div class="cta-action">[Specific action — "Comment PROFILE below" / "Follow for more" / "Link in post"]</div>
  <div class="slide__footer">
    <div class="slide__footer-bar"></div>
    <div class="slide__footer-text">willlowrey.com</div>
  </div>
</div>
```

**Guidelines:**
- One clear CTA, not multiple competing actions
- Match the CTA style from Will's text posts
- Can include event details (date, time) if promoting something specific

---

## Composition Rules

1. **Slide count:** 6-10 slides total (Cover + 4-8 content + CTA)
2. **First slide:** Always Cover (dark)
3. **Last slide:** Always CTA (dark)
4. **Background alternation:** Alternate dark/light for content slides. Never more than 2 consecutive same-background slides.
5. **Word budget:** Max 50 words per slide. Aim for 25-35.
6. **One idea per slide:** If a slide has two points, split it.
7. **Slide numbers:** Show on all slides except Cover and CTA.
