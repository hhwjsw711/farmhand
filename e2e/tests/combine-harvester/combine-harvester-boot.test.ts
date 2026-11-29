import { test, expect } from '@playwright/test'

import { loadFixture } from '../../test-utils/load-fixture.js'

// Regression coverage for a documented, intentional behavior change: the
// class component only auto-harvested via the combine on boot once per
// queued newDayNotifications entry (and not at all when there were none).
// The functional refactor now runs the auto-harvest unconditionally, exactly
// once, whenever isCombineEnabled is true on boot - including when there are
// no pending day notifications at all, which is the case exercised here
// (the switch is enabled and the game is saved directly, without ending a
// day, so newDayNotifications stays empty).
test('auto-harvests on boot even with no pending day notifications', async ({
  page,
}) => {
  await loadFixture(page, 'combine-harvester-purchased')

  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 田地' }).click()
  await page.getByRole('checkbox', { name: '每天开始时自动收割作物' }).check()

  await expect(page.locator('.Plot').first()).toMatchAriaSnapshot(`
    - img "Carrot"
  `)

  await page.getByRole('button', { name: '查看设置 (逗号键)' }).click()
  await page.getByRole('button', { name: '保存游戏' }).click()
  await expect(page.getByText('进度已保存！')).toBeVisible()

  await page.reload()

  // The current view (Field) is restored automatically from the URL hash
  // on reload, so no need to navigate there again.
  await expect(page.locator('.Plot').first()).toMatchAriaSnapshot(`
    - img "Empty plot"
  `)
})
