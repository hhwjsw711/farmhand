import { test, expect } from '@playwright/test'

import { loadFixture } from '../../test-utils/load-fixture.js'

test('should make wine, mature it and sell it', async ({ page }) => {
  await loadFixture(page, 'winemaking')

  // Go to Cellar
  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 地窖' }).click()

  // Verify initial cellar capacity
  await expect(page.getByText('容量：0 / 10')).toBeVisible()

  // Switch to Winemaking tab
  await page.getByRole('tab', { name: '酿酒' }).click()

  // Find Chardonnay wine recipe and make it
  const makeButton = page
    .locator('.WineRecipe')
    .filter({ hasText: '霞多丽' })
    .getByRole('button', { name: '酿造' })
  await expect(makeButton).toBeVisible()
  await makeButton.click()

  // Switch to Cellar Inventory tab
  await page.getByRole('tab', { name: '酒窖库存' }).click()

  // Verify that it is in the cellar
  await expect(page.getByText('容量：1 / 10')).toBeVisible()

  // It should say "Days until ready: 5"
  await expect(page.getByText('还需 5 天成熟')).toBeVisible()

  // Advance 5 days
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Shift+C')
    await expect(page.getByText(`Days until ready: ${4 - i}`)).toBeVisible()
    await expect(page.locator('.farmhand-root')).not.toHaveClass(/block-input/)
  }
  await page.keyboard.press('Shift+C')
  await expect(page.locator('.farmhand-root')).not.toHaveClass(/block-input/)

  // Check it is mature
  await expect(page.getByText('成熟后已过天数：0')).toBeVisible()

  // Advance 1 more day to check value increase
  await page.keyboard.press('Shift+C')
  await expect(page.locator('.farmhand-root')).not.toHaveClass(/block-input/)
  await expect(page.getByText('成熟后已过天数：1')).toBeVisible()

  // Sell it
  const sellButton = page
    .locator('.Keg')
    .filter({ hasText: '霞多丽葡萄酒' })
    .getByRole('button', { name: '出售' })
  await expect(sellButton).toBeVisible()
  await sellButton.click()

  // Verify empty cellar
  await expect(page.getByText('容量：0 / 10')).toBeVisible()
})
