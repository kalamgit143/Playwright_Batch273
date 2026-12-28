import { ScorecardPage } from '../pages/scorecard.page';
import { ScorecardClient } from '../api/scorecard.client';
import { test as base } from '@playwright/test';
import { testData } from '../data/test-data';
import { HomePage, LiveScoresPage, RankingsPage, SchedulePage } from '../pages';
import { registerPopupHandlers } from '../utils/popup-handler';

type Fixtures = {
  scorecard: ScorecardPage;
  scoresApi: ScorecardClient;
  homePage: HomePage;
  liveScoresPage: LiveScoresPage;
  schedulePage: SchedulePage;
  rankingsPage: RankingsPage;
  data: typeof testData;
};

/**
 * Tests import { test, expect } from here, never from @playwright/test.
 * Fixtures only create objects: no navigation, no assertions.
 */
export const test = base.extend<Fixtures>({
  // Runs for every test: overlay handlers (consent dialogs, Google full-screen ad).
  page: async ({ page }, use) => {
    await registerPopupHandlers(page);
    await use(page);
  },
  scorecard: async ({ page }, use) => use(new ScorecardPage(page)),
  scoresApi: async ({ request }, use) => use(new ScorecardClient(request)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  liveScoresPage: async ({ page }, use) => use(new LiveScoresPage(page)),
  schedulePage: async ({ page }, use) => use(new SchedulePage(page)),
  rankingsPage: async ({ page }, use) => use(new RankingsPage(page)),
  data: async ({}, use) => use(testData),
});

export { expect } from '@playwright/test';
