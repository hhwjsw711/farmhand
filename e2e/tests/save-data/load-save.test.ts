import { test, expect } from '@playwright/test'

import { openPage } from '../../test-utils/open-page.js'

test('should load saved game', async ({ page }) => {
  await openPage(page)

  await page.getByLabel('结束这一天：保存进度并推进游戏。').first().click()

  const notificationLocator = page.getByText('你的贷款余额已增长到', {
    exact: false,
  })
  await expect(notificationLocator).toBeVisible()

  await page.reload()

  // Assert that the notification is visible again after reload
  const notificationAfter刷新 = page.getByText('你的贷款余额已增长到', {
    exact: false,
  })
  await expect(notificationAfter刷新).toBeVisible()
})
