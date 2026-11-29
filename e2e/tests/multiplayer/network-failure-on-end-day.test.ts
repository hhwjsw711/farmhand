import { expect, test } from '@playwright/test'

import { openPage } from '../../test-utils/open-page.js'

test('shows network error when attempting to end day in multiplayer while offline', async ({
  page,
  context,
}) => {
  await openPage(page)

  await page.getByRole('checkbox', { name: '联机游戏' }).check()

  await expect(page.getByText('已连接到房间 global！')).toBeInViewport({
    timeout: 10_000,
  })

  await context.setOffline(true)

  await page.getByRole('button', { name: '结束这一天：保存进度并推进' }).click()
  await page.getByRole('button', { name: '打开农夫日志 (l)' }).click()

  await expect(page.locator('#root')).toContainText(
    'There was an issue connecting to the server. Please try again in a moment.',
    { timeout: 10_000 }
  )
})
