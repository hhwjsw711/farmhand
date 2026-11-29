import { screen } from '@testing-library/react'
import { within } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { farmhandStub } from '../test-utils/stubs/farmhandStub.js'
import { saveDataStubFactory } from '../test-utils/stubs/saveDataStubFactory.js'

describe('item selling', () => {
  test('item in inventory can be sold', async () => {
    const loadedState = saveDataStubFactory({
      inventory: [{ id: 'carrot-seed', quantity: 1 }],
    })

    await farmhandStub({
      localforage: {
        getItem: () => Promise.resolve(loadedState),
        setItem: (_key: string, data: unknown) => Promise.resolve(data),
      },
    })

    const menu = screen.getByRole('complementary')
    const carrotSeedMenuItem = (
      await within(menu).findByText('胡萝卜种子')
    ).closest('.Item')
    const sellButton = within(carrotSeedMenuItem as HTMLElement).getByText(
      '出售'
    )

    await userEvent.click(sellButton)

    expect(within(menu).queryByText('胡萝卜种子')).not.toBeInTheDocument()
  })
})
