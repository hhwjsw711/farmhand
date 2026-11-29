import { expect, test } from '@playwright/test'
import { openPage } from '../../test-utils/open-page.js'

test('can go online', async ({ page }) => {
  await openPage(page)

  await page.getByRole('checkbox', { name: '联机游戏' }).check()

  await expect(page.getByText('已连接到房间 global！')).toBeInViewport({
    timeout: 10_000,
  })
})
