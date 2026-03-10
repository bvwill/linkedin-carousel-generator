#!/usr/bin/env node

const { GoogleGenAI } = require('@google/genai');
const fs = require('fs');
const path = require('path');

async function generateImage(prompt, outputPath) {
  const apiKey = process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) {
    console.error('Missing GOOGLE_AI_API_KEY in environment');
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey });

  console.log(`Generating: ${outputPath}...`);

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
      console.log(`Saved: ${absPath}`);
      return;
    }
  }

  console.error('No image data in response');
  process.exit(1);
}

const prompt = process.argv[2];
const outputPath = process.argv[3];

if (!prompt || !outputPath) {
  console.error('Usage: node generate-image.js "<prompt>" <output-path>');
  process.exit(1);
}

generateImage(prompt, outputPath);
