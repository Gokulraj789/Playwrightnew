import { test, expect } from '@playwright/test';
import { ValsoftPage } from '../pages/valsoftpages';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.valsoftcorp.com/');
  await page.setViewportSize({ width: 1920, height: 950 });
});

test.describe('Valsoft Career Page Tests', () => {

  test('@smoke Navigate to career page', async ({ page }) => {
    const valsoftPage = new ValsoftPage(page);

    await test.step('Navigate to career page', async () => {
      await valsoftPage.navigateToCareersTab();

      await expect(valsoftPage.careerLink).toBeVisible();
      await expect(valsoftPage.jobOpeningsLink).toBeVisible();
    });
  });

  test('@regression Navigate to job openings and apply filters', async ({ page }) => {
    const valsoftPage = new ValsoftPage(page);

    await test.step('Open Job Openings', async () => {
      await expect(valsoftPage.jobOpeningsLink).toHaveText('Job Openings');
      await valsoftPage.clickOnJobOpenings();
    });

    await test.step('Scroll and select filters', async () => {
      await page.evaluate(() => window.scrollBy(0, 500));


      const rndCheckbox =
        await valsoftPage.selectAndAssertCheckboxes(
          'Recherche et Développement | Research & Development'
        );
      await expect(rndCheckbox).toBeChecked();
//changes
//scs

      const itCheckbox =
        await valsoftPage.selectAndAssertCheckboxes('TI | IT');
      await itCheckbox.scrollIntoViewIfNeeded();
      await expect(itCheckbox).toBeChecked();
    });

    await test.step('Validate job listing', async () => {
      await expect(valsoftPage.dataoperationsEngineerText)
        .toHaveText('Data Operations Engineer');
    });
  });

});
