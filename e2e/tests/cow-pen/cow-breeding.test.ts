import { test, expect } from '@playwright/test'
import { loadFixture } from '../../test-utils/load-fixture.js'

test('should breed two cows to produce a new cow', async ({ page }) => {
  await loadFixture(page, 'cow-breeding')

  await expect(page.getByText('数据已加载！')).toBeHidden({ timeout: 10000 })
  await expect(page.getByText('你达成了成就「购置牛棚」！')).toBeHidden({
    timeout: 10000,
  })

  const navCombo = page.getByRole('combobox').first()
  await navCombo.click()
  await page.getByRole('option', { name: ': 牛棚' }).click()

  const cowsTabPanel = page.getByRole('tabpanel', { name: '牛群' })
  await cowsTabPanel.waitFor()

  await page.evaluate(() => {
    const checkboxes = document.querySelectorAll(
      '.CowCard input[type="checkbox"]'
    )

    for (const checkbox of Array.from(checkboxes)) {
      if (checkbox.getAttribute('aria-label')?.includes('移入繁育栏')) {
        if (checkbox instanceof HTMLInputElement) {
          checkbox.click()
        }
      }
    }
  })

  await page.waitForTimeout(500)

  // End the day 3 times (the gestation period)
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('Shift+C')
    await page.waitForTimeout(500)
  }

  // Wait for network idle to ensure the day completes properly
  await page.waitForTimeout(5000)

  // Go back to the Cows tab
  await page
    .getByRole('tab', { name: '牛群', exact: true })
    .click({ force: true })
  await cowsTabPanel.waitFor()

  // the 2 cows return, and 1 calf is born
  await expect(page.getByText('容量：3 / 10')).toBeVisible({
    timeout: 5000,
  })
})
