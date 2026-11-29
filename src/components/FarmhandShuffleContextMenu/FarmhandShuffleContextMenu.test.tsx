import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { vi } from 'vitest'

import { FARMHAND_SHUFFLE_BOT_PLAYER_ID } from '../../constants.js'

import { FarmhandShuffleContextMenu } from './FarmhandShuffleContextMenu.js'

const baseFarmhandShuffle: farmhand.state['farmhandShuffle'] = {
  isMatchInProgress: false,
  wager: 0,
  serializedMatch: null,
  totalMatchesPlayed: 4,
  totalWins: 3,
  totalLosses: 1,
  currentWinStreak: 2,
  longestWinStreak: 2,
}

describe('FarmhandShuffleContextMenu', () => {
  test('shows the win/loss record and streak', () => {
    render(
      <FarmhandShuffleContextMenu
        {...{
          farmhandShuffle: baseFarmhandShuffle,
          playerId: 'player-1',
          handleSettleFarmhandShuffleMatch: vi.fn(),
        }}
      />
    )

    expect(screen.getByText('胜：3')).toBeInTheDocument()
    expect(screen.getByText('负：1')).toBeInTheDocument()
    expect(screen.getByText('当前连胜：2')).toBeInTheDocument()
  })

  test('does not show wager info or a forfeit button when no match is in progress', () => {
    render(
      <FarmhandShuffleContextMenu
        {...{
          farmhandShuffle: baseFarmhandShuffle,
          playerId: 'player-1',
          handleSettleFarmhandShuffleMatch: vi.fn(),
        }}
      />
    )

    expect(screen.queryByText(/下注：/)).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /弃赛/i })
    ).not.toBeInTheDocument()
  })

  test('shows the wager/prize line and a forfeit button when a match is in progress', () => {
    render(
      <FarmhandShuffleContextMenu
        {...{
          farmhandShuffle: {
            ...baseFarmhandShuffle,
            isMatchInProgress: true,
            wager: 50,
          },
          playerId: 'player-1',
          handleSettleFarmhandShuffleMatch: vi.fn(),
        }}
      />
    )

    expect(screen.getByText('下注：$50.00 · 奖金：$100.00')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /弃赛/i })).toBeInTheDocument()
  })

  test('forfeiting settles the match with the bot as the winner, counting it as a loss', () => {
    const handleSettleFarmhandShuffleMatch = vi.fn()

    render(
      <FarmhandShuffleContextMenu
        {...{
          farmhandShuffle: {
            ...baseFarmhandShuffle,
            isMatchInProgress: true,
            wager: 50,
          },
          playerId: 'player-1',
          handleSettleFarmhandShuffleMatch,
        }}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /弃赛/i }))

    expect(screen.getByText('放弃这一局？')).toBeInTheDocument()
    expect(screen.getByText(/你将失去 \$50\.00 的注金/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /弃赛/i }))

    expect(handleSettleFarmhandShuffleMatch).toHaveBeenCalledWith(
      FARMHAND_SHUFFLE_BOT_PLAYER_ID,
      'player-1'
    )
  })

  test('cancelling the forfeit dialog does not settle the match', () => {
    const handleSettleFarmhandShuffleMatch = vi.fn()

    render(
      <FarmhandShuffleContextMenu
        {...{
          farmhandShuffle: {
            ...baseFarmhandShuffle,
            isMatchInProgress: true,
            wager: 50,
          },
          playerId: 'player-1',
          handleSettleFarmhandShuffleMatch,
        }}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /弃赛/i }))
    fireEvent.click(screen.getByRole('button', { name: /取消/i }))

    expect(handleSettleFarmhandShuffleMatch).not.toHaveBeenCalled()
  })
})
