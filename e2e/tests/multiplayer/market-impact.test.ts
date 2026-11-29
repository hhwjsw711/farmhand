import { expect, test } from '@playwright/test'

import { openPage } from '../../test-utils/open-page.js'

test('can go online', async ({ page }) => {
  await openPage(page)

  await page.getByRole('checkbox', { name: '联机游戏' }).check()

  await expect(page.getByText('已连接到房间 global！')).toBeInViewport({
    timeout: 10_000,
  })

  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 商店' }).click()
  await page.getByRole('button', { name: '购买' }).click()
  await page.getByRole('button', { name: '结束这一天：保存进度并推进' }).click()
  await expect(page.locator('#root')).toContainText('影响了市场！')
})
