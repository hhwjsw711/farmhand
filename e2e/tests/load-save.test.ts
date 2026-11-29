import { test, expect } from '@playwright/test'

import { randomStream } from '../../src/enums.js'
import { queueRandomNumbers } from '../test-utils/farmhand-debug-hook.js'
import { loadFixture } from '../test-utils/load-fixture.js'
import { openPage } from '../test-utils/open-page.js'

test('should load save file', async ({ page }) => {
  await loadFixture(page, 'crops-mature')

  await expect(page.getByRole('banner')).toContainText('$100,106.30')
})

test('should show overnight notifications from previous day after loading save', async ({
  page,
}) => {
  await openPage(page)

  // Force rain on the next day end: it precipitates (below
  // PRECIPITATION_CHANCE) but doesn't storm (not below STORM_CHANCE).
  await queueRandomNumbers(page, randomStream.PRECIPITATION, [0])
  await queueRandomNumbers(page, randomStream.STORM, [0.99])

  await page.getByRole('button', { name: '结束这一天：保存进度并推进' }).click()

  await expect(page.locator('#root')).toContainText('夜里下雨了！')

  await page.reload()

  await expect(page.locator('#root')).toContainText('夜里下雨了！')
})

test('should show logs from previous days', async ({ page }) => {
  await loadFixture(page, 'crops-mature')

  await page.getByRole('button', { name: '打开农夫日志 (l)' }).click()
  await expect(page.locator('#farmers_log-modal-content')).toMatchAriaSnapshot(`
    - heading "Today" [level=3]
    - list:
      - listitem:
        - alert:
          - paragraph: 数据已加载！
    - separator
    - list:
      - listitem:
        - heading "Day 6" [level=3]
        - alert:
          - paragraph: 夜里下雨了！
        - alert:
          - paragraph: /你的贷款余额已增长到 \\$\\d+\\.\\d+\\./
      - listitem:
        - heading "Day 5" [level=3]
        - alert:
          - paragraph: /你的贷款余额已增长到 \\$\\d+\\.\\d+\\./
      - listitem:
        - heading "Day 4" [level=3]
        - alert:
          - paragraph: /你的贷款余额已增长到 \\$\\d+\\.\\d+\\./
      - listitem:
        - heading "Day 3" [level=3]
        - alert:
          - paragraph: /你的贷款余额已增长到 \\$\\d+\\.\\d+\\./
      - listitem:
        - heading "Day 2" [level=3]
        - alert:
          - paragraph: 夜里下雨了！
        - alert:
          - paragraph: /你的贷款余额已增长到 \\$\\d+\\.\\d+\\./
    `)
})
