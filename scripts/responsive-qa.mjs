import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const url = 'http://127.0.0.1:3000';
const outputDir = 'qa-output/screenshots';
const viewports = [
  { name: 'desktop-1920', width: 1920, height: 1080, touch: false },
  { name: 'laptop-1440', width: 1440, height: 900, touch: false },
  { name: 'tablet-landscape', width: 1180, height: 820, touch: true },
  { name: 'tablet-portrait', width: 820, height: 1180, touch: true },
  { name: 'phone-portrait', width: 390, height: 844, touch: true },
  { name: 'phone-landscape', width: 844, height: 390, touch: true },
];

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];

for (const spec of viewports) {
  const context = await browser.newContext({ viewport: { width: spec.width, height: spec.height }, isMobile: spec.touch, hasTouch: spec.touch });
  const page = await context.newPage();
  const errors = [];
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  const heroVideo = page.locator('video').first();
  await heroVideo.waitFor({ state: 'attached' });
  const initialTime = await heroVideo.evaluate(video => video.currentTime);
  if (spec.touch) {
    await page.evaluate(({ width, height }) => {
      const dispatchTouch = (type, x) => {
        const touch = new Touch({ identifier: 1, target: document.body, clientX: x, clientY: height * 0.48 });
        window.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: type === 'touchend' ? [] : [touch], targetTouches: type === 'touchend' ? [] : [touch], changedTouches: [touch] }));
      };
      dispatchTouch('touchstart', width * 0.08);
      dispatchTouch('touchmove', width * 0.92);
    }, { width: spec.width, height: spec.height });
  } else {
    await page.mouse.move(spec.width * 0.08, spec.height * 0.48, { steps: 8 });
    await page.waitForTimeout(150);
    await page.mouse.move(spec.width * 0.92, spec.height * 0.48, { steps: 12 });
  }
  await page.waitForTimeout(400);
  const scrubTime = await heroVideo.evaluate(video => video.currentTime);
  if (spec.touch) {
    await page.evaluate(() => window.dispatchEvent(new TouchEvent('touchend', { bubbles: true })));
  } else {
    await page.evaluate(() => window.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true, clientX: -1, clientY: -1 })));
  }
  await page.waitForTimeout(650);
  const resetTime = await heroVideo.evaluate(video => video.currentTime);
  await page.screenshot({ path: `${outputDir}/${spec.name}-hero.png` });

  await page.evaluate(() => (window).__scrollHorizontalTo(1));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${outputDir}/${spec.name}-work.png` });
  const card = page.locator('button').filter({ hasText: 'WATCH VIDEO' }).first();
  await card.click({ force: true });
  await page.waitForTimeout(250);
  const modalOpened = await page.locator('[role="dialog"], .fixed.inset-0.z-50').count() > 0;
  await page.keyboard.press('Escape');

  await page.evaluate(() => (window).__scrollHorizontalTo(3));
  await page.waitForTimeout(1100);
  const connectButton = page.locator('button', { hasText: "Let's Connect" }).last();
  await connectButton.click({ force: true });
  await page.waitForTimeout(300);
  const contactRevealed = await page.locator('text=@nivin.edits').count() > 0;
  if (spec.name === 'phone-landscape') {
    await page.locator('[data-native-scroll]').last().evaluate(element => { element.scrollTop = element.scrollHeight; });
    await page.waitForTimeout(200);
  }
  const fieldsVisible = await page.locator('input, select, textarea').evaluateAll(fields => fields.every(field => {
    const rect = field.getBoundingClientRect();
    return rect.width > 0 && rect.left >= 0 && rect.right <= window.innerWidth && rect.top >= 0 && rect.bottom <= window.innerHeight;
  }));
  await page.screenshot({ path: `${outputDir}/${spec.name}-contact.png` });

  const metrics = await page.evaluate(() => {
    const overflowing = [...document.querySelectorAll('body *')].filter(element => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return style.visibility !== 'hidden' && rect.width > window.innerWidth + 1 && !element.closest('.will-change-transform') && element.tagName !== 'VIDEO';
    }).slice(0, 15).map(element => ({ tag: element.tagName, className: element.className, width: Math.round(element.getBoundingClientRect().width) }));
    return { viewport: { width: innerWidth, height: innerHeight }, overflowing, bodyOverflow: getComputedStyle(document.body).overflow };
  });
  results.push({ name: spec.name, input: spec.touch ? 'touch' : 'mouse', initialTime, scrubTime, resetTime, scrubChanged: Math.abs(scrubTime - initialTime) > 0.1, resetToDefault: Math.abs(resetTime - initialTime) < 0.25, modalOpened, contactRevealed, fieldsVisible, errors, metrics });
  await context.close();
}
await browser.close();
console.log(JSON.stringify(results, null, 2));
