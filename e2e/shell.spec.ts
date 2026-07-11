import { expect, test } from '@playwright/test';

const routes = [
  ['#/', 'A more personal way to find your beauty matches.'],
  ['#/profile', 'Profile experience coming in Phase 3'],
  ['#/preferences', 'Preference controls coming in Phase 4'],
  ['#/looks', 'Everyday and Night Out looks coming in Phase 4'],
  ['#/recommendations', 'Explainable recommendations coming in Phase 6'],
] as const;

for (const [route, heading] of routes) {
  test(`${route} renders without horizontal overflow`, async ({ page }) => {
    await page.goto(`/${route}`);
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);
  });
}

test('primary navigation and keyboard focus work', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('link', { name: 'Profile', exact: true }).click();
  await expect(page).toHaveURL(/#\/profile$/);
  await expect(
    page.getByRole('heading', { name: 'Profile experience coming in Phase 3' }),
  ).toBeVisible();
  await page.goto('about:blank');
  await page.goto('/#/profile');
  await page.locator('body').press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to main content' }),
  ).toBeFocused();
});
