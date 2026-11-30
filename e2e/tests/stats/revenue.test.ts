import { test, expect } from '@playwright/test'

import { loadFixture } from '../../test-utils/load-fixture.js'
import { setFarmhandState } from '../../test-utils/farmhand-debug-hook.js'

test('should track and manage revenue records', async ({ page }) => {
  await loadFixture(page, 'crops-mature')

  // crops-mature's dayCount (6) falls within Spring, carrot's configured
  // high demand season, which would apply a seasonal bonus on top of the
  // revenue values this test is actually about. Move to a day that's
  // season-neutral for carrot so this test only exercises revenue
  // tracking, not seasonal demand (which has its own dedicated coverage in
  // e2e/tests/seasons.test.ts).
  await setFarmhandState(page, { dayCount: 20 })

  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 田地' }).click()
  await page.getByRole('button', { name: '用于收割作物的镰刀' }).click()
  await page.locator('.Plot').first().click()
  await page.getByRole('button', { name: '出售' }).first().click()
  await page.getByRole('button', { name: '查看统计 (s)' }).click()
  await expect(page.locator('#stats-modal-content')).toContainText(
    '今日收入$27.28今日支出$0.00今日利润$27.28单日利润纪录$27.28当前连续盈利0 天连续盈利纪录0 天7 日平均利润-$20.537 日平均利润纪录$0.00累计总收入$27.28'
  )
  await page.getByRole('button', { name: '关闭' }).click()
  await page.getByRole('button', { name: '结束这一天：保存进度并推进' }).click()
  await page.getByRole('button', { name: '查看统计 (s)' }).click()
  await expect(page.locator('#stats-modal-content')).toContainText(
    '今日收入$0.00今日支出$0.00今日利润$0.00单日利润纪录$27.28当前连续盈利1 天连续盈利纪录1 天7 日平均利润-$16.637 日平均利润纪录$0.00累计总收入$27.28'
  )
})
