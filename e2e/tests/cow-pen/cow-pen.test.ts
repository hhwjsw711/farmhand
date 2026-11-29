import { test, expect } from '@playwright/test'

import { loadFixture } from '../../test-utils/load-fixture.js'

test('should purchase a cow pen and a cow, verify hugging and selling works', async ({
  page,
}) => {
  // The crops-mature fixture has > $100k
  await loadFixture(page, 'crops-mature')

  // Go to Shop to buy Cow Pen
  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 商店' }).click()

  // Switch to the Upgrades tab where the Cow Pen purchase button is located
  await page.getByRole('tab', { name: '升级' }).click()

  // Buy Cow Pen
  await page
    .locator('li')
    .filter({ hasText: '购买牛棚' })
    .getByRole('button', { name: '购买' })
    .click()

  // Navigate to Cow Pen
  await page.getByText(': 商店').click()
  await page.getByRole('option', { name: ': 牛棚' }).click()

  // Buy the cow for sale
  await page.getByRole('button', { name: '购买' }).first().click()

  // Assert that we can Hug and Sell the purchased cow in the context menu
  const hugButton = page.getByRole('button', { name: '拥抱' })
  const sellButton = page.getByRole('button', { name: '出售' })
  await expect(hugButton).toBeVisible()
  await expect(sellButton).toBeVisible()

  // In CowPen.tsx, the animation heart has the class `.heart-icon.animation`.
  // When a cow is hugged, the class `.is-animating` is added to it: `.heart-icon.animation.is-animating`
  // We can just verify this element exists in the DOM after clicking "Hug".
  const animatingHeart = page
    .locator('.heart-icon.animation.is-animating')
    .first()

  // Click hug
  await hugButton.click()

  // Wait for the animation heart to show up
  await animatingHeart.waitFor({ state: 'attached' })
  await expect(animatingHeart).toBeAttached()

  // Sell the cow
  await sellButton.click()

  // Assert the cow has been sold (Hug/Sell buttons should no longer be visible)
  await expect(hugButton).not.toBeVisible()
  await expect(sellButton).not.toBeVisible()
})

test("should be able to buy 牛饲料 directly from the Shop's 补给 tab", async ({
  page,
}) => {
  // The crops-mature fixture has > $100k
  await loadFixture(page, 'crops-mature')

  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 商店' }).click()
  await page.getByRole('tab', { name: '补给' }).click()

  const cowFeedCard = page.locator('.Item').filter({ hasText: '牛饲料' })
  await cowFeedCard.getByPlaceholder('0').dblclick()
  await cowFeedCard.getByPlaceholder('0').fill('1')
  await cowFeedCard.getByRole('button', { name: '购买' }).click()

  await expect(
    page.locator('.ContextPane').getByText('牛饲料', { exact: true })
  ).toBeVisible()
})
