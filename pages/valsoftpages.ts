import type { Page, Locator, expect } from '@playwright/test';

export class ValsoftPage {
  readonly page: Page;   
  readonly careerLink: Locator;
  readonly jobOpeningsLink: Locator;
  readonly dataoperationsEngineerText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.careerLink = this.page.locator('#menu-item-17147');
    this.jobOpeningsLink = this.careerLink.getByText('Job Openings', { exact: true });    
    this.dataoperationsEngineerText = this.page.locator("//h2[text()='Data Operations Engineer ']");  
  }

  // Hover over Careers menu
  async navigateToCareersTab() {
    await this.careerLink.hover();
  }

  // Click Job Openings link
  async clickOnJobOpenings() {
    await this.jobOpeningsLink.click();
  }

  async selectAndAssertCheckboxes(optionName: string ) {
      const checkboxx = this.page.locator(`input[value="${optionName}"]`);
      await checkboxx.click();
      return checkboxx;
  
  }}

