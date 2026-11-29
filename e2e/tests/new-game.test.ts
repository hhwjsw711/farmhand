import { expect, test } from '@playwright/test'

import { openPage } from '../test-utils/open-page.js'

test('shows new game notifications', async ({ page }) => {
  await openPage(page)

  await expect(
    page.getByText('你新借了一笔贷款，当前余额为 $500.00。')
  ).toBeInViewport()
})
