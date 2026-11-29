import { test, expect } from '@playwright/test'

import { openPage } from '../test-utils/open-page.js'

test('should grow watered crops', async ({ page }) => {
  await openPage(page, 0.1)

  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 商店' }).click()

  // Buy Carrot Seeds
  await page
    .getByRole('tabpanel', { name: '种子' })
    .getByPlaceholder('0')
    .dblclick()
  await page
    .getByRole('tabpanel', { name: '种子' })
    .getByPlaceholder('0')
    .fill('10')
  await page.getByRole('button', { name: '购买' }).click()

  // Go to Field
  await page.getByText(': 商店').click()
  await page.getByRole('option', { name: ': 田地' }).click()

  // Plant Scarecrow
  await page.getByRole('button', { name: '稻草人' }).click()
  await page.locator('.Plot').first().click()

  // Plant Carrot Seed
  await page.getByRole('button', { name: '胡萝卜种子' }).click()
  await page.locator('.row > div:nth-child(2)').first().click()

  // Water Carrot Seed
  await page.getByRole('button', { name: '用于给植物补水的水壶' }).click()
  await page.locator('.row > div:nth-child(2)').first().click()

  await expect(page.locator('.row > div:nth-child(2)').first())
    .toMatchAriaSnapshot(`
    - img "胡萝卜种子"
  `)

  await page.getByRole('button', { name: '结束这一天：保存进度并推进' }).click()

  // Water Carrot Seed
  await page.getByRole('button', { name: '用于给植物补水的水壶' }).click()
  await page.locator('.row > div:nth-child(2)').first().click()

  await page.getByRole('button', { name: '结束这一天：保存进度并推进' }).click()

  await expect(page.locator('.row > div:nth-child(2)').first())
    .toMatchAriaSnapshot(`
    - img "Carrot"
  `)
})
