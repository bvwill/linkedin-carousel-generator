# Carousel Skill — Generation Prompt

Generate a LinkedIn carousel as a self-contained HTML file, then export to PDF for upload.

Three visual styles are available, selected via `--style` flag:

| Flag | Style | Visuals |
|------|-------|---------|
| `--style professional` | Professional (default) | Gemini-generated backgrounds + illustrations, editorial serif type |
| `--style bright` | Bright & Bold | Warm gradients, chunky sans-serif, emoji art, frosted cards/pills |
| `--style scribble` | Sketch & Scribble | Cream paper textures, handwriting font, SVG doodles, sticky notes |

If no `--style` is specified, default to `professional`.

---

## Step 0: Read Reference Files

Before generating anything, read these files based on the selected style:

**Always read:**
1. `src/voice/linkedin-voice.md` — Will's voice profile

**Style-specific files:**

| Style | CSS file | Templates file |
|-------|----------|----------------|
| `professional` | `src/skills/carousel/brand-system.css` | `src/skills/carousel/slide-templates.md` |
| `bright` | `src/skills/carousel/brand-bright.css` | `src/skills/carousel/slide-templates-bright.md` |
| `scribble` | `src/skills/carousel/brand-scribble.css` | `src/skills/carousel/slide-templates-scribble.md` |

**For `professional` style only**, also read an example:
- `src/skills/carousel/examples/example-framework.html`

---

## Step 1: Parse Input

- **File path** (ends in `.md`): Read the file and repurpose its content into carousel slides. Extract the hook, key points, arrow lists, quotes, and CTA from the original post.
- **Fresh topic** (plain text): Treat as a new carousel topic. Plan the narrative arc from scratch.
- **`--style [professional|bright|scribble]`**: Select the visual style. Default: `professional`.

---

## Step 2: Plan the Carousel

Before generating anything, plan the slide breakdown. Output the plan for the user to review:

```
Carousel plan: [topic]
Slides: [count] (6-10 total)

1. [Cover/dark] — [hook headline]
2. [Content type/light] — [one-line summary]
3. [Content type/dark] — [one-line summary]
...
N. [CTA/dark] — [call to action]
```

Rules from slide-templates.md:
- First slide: always Cover (dark)
- Last slide: always CTA (dark)
- Alternate dark/light backgrounds. Never more than 2 consecutive same-background slides.
- 6-10 slides total. One idea per slide. Max 50 words per slide, aim for 25-35.
- Slide numbers on all slides except Cover and CTA.

For each content slide (not Cover or CTA), note what concept illustration would help explain or represent the idea on that slide. This becomes the illustration brief.

---

## Step 3: Generate Visuals

Visual generation depends on the selected style:

### Professional style — Gemini backgrounds + illustrations

Generate TWO thematically-relevant background textures using Gemini:

```bash
source .env && node src/skills/carousel/generate-image.js "<dark-texture-prompt>" content/YYYY-MM-DD/bg-dark.png
source .env && node src/skills/carousel/generate-image.js "<light-texture-prompt>" content/YYYY-MM-DD/bg-light.png
```

**Dark texture prompt template:**
```
Abstract minimalist background for a professional LinkedIn carousel about [TOPIC SUMMARY].
Dark charcoal (#1A1A1A) base with burnt-orange (#D45D3B) elements suggesting [TOPIC-RELEVANT MOTIFS].
Editorial magazine aesthetic, bold but not distracting. No text, no logos. Portrait 1080x1350.
```

**Light texture prompt template:**
```
Abstract minimalist background for a professional LinkedIn carousel about [TOPIC SUMMARY].
Warm off-white (#EBEBEB) paper base with burnt-orange (#D45D3B) watercolor elements suggesting [TOPIC-RELEVANT MOTIFS].
Editorial magazine aesthetic, warm but understated. No text, no logos. Portrait 1080x1350.
```

Then generate one concept illustration per content slide (not Cover, not CTA):

```bash
source .env && node src/skills/carousel/generate-image.js "<illustration-prompt>" content/YYYY-MM-DD/illus-<slug>.png
```

**Illustration prompt template:**
```
Editorial illustration for a LinkedIn carousel slide about [SLIDE CONCEPT].
[Describe the scene/metaphor — be specific and conceptual].
Hand-drawn editorial style, charcoal (#1A1A1A) line art with burnt-orange (#D45D3B) accent highlights.
[Light or white] background. No text, no letters, no words anywhere in the image.
[Portrait or square] orientation.
```

Generate all images in parallel when possible.

### Bright style — No image generation

Skip this step entirely. The Bright & Bold style uses:
- CSS gradient backgrounds (via slide classes like `slide--coral-amber`, `slide--teal-sky`, etc.)
- Large emoji as decorative art (via `.emoji-art` positioned elements)
- Frosted-glass cards and pills for visual structure
- Decorative CSS blobs for depth

All visuals are CSS-only. No Gemini calls needed.

### Scribble style — No image generation

Skip this step entirely. The Sketch & Scribble style uses:
- CSS paper textures (ruled lines, grid, dot grid via slide classes)
- Inline SVG doodles (stars, arrows, clocks, circles, plus signs)
- Sticky notes with tape decorations
- Marker-style CSS highlights and circled text

All visuals are CSS + inline SVG. No Gemini calls needed. See `slide-templates-scribble.md` for the SVG doodle library.

---

## Step 5: Generate the HTML

Build a self-contained HTML file. The structure is:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[Carousel Title]</title>
  <style>
    /* Paste the FULL contents of the style-specific CSS file here */
    /* For professional: also add the contrast overlay and illustration classes below */
  </style>
</head>
<body>
  <!-- Slides here -->
</body>
</html>
```

### Style-specific CSS and markup

**Professional:** Embed `brand-system.css`. Add the contrast overlay system and illustration positioning classes:

```css
/* Contrast overlay — professional style only */
.slide--textured::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}
.slide--dark.slide--textured::before {
  background: rgba(26, 26, 26, 0.75);
}
.slide--light.slide--textured::before {
  background: rgba(235, 235, 235, 0.72);
}
.slide--textured > * {
  position: relative;
  z-index: 2;
}

/* Illustration positioning — professional style only */
.slide__illustration {
  position: absolute;
  pointer-events: none;
  z-index: 2;
}
.slide__illustration--bottom-right {
  bottom: 80px;
  right: 40px;
  max-width: 380px;
  max-height: 480px;
}
.slide__illustration--right {
  top: 50%;
  right: 40px;
  transform: translateY(-50%);
  max-width: 340px;
  max-height: 420px;
}
.slide__illustration--top-right {
  top: 60px;
  right: 40px;
  max-width: 300px;
  max-height: 300px;
}
```

Slides use `slide--dark slide--textured` / `slide--light slide--textured` with `background-image` inline styles pointing to generated textures.

**Bright:** Embed `brand-bright.css`. No additional CSS needed — everything is in the brand file. Slides use gradient classes (`slide--coral-amber`, `slide--teal-sky`, `slide--cream`, `slide--deep`, `slide--plum`, `slide--rose`). Add emoji art, blobs, cards, and pills per the templates.

**Scribble:** Embed `brand-scribble.css`. No additional CSS needed. All slides share cream paper base, differentiated by texture class (`slide--grid`, `slide--dots`, or default ruled). Add inline SVG doodles, sticky notes, highlight boxes, and marker underlines per the templates.

### Common rules (all styles)

- Footer on every slide with "willlowrey.com"
- Slide numbers on all slides except Cover and CTA
- One idea per slide, max 50 words per slide

---

## Step 6: Save

Write the HTML file to:
```
content/YYYY-MM-DD/carousel-<slug>.html
```

Where `<slug>` is the topic lowercased, spaces to hyphens, max 40 chars. Create the directory if it doesn't exist.

---

## Step 7: Preview

Open the file in the browser:
```bash
open content/YYYY-MM-DD/carousel-<slug>.html
```

Tell the user: "Carousel preview is open in your browser. Scroll through the slides and let me know if you want any changes — I can edit text, swap illustrations, or adjust layout."

---

## Step 8: Export to PDF

When the user is satisfied with the preview, export:

```bash
node src/skills/carousel/export.js content/YYYY-MM-DD/carousel-<slug>.html
```

This creates a PDF at the same path with `.pdf` extension. Each slide becomes a separate page at 1080x1350 — the correct dimensions for LinkedIn carousel upload.

Report: "PDF exported to content/YYYY-MM-DD/carousel-<slug>.pdf — ready for LinkedIn upload."

---

## Revision Mode

When the user requests changes after previewing:

- **Text changes**: Edit the HTML file directly using the Edit tool
- **Illustration changes**: Regenerate specific illustrations with adjusted prompts, then update the `<img>` src in the HTML
- **Layout changes**: Adjust CSS classes, positioning, or flex layout in the HTML
- **Add/remove slides**: Edit the HTML to add or remove slide `<div>` blocks, update slide numbers

After any change, re-open the browser preview so the user can verify.
