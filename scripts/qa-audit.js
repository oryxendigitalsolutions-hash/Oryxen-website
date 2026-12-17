const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function runQA() {
  console.log('--- Starting Complete QA Pass for Oryxen Studios Website ---');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  const consoleMessages = [];
  const networkErrors = [];

  page.on('console', msg => {
    const type = msg.type();
    const text = msg.text();
    consoleMessages.push({ type, text });
    if (type === 'error') {
      console.error(`[Browser Console Error]: ${text}`);
    }
  });

  page.on('pageerror', err => {
    networkErrors.push({ type: 'pageerror', message: err.message });
    console.error(`[Browser Page Error]: ${err.message}`);
  });

  page.on('requestfailed', req => {
    networkErrors.push({
      type: 'requestfailed',
      url: req.url(),
      errorText: req.failure() ? req.failure().errorText : 'Unknown failure'
    });
    console.error(`[Network Request Failed]: ${req.url()}`);
  });

  await page.setViewport({ width: 1440, height: 900 });
  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 30000 });

  // 1. Check SEO and Metadata
  console.log('\n1. Checking SEO & Metadata...');
  const metadata = await page.evaluate(() => {
    const title = document.title;
    const desc = document.querySelector('meta[name="description"]')?.content;
    const ogTitle = document.querySelector('meta[property="og:title"]')?.content;
    const ogDesc = document.querySelector('meta[property="og:description"]')?.content;
    const ogType = document.querySelector('meta[property="og:type"]')?.content;
    const favicon = document.querySelector('link[rel="icon"]')?.href || document.querySelector('link[rel*="icon"]')?.href;
    const h1Count = document.querySelectorAll('h1').length;
    const h1Text = document.querySelector('h1')?.innerText?.trim();

    return { title, desc, ogTitle, ogDesc, ogType, favicon, h1Count, h1Text };
  });
  console.log('Metadata findings:', metadata);

  // 2. Check Section Anchors
  console.log('\n2. Checking Section Anchors...');
  const anchors = ['home', 'services', 'about', 'portfolio', 'process', 'contact'];
  const anchorStatus = await page.evaluate((ids) => {
    return ids.map(id => {
      const el = document.getElementById(id);
      return {
        id,
        exists: !!el,
        tagName: el ? el.tagName : null,
        topOffset: el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null
      };
    });
  }, anchors);
  console.log('Section anchors status:', anchorStatus);

  // 3. Check All Images (Broken links, natural dimensions)
  console.log('\n3. Checking Image Loading...');
  const imageResults = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map(img => ({
      src: img.currentSrc || img.src,
      alt: img.alt,
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      isBroken: img.complete && img.naturalWidth === 0
    }));
  });
  const brokenImages = imageResults.filter(img => img.isBroken);
  console.log(`Total images checked: ${imageResults.length}. Broken images: ${brokenImages.length}`);
  if (brokenImages.length > 0) {
    console.error('Broken images:', brokenImages);
  }

  // 4. Check Navigation Links & Buttons
  console.log('\n4. Checking Navigation Links & Buttons...');
  const linksInfo = await page.evaluate(() => {
    const allLinks = Array.from(document.querySelectorAll('a')).map(a => ({
      text: a.innerText.trim().replace(/\n/g, ' '),
      href: a.getAttribute('href'),
      ariaLabel: a.getAttribute('aria-label')
    }));

    const buttons = Array.from(document.querySelectorAll('button')).map(b => ({
      text: b.innerText.trim().replace(/\n/g, ' '),
      ariaLabel: b.getAttribute('aria-label'),
      type: b.getAttribute('type')
    }));

    return { allLinks, buttons };
  });
  console.log(`Found ${linksInfo.allLinks.length} links and ${linksInfo.buttons.length} buttons.`);

  // 5. Check Portfolio Modal Interaction
  console.log('\n5. Testing Portfolio Modal Interaction...');
  let modalWorking = false;
  try {
    const projectCards = await page.$$('button[type="button"]');
    for (const card of projectCards) {
      const text = await page.evaluate(el => el.innerText, card);
      if (text.includes('CRM Dashboard') || text.includes('Fitness')) {
        await card.click();
        await new Promise(r => setTimeout(r, 400));
        const modal = await page.$('div[role="dialog"]');
        if (modal) {
          modalWorking = true;
          console.log('Portfolio modal successfully opened!');
          // Press Escape to close
          await page.keyboard.press('Escape');
          await new Promise(r => setTimeout(r, 300));
          console.log('Portfolio modal closed via Escape key.');
        }
        break;
      }
    }
  } catch (err) {
    console.error('Portfolio modal test error:', err.message);
  }

  // 6. Test Mobile Menu on Mobile Viewport
  console.log('\n6. Testing Mobile Navigation Drawer...');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 400));
  let mobileMenuWorking = false;
  try {
    const menuBtn = await page.$('button[aria-label="Open navigation menu"]');
    if (menuBtn) {
      await menuBtn.click();
      await new Promise(r => setTimeout(r, 600));
      const drawer = await page.$('#mobile-navigation');
      const isVisible = drawer ? await page.evaluate(d => {
        const rect = d.getBoundingClientRect();
        return rect.height > 100 && window.getComputedStyle(d).display !== 'none';
      }, drawer) : false;
      if (isVisible) {
        mobileMenuWorking = true;
        console.log('Mobile menu drawer opened successfully!');
        // Click close
        const closeBtn = await page.$('button[aria-label="Close menu"]');
        if (closeBtn) {
          await closeBtn.click();
          await new Promise(r => setTimeout(r, 400));
          console.log('Mobile menu closed successfully.');
        }
      } else {
        console.log('Mobile menu drawer not visible after click.');
      }
    } else {
      console.log('Menu button not found.');
    }
  } catch (err) {
    console.error('Mobile menu test error:', err.message);
  }

  // 7. Check Keyboard Focus & Tab Navigation
  console.log('\n7. Testing Keyboard Navigation...');
  await page.setViewport({ width: 1440, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  const focusOrder = [];
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => {
      const el = document.activeElement;
      return {
        tag: el.tagName,
        text: el.innerText ? el.innerText.slice(0, 30).trim() : '',
        ariaLabel: el.getAttribute('aria-label'),
        href: el.getAttribute('href')
      };
    });
    focusOrder.push(focused);
  }
  console.log('Initial Tab focus sequence:', focusOrder);

  // 8. Check Reduced Motion
  console.log('\n8. Testing Reduced Motion...');
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 500));
  console.log('Page loaded successfully with prefers-reduced-motion: reduce.');

  // 9. Check 404 Route
  console.log('\n9. Testing Not Found (404) Route...');
  const notFoundRes = await page.goto('http://localhost:3000/non-existent-page-test', { waitUntil: 'networkidle0' });
  const notFoundStatus = notFoundRes.status();
  const notFoundText = await page.evaluate(() => document.body.innerText.slice(0, 200));
  console.log(`404 route status: ${notFoundStatus}, content sample: "${notFoundText.replace(/\n/g, ' ')}"`);

  // Final Summary
  const summary = {
    metadata,
    anchorStatus,
    totalImages: imageResults.length,
    brokenImagesCount: brokenImages.length,
    modalWorking,
    mobileMenuWorking,
    consoleErrorsCount: consoleMessages.filter(m => m.type === 'error').length,
    networkErrorsCount: networkErrors.length,
    notFoundStatus
  };

  console.log('\n--- QA Audit Summary ---');
  console.log(JSON.stringify(summary, null, 2));

  await browser.close();
  return summary;
}

runQA().catch(err => {
  console.error('QA script failed:', err);
  process.exit(1);
});
