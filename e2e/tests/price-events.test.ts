import { test, expect } from '@playwright/test'

import { randomStream } from '../../src/enums.js'
import { queueRandomNumbers } from '../test-utils/farmhand-debug-hook.js'
import { openPage } from '../test-utils/open-page.js'

test('should have random price events upon ending day', async ({ page }) => {
  await openPage(page)

  // Force a price event on the next day end: an event happens (below
  // PRICE_EVENT_CHANCE), it's for the first unlocked crop (carrot), and it's a
  // crash (below 0.5).
  await queueRandomNumbers(page, randomStream.PRICE_EVENT_CHANCE, [0])
  await queueRandomNumbers(page, randomStream.PRICE_EVENT_CROP, [0])
  await queueRandomNumbers(page, randomStream.PRICE_EVENT_TYPE, [0])

  await page.getByRole('button', { name: '结束这一天：保存进度并推进' }).click()

  await expect(page.locator('#root')).toContainText(
    '胡萝卜价格已跌至谷底！在价格恢复正常前先不要出售。'
  )
})
