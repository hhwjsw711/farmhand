import { test, expect } from '@playwright/test'

import { loadFixture } from '../../test-utils/load-fixture.js'

test('should harvest all mature crops when combine harvester is enabled', async ({
  page,
}) => {
  await loadFixture(page, 'combine-harvester-purchased')

  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 田地' }).click()
  await page.getByRole('checkbox', { name: '每天开始时自动收割作物' }).check()

  await expect(page.locator('.Plot').first()).toMatchAriaSnapshot(`
    - img "Carrot"
  `)
  await page.getByRole('button', { name: '结束这一天：保存进度并推进' }).click()
  await expect(page.locator('.Plot').first()).toMatchAriaSnapshot(`
    - img "Empty plot"
  `)
})
