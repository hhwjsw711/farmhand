import { within } from '@testing-library/dom'

import { saveDataStubFactory } from '../test-utils/stubs/saveDataStubFactory.js'
import { farmhandStub } from '../test-utils/stubs/farmhandStub.js'
import { nextView, previousView } from '../test-utils/ui.js'

describe('navigation', () => {
  test('cycles forwards through the standard views', async () => {
    await farmhandStub()
    const [header] = Array.from(document.getElementsByTagName('header'))

    for (const viewName of ['商店', '田地', '工坊', '主页']) {
      await nextView()
      expect(within(header).getByText(viewName)).toBeInTheDocument()
    }
  }, 10000)

  test('cycles backwards through the standard views', async () => {
    await farmhandStub()
    const [header] = Array.from(document.getElementsByTagName('header'))

    for (const viewName of ['工坊', '田地', '商店', '主页']) {
      await previousView()
      expect(within(header).getByText(viewName)).toBeInTheDocument()
    }
  }, 10000)

  test('cycles forwards through the unlocked views', async () => {
    const loadedState = saveDataStubFactory({
      purchasedCowPen: 1,
    })

    await farmhandStub({
      localforage: {
        getItem: () => Promise.resolve(loadedState),
        setItem: (_key: string, data: unknown) => Promise.resolve(data),
      },
    })

    const [header] = Array.from(document.getElementsByTagName('header'))

    for (const viewName of ['商店', '田地', '牛棚', '工坊', '主页']) {
      await nextView()
      expect(within(header).getByText(viewName)).toBeInTheDocument()
    }
  }, 10000)

  test('cycles backwards through the unlocked views', async () => {
    const loadedState = saveDataStubFactory({
      purchasedCowPen: 1,
    })

    await farmhandStub({
      localforage: {
        getItem: () => Promise.resolve(loadedState),
        setItem: (_key: string, data: unknown) => Promise.resolve(data),
      },
    })

    const [header] = Array.from(document.getElementsByTagName('header'))

    for (const viewName of ['工坊', '牛棚', '田地', '商店', '主页']) {
      await previousView()
      expect(within(header).getByText(viewName)).toBeInTheDocument()
    }
  }, 10000)
})
