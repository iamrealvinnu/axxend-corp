import fs from 'node:fs';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';

const SCREENSHOT_DIR =
  '/Users/gdinexus/.gemini/antigravity-cli/brain/e937757b-91e6-48da-804a-508370857933/screenshots';

function trackRuntimeErrors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const dialogs: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });
  page.on('dialog', async (dialog) => {
    dialogs.push(dialog.message());
    await dialog.dismiss();
  });

  return { consoleErrors, pageErrors, dialogs };
}

async function scrollPageAndVerifyImages(page: Page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.65));
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 250));
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);

  const broken = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
      const style = window.getComputedStyle(img);
      const isMarqueeDup = Boolean(img.closest('[data-marquee-duplicate="true"]'));
      return style.display !== 'none' && img.offsetParent !== null && !isMarqueeDup;
    });
    return {
      total: imgs.length,
      broken: imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src')),
    };
  });

  expect(broken.total).toBeGreaterThan(0);
  expect(broken.broken, `Broken images found: ${broken.broken.join(', ')}`).toEqual([]);
}

test.describe('Axxend Corporation — Phase 1 Quality & Behavioral Verification', () => {
  test('Home and Products pages load cleanly with static HTML, zero console errors, and valid images', async ({
    page,
  }) => {
    const errors = trackRuntimeErrors(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/Axxend Corporation/i);
    await expect(page.locator('h1')).toContainText("We build what's next.");
    await expect(page.locator('h1')).toBeVisible();

    const homeHtml = await page.content();
    expect(homeHtml).toContain('Healthneutron');
    expect(homeHtml).toContain('Accra');
    expect(homeHtml).toContain('Port Louis');
    expect(homeHtml).toContain('Monrovia');

    await scrollPageAndVerifyImages(page);

    await page.getByRole('link', { name: 'Products', exact: true }).first().click();
    await expect(page).toHaveURL(/\/products\/?$/);
    await expect(page.locator('h1')).toContainText('Built for the real world.');
    await expect(page.locator('h1')).toBeVisible();

    await scrollPageAndVerifyImages(page);

    expect(errors.consoleErrors).toEqual([]);
    expect(errors.pageErrors).toEqual([]);
    expect(errors.dialogs).toEqual([]);
  });

  test('Primary navigation enforces Phase 1 scope and keeps inactive controls inert', async ({
    page,
  }) => {
    const errors = trackRuntimeErrors(page);
    await page.goto('/');

    const nav = page.getByRole('navigation', { name: 'Primary Navigation' });
    for (const label of [
      'Home',
      'Our Services',
      'Products',
      'Our Company',
      'FAQs',
      'Get in Touch',
    ]) {
      await expect(nav.getByText(label, { exact: true })).toBeVisible();
    }

    const startUrl = page.url();
    for (const inactiveLabel of ['Our Services', 'Our Company', 'FAQs', 'Get in Touch']) {
      const inactiveEl = nav.getByText(inactiveLabel, { exact: true });
      await expect(inactiveEl).toHaveAttribute('aria-disabled', 'true');
      await inactiveEl.click({ force: true });
      expect(page.url()).toBe(startUrl);
    }

    await nav.getByRole('link', { name: 'Products' }).click();
    await expect(page).toHaveURL(/\/products\/$/);
    await nav.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL(/\/$/);

    expect(errors.dialogs).toEqual([]);
    expect(errors.pageErrors).toEqual([]);
  });

  test('Dark and Light themes switch, persist across reloads, and support adaptive Lite mode', async ({
    page,
  }) => {
    await page.goto('/');
    const toggle = page.getByTestId('theme-toggle').first();
    const initialTheme = await page.evaluate(() =>
      document.documentElement.getAttribute('data-theme'),
    );
    expect(['dark', 'light']).toContain(initialTheme);

    await toggle.click();
    const toggledTheme = initialTheme === 'dark' ? 'light' : 'dark';
    await expect(page.locator('html')).toHaveAttribute('data-theme', toggledTheme);

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', toggledTheme);

    const tierBtn = page.getByTestId('experience-tier-toggle').first();
    await tierBtn.scrollIntoViewIfNeeded();
    await expect(tierBtn).toBeVisible();
    await tierBtn.click(); // auto -> high
    await expect(page.locator('html')).toHaveAttribute('data-tier', 'high');
    await tierBtn.click(); // high -> balanced
    await expect(page.locator('html')).toHaveAttribute('data-tier', 'balanced');
    await tierBtn.click(); // balanced -> lite
    await expect(page.locator('html')).toHaveAttribute('data-tier', 'lite');
  });

  test('Reduced-motion preference automatically activates Lite tier without blocking content', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-reduced-motion', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-tier', 'lite');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('Home interactive Ecosystem Constellation, Featured Stage, and Global Map respond to interaction', async ({
    page,
  }) => {
    await page.goto('/');

    const ecosystem = page.locator('#ecosystem');
    await ecosystem.scrollIntoViewIfNeeded();
    await expect(async () => {
      await ecosystem
        .getByRole('group', { name: 'Capability discipline selector' })
        .getByRole('button', { name: 'Predictive Intelligence' })
        .click();
      await expect(
        ecosystem.locator('[aria-live="polite"] h3', { hasText: 'Predictive Intelligence' }),
      ).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 5000 });

    const featuredTab = page.getByRole('tab', { name: /iVisit/i });
    await featuredTab.scrollIntoViewIfNeeded();
    await expect(async () => {
      await featuredTab.click();
      await expect(featuredTab).toHaveAttribute('aria-selected', 'true', { timeout: 1000 });
    }).toPass({ timeout: 5000 });
    await expect(page.getByRole('link', { name: /Explore iVisit/i })).toHaveAttribute(
      'href',
      '/products/#ivisit',
    );

    const mauritiusBtn = page
      .getByRole('group', { name: 'Select regional office' })
      .getByRole('button', { name: /Port Louis, Mauritius/i });
    await mauritiusBtn.scrollIntoViewIfNeeded();
    await mauritiusBtn.click();
    await expect(
      page
        .getByRole('definition')
        .filter({ hasText: '5th Floor, Barkly Wharf, Le Caudan Waterfront' }),
    ).toBeVisible();
  });

  test('Products exhibition demos, dynamic category filters, search, and Spotlight dialog work accessibly', async ({
    page,
  }) => {
    const errors = trackRuntimeErrors(page);

    await page.goto('/');
    await page.getByTestId('hero-primary-cta').click();
    await expect(page).toHaveURL(/\/products\/$/);

    const hnDemo = page.getByTestId('demo-healthneutron');
    await hnDemo.scrollIntoViewIfNeeded();
    await expect(async () => {
      await hnDemo.getByRole('tab', { name: 'Diagnostics & Results' }).click();
      await expect(hnDemo.getByText(/Routine Wellness Panel/i)).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 5000 });

    const ivDemo = page.getByTestId('demo-ivisit');
    await ivDemo.scrollIntoViewIfNeeded();
    await expect(async () => {
      await ivDemo.getByRole('button', { name: 'Advance Visitor Flow' }).click();
      await expect(ivDemo.getByText('Identity Confirmed')).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 5000 });

    const stDemo = page.getByTestId('demo-stratify');
    await stDemo.scrollIntoViewIfNeeded();
    await expect(async () => {
      await stDemo.getByRole('button', { name: 'Order Fulfillment' }).click();
      await expect(stDemo.getByText('Sample Apex Microfinance')).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 5000 });

    const mailSmsToggle = page.getByTestId('enterprise-toggle-mail-to-sms');
    await mailSmsToggle.scrollIntoViewIfNeeded();
    await expect(async () => {
      await mailSmsToggle.click();
      await expect(page.getByTestId('demo-mail-to-sms')).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 5000 });

    const discovery = page.locator('#product-discovery');
    await discovery.scrollIntoViewIfNeeded();
    await expect(async () => {
      await discovery.getByRole('tab', { name: /Communication/i }).click();
      await expect(page.getByTestId('product-count-status')).toContainText('Showing 2 of 9', {
        timeout: 1000,
      });
    }).toPass({ timeout: 5000 });

    await page.getByTestId('product-search-input').fill('zzz-no-match');
    await expect(page.getByTestId('product-empty-state')).toBeVisible();
    await page.getByRole('button', { name: 'Reset Filters' }).click();
    await expect(page.getByTestId('product-count-status')).toContainText('Showing 9 of 9');

    const trigger = page.getByTestId('catalog-spotlight-stratify');
    await trigger.scrollIntoViewIfNeeded();
    await trigger.focus();
    await trigger.click();

    const dialog = page.getByTestId('product-spotlight-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Stratify' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    await page.goBack();
    await expect(page).toHaveURL(/\/$/);

    expect(errors.consoleErrors).toEqual([]);
    expect(errors.pageErrors).toEqual([]);
  });

  test('Responsive viewports have zero horizontal overflow and mobile drawer works cleanly', async ({
    page,
  }) => {
    const viewports = [
      { width: 320, height: 568 },
      { width: 375, height: 812 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of ['/', '/products/']) {
        await page.goto(route, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow, `Overflow detected on ${route} at ${vp.width}px`).toBe(false);
      }
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByTestId('mobile-menu-trigger').click();
    const mobileNav = page.getByRole('navigation', { name: 'Mobile Navigation' });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Products' })).toBeVisible();
    await mobileNav.getByRole('link', { name: 'Products' }).click();
    await expect(page).toHaveURL(/\/products\/$/);
  });

  test('Accessibility semantics, landmarks, skip link, and heading hierarchy are valid', async ({
    page,
  }) => {
    for (const route of ['/', '/products/']) {
      await page.goto(route);
      const a11yAudit = await page.evaluate(() => {
        const h1s = document.querySelectorAll('h1').length;
        const main = document.querySelectorAll('main').length;
        const skipLink = Boolean(document.querySelector('a.skip-link[href="#main-content"]'));
        const missingAlt = Array.from(document.querySelectorAll('img')).filter(
          (img) => !img.hasAttribute('alt'),
        ).length;
        return { h1s, main, skipLink, missingAlt };
      });
      expect(a11yAudit).toEqual({ h1s: 1, main: 1, skipLink: true, missingAlt: 0 });
    }
  });

  test('CMS admin endpoint serves noindex configuration cleanly', async ({ page }) => {
    const resp = await page.goto('/admin/');
    expect(resp?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
  });

  test('Performance budget, throttled network telemetry, and visual review screenshots (Chromium)', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'CDP throttling & canonical screenshots run on Chromium');

    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    // 1. Capture Desktop (1440x900) & Mobile (390x844) in Dark & Light themes
    for (const theme of ['dark', 'light'] as const) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.evaluate((t) => {
        localStorage.setItem('axxend-theme-preference', t);
        document.documentElement.setAttribute('data-theme', t);
        document.documentElement.style.colorScheme = t;
      }, theme);
      await page.waitForTimeout(250);
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `home-desktop-${theme}.png`),
        fullPage: false,
      });

      await page.goto('/products/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(250);
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `products-desktop-${theme}.png`),
        fullPage: false,
      });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `home-mobile-${theme}.png`),
        fullPage: false,
      });
    }

    // 2. Uncached Constrained Network & CPU Throttling Measurement (Fast 3G + 4x CPU)
    await page.setViewportSize({ width: 390, height: 844 });
    const client = await page.context().newCDPSession(page);
    await client.send('Network.enable');
    await client.send('Network.setCacheDisabled', { cacheDisabled: true });
    await client.send('Network.emulateNetworkConditions', {
      offline: false,
      downloadThroughput: (1.6 * 1024 * 1024) / 8,
      uploadThroughput: (750 * 1024) / 8,
      latency: 150,
    });
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });

    await page.goto('/', { waitUntil: 'load' });
    const metrics = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as
        PerformanceNavigationTiming | undefined;
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      const scriptResources = resources.filter(
        (r) => r.initiatorType === 'script' || r.name.includes('.js'),
      );
      const jsTransferBytes = scriptResources.reduce((acc, r) => acc + (r.transferSize || 0), 0);
      const jsDecodedBytes = scriptResources.reduce((acc, r) => acc + (r.decodedBodySize || 0), 0);
      const totalTransferBytes =
        (nav?.transferSize || 0) + resources.reduce((acc, r) => acc + (r.transferSize || 0), 0);
      const paintEntries = performance.getEntriesByType('paint');
      const fcp = paintEntries.find((p) => p.name === 'first-contentful-paint')?.startTime ?? 0;
      return {
        domContentLoadedMs: Math.round(nav?.domContentLoadedEventEnd ?? 0),
        loadEventMs: Math.round(nav?.loadEventEnd ?? 0),
        fcpMs: Math.round(fcp),
        jsTransferBytes,
        jsDecodedBytes,
        totalTransferBytes,
      };
    });

    console.log('THROTTLED_MOBILE_METRICS:', JSON.stringify(metrics));
    expect(metrics.fcpMs).toBeLessThan(2500);
    expect(metrics.jsTransferBytes).toBeLessThan(155 * 1024);
  });
});
