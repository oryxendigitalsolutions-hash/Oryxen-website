const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACTS_DIR = 'C:\\Users\\zaidc\\.gemini\\antigravity-ide\\brain\\fa7c90a4-9b75-45d5-a66e-a5a06dbfa123';

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900, isMobile: false },
  { name: 'laptop-1280', width: 1280, height: 800, isMobile: false },
  { name: 'tablet-768', width: 768, height: 1024, isMobile: true },
  { name: 'mobile-390', width: 390, height: 844, isMobile: true },
  { name: 'small-mobile-360', width: 360, height: 800, isMobile: true }
];

async function runAudit() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  console.log('Browser launched successfully');
  const results = [];

  for (const vp of VIEWPORTS) {
    const page = await browser.newPage();
    await page.setViewport({
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      isMobile: vp.isMobile,
      hasTouch: vp.isMobile
    });

    console.log(`\nTesting viewport: ${vp.name} (${vp.width}x${vp.height})...`);
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 30000 });

    // Initial wait
    await new Promise(r => setTimeout(r, 800));

    // Scroll through each section to trigger all in-view animations
    const sectionIds = ['home', 'services', 'about', 'portfolio', 'process', 'contact'];
    for (const id of sectionIds) {
      await page.evaluate((secId) => {
        const el = document.getElementById(secId);
        if (el) el.scrollIntoView({ behavior: 'auto' });
      }, id);
      await new Promise(r => setTimeout(r, 250));
    }

    // Scroll back to top for hero screenshot
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(r => setTimeout(r, 500));

    // Check horizontal scroll / overflow
    const overflowInfo = await page.evaluate(() => {
      const docWidth = document.documentElement.scrollWidth;
      const winWidth = window.innerWidth;
      const elementsWithOverflow = [];

      document.querySelectorAll('*').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.right > winWidth + 1) {
          elementsWithOverflow.push({
            tag: el.tagName,
            id: el.id,
            className: (el.className || '').toString().slice(0, 50),
            right: Math.round(rect.right),
            excess: Math.round(rect.right - winWidth)
          });
        }
      });

      return {
        hasHorizontalScroll: docWidth > winWidth,
        docWidth,
        winWidth,
        overflowingElementsCount: elementsWithOverflow.length,
        topOverflowing: elementsWithOverflow.slice(0, 5)
      };
    });

    console.log(`Overflow status for ${vp.name}:`, JSON.stringify(overflowInfo));

    // Save hero/above-the-fold screenshot
    const heroScreenshotPath = path.join(ARTIFACTS_DIR, `audit_${vp.name}_hero.png`);
    await page.screenshot({ path: heroScreenshotPath });
    console.log(`Saved hero screenshot to: ${heroScreenshotPath}`);

    // If mobile or tablet, test mobile menu drawer
    if (vp.isMobile) {
      try {
        const menuBtn = await page.$('button[aria-label="Open navigation menu"]');
        if (menuBtn) {
          await menuBtn.click();
          await new Promise(r => setTimeout(r, 450));
          const menuScreenshotPath = path.join(ARTIFACTS_DIR, `audit_${vp.name}_menu.png`);
          await page.screenshot({ path: menuScreenshotPath });
          console.log(`Saved menu screenshot to: ${menuScreenshotPath}`);
          // Close menu
          const closeBtn = await page.$('button[aria-label="Close menu"]');
          if (closeBtn) {
            await closeBtn.click();
            await new Promise(r => setTimeout(r, 300));
          }
        }
      } catch (err) {
        console.error(`Error opening menu on ${vp.name}:`, err.message);
      }
    }

    // Capture full-page screenshot
    const fullScreenshotPath = path.join(ARTIFACTS_DIR, `audit_${vp.name}_full.png`);
    await page.screenshot({ path: fullScreenshotPath, fullPage: true });
    console.log(`Saved full page screenshot to: ${fullScreenshotPath}`);

    results.push({
      viewport: vp,
      overflow: overflowInfo
    });

    await page.close();
  }

  await browser.close();
  console.log('\nAudit complete. All viewports processed.');
}

runAudit().catch(err => {
  console.error('Audit run failed:', err);
  process.exit(1);
});
