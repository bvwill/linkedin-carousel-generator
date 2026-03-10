#!/usr/bin/env node

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function exportCarousel(htmlPath) {
  const absolutePath = path.resolve(htmlPath);

  if (!fs.existsSync(absolutePath)) {
    console.error(`File not found: ${absolutePath}`);
    process.exit(1);
  }

  const pdfPath = absolutePath.replace(/\.html$/, '.pdf');

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(`file://${absolutePath}`, { waitUntil: 'networkidle0' });

  // Count slides to determine page height
  const slideCount = await page.evaluate(() => {
    return document.querySelectorAll('.slide').length;
  });

  if (slideCount === 0) {
    console.error('No slides found in HTML file (no elements with class "slide")');
    await browser.close();
    process.exit(1);
  }

  // Export each slide as a separate page in one PDF
  await page.pdf({
    path: pdfPath,
    width: '1080px',
    height: '1350px',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  await browser.close();

  console.log(`PDF exported: ${pdfPath}`);
  console.log(`Slides: ${slideCount}`);
  console.log(`Ready for LinkedIn upload.`);
}

const htmlPath = process.argv[2];

if (!htmlPath) {
  console.error('Usage: node export.js <path-to-carousel.html>');
  console.error('Example: node export.js content/2026-03-06/carousel-what-so-what.html');
  process.exit(1);
}

exportCarousel(htmlPath);
