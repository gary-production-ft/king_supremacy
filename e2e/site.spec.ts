import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/journey',
  '/discography',
  '/album/champagne-talk',
  '/track/maan-meri-jaan',
  '/collaborations',
  '/visuals',
  '/legacy',
  '/credits',
] as const;

test.describe('KING — BEYOND THE CROWN E2E & Accessibility', () => {
  test('renders every primary route with zero console errors and passes axe WCAG AA', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(err.message);
    });

    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const route of ROUTES) {
      await page.goto(route);
      await expect(page.locator('main')).toBeVisible();
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
        .analyze();
      expect(results.violations, `Axe violations on ${route}`).toEqual([]);
    }

    expect(consoleErrors).toEqual([]);
  });

  test('homepage CTA scrolls to Section 2 (The Beginning)', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'KING', level: 1 })).toBeVisible({
      timeout: 10000,
    });
    await page.getByRole('button', { name: /explore the journey/i }).click();
    await expect(page.locator('#the-beginning')).toBeInViewport();
  });

  test('legacy /music routes redirect cleanly to /discography and /album/:slug', async ({
    page,
  }) => {
    await page.goto('/music');
    await expect(page).toHaveURL(/\/discography$/);

    await page.goto('/music/champagne-talk');
    await expect(page).toHaveURL(/\/album\/champagne-talk$/);
    await expect(page.getByRole('heading', { name: 'Champagne Talk', level: 1 })).toBeVisible();
  });

  test('timeline supports chapter selection and hash deep links', async ({ page }) => {
    await page.goto('/journey#champagne-talk');
    const champagneBtn = page.getByRole('button', { name: /champagne talk/i });
    await expect(champagneBtn).toHaveAttribute('aria-current', 'step', { timeout: 10000 });
  });

  test('discography filters sync with URL params, vinyl player works, and unknown slug shows 404', async ({
    page,
  }) => {
    await page.goto('/discography');
    await page.getByLabel(/format/i).selectOption('album');
    await expect(page).toHaveURL(/format=album/);

    await page.goto('/album/champagne-talk');
    await page.getByRole('button', { name: /spin record/i }).click();
    await expect(page.getByRole('button', { name: /disengage needle/i })).toBeVisible();

    await page.goto('/album/non-existent-release');
    await expect(page.getByRole('heading', { name: /frame not found/i })).toBeVisible();
  });

  test('visuals category tabs update URL params', async ({ page }) => {
    await page.goto('/visuals');
    await page.getByRole('tab', { name: /music videos/i }).click();
    await expect(page).toHaveURL(/category=music-video/);
  });

  test('mobile navigation opens and closes with Escape at 360px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');
    await page.getByRole('button', { name: /open navigation menu/i }).click();
    const dialog = page.getByRole('dialog', { name: /mobile navigation/i });
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('unknown route renders 404 page', async ({ page }) => {
    await page.goto('/non-existent-route');
    await expect(page.getByRole('heading', { name: /frame not found/i })).toBeVisible();
  });
});
