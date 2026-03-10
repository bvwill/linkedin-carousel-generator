# LinkedIn Carousel Generator

A Claude Code skill that turns topics, frameworks, and how-tos into professional LinkedIn carousels. No Canva. No Figma. No design skills required.

## The Problem

LinkedIn carousels consistently outperform text posts for engagement. But creating them means opening a design tool, wrestling with layouts, and spending 30-60 minutes per carousel. Most PMs skip them entirely because the effort-to-output ratio doesn't make sense.

## Who This Is For

PMs who post on LinkedIn and want carousel-format content without learning design tools or hiring a designer. You write the content, the skill handles the visual design and export.

## How It Works

This is a Claude Code skill, not a standalone app. You run it inside Claude Code with the `/carousel` slash command. It:

1. Takes a topic or existing post as input
2. Plans a 6-10 slide narrative arc
3. Generates a self-contained HTML/CSS file with all styling embedded
4. Opens a browser preview for review
5. Exports to PDF via Puppeteer at 1080x1350px (LinkedIn's carousel dimensions)

The output is a PDF you upload directly to LinkedIn.

## When to Use It

- Turning a list post ("5 things I learned...") into a visual carousel
- Converting a framework or mental model into slide-by-slide explanation
- Creating how-to walkthroughs with clear visual steps
- Repurposing an existing LinkedIn post into carousel format

## Brand Variants

Three visual styles, selected with the `--style` flag:

### Professional (default)
Think editorial magazine layout. Dark charcoal backgrounds, warm off-white cards, burnt-orange accent lines. Headlines in a serif font (Instrument Serif) that feels like The Atlantic, body text in clean sans-serif (DM Sans). AI-generated background textures and concept illustrations give each slide a unique visual anchor.

Best for: thought leadership, frameworks, industry analysis.

### Bright & Bold (`--style bright`)
Warm gradient backgrounds that shift between coral, teal, amber, and plum. Chunky display type (Bricolage Grotesque) with frosted-glass content cards and decorative blob shapes. High visual energy without looking childish. Everything is pure CSS, no image generation needed.

Best for: tips, listicles, lighter topics where you want to stand out in the feed.

### Sketch & Scribble (`--style scribble`)
Cream paper with ruled lines, grid dots, or graph paper patterns. Headlines in a handwriting font (Caveat) with inline SVG doodles, sticky-note callouts, and marker-style highlights. Feels like someone explained it on a whiteboard. All CSS and SVG, no image generation.

Best for: personal stories, informal advice, "let me explain this simply" content.

### Choosing a Style

Pick based on the content, not personal preference:

- **Professional** for frameworks, industry analysis, anything that needs to feel authoritative
- **Bright** for tips, listicles, lighter topics where you want visual energy in the feed
- **Scribble** for personal stories, informal advice, "let me explain this simply" content

If you are not sure, start with Bright. It has the widest appeal and does not require any API keys.

## Usage

```bash
# Default professional style
/carousel "5 signs your PRD is actually a feature list"

# Bright & Bold
/carousel "5 signs your PRD is actually a feature list" --style bright

# Scribble
/carousel "5 signs your PRD is actually a feature list" --style scribble

# From an existing post
/carousel content/2026-03-10/pm-prioritization.md --style bright
```

The skill will:
1. Show you a slide plan for approval
2. Generate visuals (professional style only, others are pure CSS)
3. Build the HTML and open a browser preview
4. Wait for your feedback, then iterate or export

Export to PDF when you're happy with the preview:

```bash
node export.js content/2026-03-10/carousel-prd-feature-list.html
```

## Key Decisions and Tradeoffs

**Why HTML/CSS instead of image generation (Midjourney, DALL-E, etc.)?**
HTML files are editable, diffable, and version-controllable. You can tweak a headline or swap a color without regenerating anything. No per-image API costs for the Bright and Scribble variants. The professional variant uses Gemini for background textures and illustrations, but the core layout is still HTML/CSS.

**Why 3 brand variants?**
Different content types need different visual energy. A framework breakdown works in the editorial Professional style. A tips listicle wants the warmth of Bright & Bold. A personal story feels right on Sketch & Scribble's notebook paper. One visual style for everything looks monotonous in a feed.

**Why Puppeteer for PDF export?**
Puppeteer renders the HTML exactly as it appears in the browser, including web fonts, gradients, and SVG. The output is a multi-page PDF at exact LinkedIn dimensions (1080x1350px per slide). No layout drift between preview and final output.

## File Structure

```
prompt.md                    # The Claude Code skill prompt
brand-system.css             # Shared design tokens (typography, spacing, colors)
brand-bright.css             # Bright & Bold variant styles
brand-scribble.css           # Sketch & Scribble variant styles
slide-templates.md           # Professional slide layout templates
slide-templates-bright.md    # Bright & Bold slide layout templates
slide-templates-scribble.md  # Scribble slide layout templates
export.js                    # Puppeteer HTML-to-PDF exporter
generate-image.js            # Gemini image generation (professional style)
generate-texture.js          # Gemini texture generation (professional style)
package.json                 # Dependencies (puppeteer, @google/genai)
examples/                    # Example carousel outputs
```

## Setup

```bash
npm install
```

This installs Puppeteer (for PDF export) and `@google/genai` (for professional-style image generation).

For the professional variant's AI-generated visuals, you'll need a `GOOGLE_AI_API_KEY` environment variable. The Bright and Scribble variants work without any API keys.

## Requirements

- [Claude Code](https://claude.ai/code) (this is a Claude Code skill, not a standalone tool)
- Node.js 18+
- A LinkedIn account to upload the exported PDFs
