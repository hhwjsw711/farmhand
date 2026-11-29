import React from 'react'

import { screen, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import FarmhandContext, {
  createContextData,
} from '../Farmhand/Farmhand.context.js'

import Home from './Home.js'

describe('<Home />', () => {
  let handleViewChangeButtonClick: any

  beforeEach(() => {
    const contextValue = createContextData()

    contextValue.gameState.completedAchievements = {}

    handleViewChangeButtonClick = vitest.fn()

    render(
      <FarmhandContext.Provider value={contextValue}>
        <Home handleViewChangeButtonClick={handleViewChangeButtonClick} />
      </FarmhandContext.Provider>
    )
  })

  test('rendered welcome message', () => {
    expect(screen.getByText('欢迎！')).toBeInTheDocument()
  })

  describe('go to shop', () => {
    const shopButton = () => screen.getByRole('button', { name: '前往商店' })

    test('contains an action to go to the shop', () => {
      expect(shopButton()).toBeInTheDocument()
    })

    test('calls to change view when shop button is clicked', async () => {
      await userEvent.click(shopButton())

      expect(handleViewChangeButtonClick).toHaveBeenCalledWith('SHOP')
    })
  })
})
