import { screen } from '@testing-library/react'
import { within } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { farmhandStub } from '../test-utils/stubs/farmhandStub.js'
import { saveDataStubFactory } from '../test-utils/stubs/saveDataStubFactory.js'
import { nextView } from '../test-utils/ui.js'

describe('field expansion purchasing', () => {
  test('field expansion can be purchased', async () => {
    const loadedState = saveDataStubFactory({
      money: 1000,
    })

    await farmhandStub({
      localforage: {
        getItem: () => Promise.resolve(loadedState),
        setItem: (_key: string, data: unknown) => Promise.resolve(data),
      },
    })

    await nextView()

    const upgradesTab = screen.getByText('升级')

    await userEvent.click(upgradesTab)

    const expandFieldContainer = screen
      .getByText('扩建田地')
      .closest('.TierPurchase')

    // Open the list of field options
    await userEvent.click(
      within(expandFieldContainer as HTMLElement).getByRole('combobox')
    )

    await userEvent.click(
      screen.getByRole('option', { name: '$1,000：8 × 12' })
    )

    // Make the purchase
    await userEvent.click(
      within(expandFieldContainer as HTMLElement).getByRole('button')
    )

    await nextView()

    const emptyPlots = screen.getAllByAltText('空地')

    expect(emptyPlots).toHaveLength(96)
  })
})
