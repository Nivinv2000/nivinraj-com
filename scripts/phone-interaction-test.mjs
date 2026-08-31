import { chromium } from '@playwright/test';

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const page = await context.newPage();
const errors = [];
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
page.on('pageerror', error => errors.push(error.message));
await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle' });
await page.waitForTimeout(200);
const posterVisibleBeforeVideo = await page.locator('img[src="/videos/hero-background-poster.jpg"]').evaluate(image => {
  const style = getComputedStyle(image);
  return image.complete && image.naturalWidth > 0 && style.display !== 'none';
});
const initialTransform = await page.locator('.will-change-transform').evaluate(track => track.style.transform);
await page.evaluate(() => {
  const touch = (x, y) => new Touch({ identifier: 7, target: document.body, clientX: x, clientY: y });
  const fire = (type, touches, changedTouches) => window.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches, targetTouches: touches, changedTouches }));
  const start = touch(330, 440);
  const move = touch(50, 440);
  fire('touchstart', [start], [start]);
  fire('touchmove', [move], [move]);
  fire('touchend', [], [move]);
});
await page.waitForTimeout(1000);
const movedTransform = await page.locator('.will-change-transform').evaluate(track => track.style.transform);
await page.screenshot({ path: 'qa-output/phone-interaction-fixed.png' });
console.log(JSON.stringify({ posterVisibleBeforeVideo, initialTransform, movedTransform, horizontalNavigationWorked: initialTransform !== movedTransform, errors }, null, 2));
await browser.close();
