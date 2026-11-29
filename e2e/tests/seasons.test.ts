import { test, expect } from '@playwright/test'

import { loadFixture } from '../test-utils/load-fixture.js'

test('should display the current season in the header and seasonal demand indicators in the sell list', async ({
  page,
}) => {
  await loadFixture(page, 'seasonal-demand')

  await expect(page.locator('.season-display')).toHaveText('春季第 1 天')

  await page.getByText(': 主页').click()
  await page.getByRole('option', { name: ': 田地' }).click()

  const carrotCard = page.locator('.Item').filter({
    has: page.locator('.MuiCardHeader-title', { hasText: /^Carrot$/ }),
  })
  await expect(carrotCard.getByText('当季')).toBeVisible()
  await expect(carrotCard.getByText('当季')).toHaveClass('success-text')

  const cornCard = page.locator('.Item').filter({
    has: page.locator('.MuiCardHeader-title', { hasText: /^Corn$/ }),
  })
  await expect(cornCard.getByText('过季')).toBeVisible()
  await expect(cornCard.getByText('过季')).toHaveClass('danger-text')

  const wheatCard = page.locator('.Item').filter({
    has: page.locator('.MuiCardHeader-title', { hasText: /^Wheat$/ }),
  })
  await expect(wheatCard.getByText('当季')).not.toBeVisible()
  await expect(wheatCard.getByText('过季')).not.toBeVisible()
})
