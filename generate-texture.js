#!/usr/bin/env node

const { GoogleGenAI } = require('@google/genai');
const fs = require('fs');
const path = require('path');

const PALETTES = {
  dark: {
    base: '#1A1A1A',
    accent: '#D45D3B',
    desc: 'charcoal dark background',
  },
  light: {
    base: '#EBEBEB',
    accent: '#D45D3B',
    desc: 'warm off-white paper background',
  },
};

async function generateTexture(variant, outputPath) {
  const apiKey = process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) {
    console.error('Missing GOOGLE_AI_API_KEY in environment');
    process.exit(1);
  }

  const palette = PALETTES[variant];
  if (!palette) {
    console.error(`Unknown variant: ${variant}. Use "dark" or "light".`);
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Create a subtle abstract background texture for a professional LinkedIn carousel slide.
The background should be ${palette.desc} (${palette.base}).
Add very subtle geometric shapes, grain, or organic patterns using slight variations of the base color and tiny hints of ${palette.accent}.
The texture should be minimal and not distract from overlaid text.
No text, no logos, no objects. Just an elegant, understated texture.
Dimensions: portrait 1080x1350 pixels.`;

  console.log(`Generating ${variant} texture...`);

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash-exp-image-generation',
    contents: prompt,
    config: {
      responseModalities: ['TEXT', 'IMAGE'],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, 'base64');
      const absPath = path.resolve(outputPath);
      fs.writeFileSync(absPath, buffer);
      console.log(`Texture saved: ${absPath}`);
      return;
    }
  }

  console.error('No image data in response');
  process.exit(1);
}

const variant = process.argv[2] || 'dark';
const outputPath = process.argv[3] || `texture-${variant}.png`;

generateTexture(variant, outputPath);
