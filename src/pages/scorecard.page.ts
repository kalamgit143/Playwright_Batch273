import { expect } from '@playwright/test';
import { BasePage } from './base.page';
import { match } from '../config/env';
import type { Total } from '../api/scorecard.client';

export class ScorecardPage extends BasePage {
  protected readonly pageKey = 'scorecard' as const;

  async open() {
    if (!match.id) throw Error('Invalid CRICBUZZ_UI_URL: expected a scorecard with a match ID');
    await this.goto(match.ui.href);
    await expect(this.page).toHaveURL(url => url.origin === match.ui.origin &&
      url.pathname.startsWith('/live-cricket-scorecard/' + match.id + '/'));
    await expect(this.page).toHaveTitle(/scorecard/i);
  }

  async total(innings: 1 | 2): Promise<Total> {
    const ordinal = innings === 1 ? '1st' : '2nd';
    const tab = this.page.getByText(new RegExp('^.+? \\(' + ordinal + ' Inn\\)$'));
    const section = this.page.locator('[id^="scard-team-"][id$="-innings-' + innings + '"]');
    const label = section.getByText('Total', { exact: true });
    if (!(await label.isVisible())) await tab.click({ timeout: match.timeout });
    await expect(label).toBeVisible({ timeout: match.timeout });
    const value = label.locator('..').locator('span').filter({ hasText: /^\d+\s*[-/]\s*\d+$/ });
    await expect(value).toBeVisible();
    const [runs, wickets] = (await value.innerText()).split(/[-/]/).map(Number);
    expect(wickets).toBeLessThanOrEqual(10);
    return { runs, wickets };
  }
}
