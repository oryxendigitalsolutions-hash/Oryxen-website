const puppeteer = require('puppeteer-core');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testDrawer() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 500));

  console.log('Finding menu button...');
  const btn = await page.$('button[aria-label="Open navigation menu"]');
  console.log('Button found:', !!btn);

  if (btn) {
    const isVisible = await page.evaluate(b => {
      const rect = b.getBoundingClientRect();
      const style = window.getComputedStyle(b);
      return {
        display: style.display,
        visibility: style.visibility,
        width: rect.width,
        height: rect.height,
        top: rect.top,
        left: rect.left
      };
    }, btn);
    console.log('Button style and rect:', isVisible);

    console.log('Clicking button...');
    await btn.click();
    await new Promise(r => setTimeout(r, 600));

    const drawer = await page.$('#mobile-navigation');
    console.log('Drawer found in DOM:', !!drawer);
    if (drawer) {
      const drawerMetrics = await page.evaluate(d => {
        const style = window.getComputedStyle(d);
        const rect = d.getBoundingClientRect();
        return {
          display: style.display,
          opacity: style.opacity,
          height: rect.height,
          links: Array.from(d.querySelectorAll('a')).map(a => a.innerText.trim())
        };
      }, drawer);
      console.log('Drawer metrics:', drawerMetrics);
    }
  }

  await browser.close();
}

testDrawer().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
