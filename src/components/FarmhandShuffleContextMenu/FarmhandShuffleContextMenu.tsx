import Button from '@mui/material/Button/index.js'
import Dialog from '@mui/material/Dialog/index.js'
import DialogActions from '@mui/material/DialogActions/index.js'
import DialogContent from '@mui/material/DialogContent/index.js'
import DialogTitle from '@mui/material/DialogTitle/index.js'
import Paper from '@mui/material/Paper/index.js'
import { useState } from 'react'

import { FARMHAND_SHUFFLE_BOT_PLAYER_ID } from '../../constants.js'
import uiEventHandlers from '../../handlers/ui-events.js'
import { moneyString } from '../../utils/moneyString.js'
import { Div, P } from '../Elements/index.js'
import FarmhandContext, { BoundHandlers } from '../Farmhand/Farmhand.context.js'

export const FarmhandShuffleContextMenu = ({
  farmhandShuffle,
  playerId,
  handleSettleFarmhandShuffleMatch,
}: {
  farmhandShuffle: farmhand.state['farmhandShuffle']
  playerId: farmhand.state['playerId']
  handleSettleFarmhandShuffleMatch: BoundHandlers<
    typeof uiEventHandlers
  >['handleSettleFarmhandShuffleMatch']
}) => {
  const [isForfeitDialogOpen, setIsForfeitDialogOpen] = useState(false)

  const { isMatchInProgress, wager, totalWins, totalLosses, currentWinStreak } =
    farmhandShuffle

  const handleForfeitConfirm = () => {
    handleSettleFarmhandShuffleMatch(FARMHAND_SHUFFLE_BOT_PLAYER_ID, playerId)
    setIsForfeitDialogOpen(false)
  }

  return (
    <Div className="FarmhandShuffleContextMenu">
      <h2>Farmhand Shuffle</h2>
      <Paper
        sx={{
          padding: '1em',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75em',
        }}
      >
        {isMatchInProgress && (
          <P sx={{ fontWeight: 'bold', textAlign: 'center' }}>
            {wager > 0
              ? `下注：${moneyString(wager)} · 奖金：${moneyString(wager * 2)}`
              : '未下注 · 纯娱乐模式'}
          </P>
        )}
        <Div sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <P>胜：{totalWins}</P>
          <P>负：{totalLosses}</P>
        </Div>
        <P>当前连胜：{currentWinStreak}</P>
      </Paper>
      {isMatchInProgress && (
        <Button
          {...{
            color: 'error',
            variant: 'contained',
            onClick: () => setIsForfeitDialogOpen(true),
            sx: { marginTop: '1em', width: '100%' },
          }}
        >
          弃赛
        </Button>
      )}
      <Dialog
        {...{
          className: 'Farmhand',
          open: isForfeitDialogOpen,
          onClose: () => setIsForfeitDialogOpen(false),
          maxWidth: 'xs',
        }}
      >
        <DialogTitle>放弃这一局？</DialogTitle>
        <DialogContent dividers>
          <p>
            确定要放弃这一局吗？{' '}
            {wager > 0
              ? `你将失去 ${moneyString(wager)} 的注金，且本局计入败场。`
              : '本局将计入败场。'}
          </p>
          <DialogActions>
            <Button
              autoFocus
              {...{
                color: 'primary',
                onClick: () => setIsForfeitDialogOpen(false),
              }}
            >
              取消
            </Button>
            <Button {...{ color: 'error', onClick: handleForfeitConfirm }}>
              弃赛
            </Button>
          </DialogActions>
        </DialogContent>
      </Dialog>
    </Div>
  )
}

export default function Consumer() {
  return (
    <FarmhandContext.Consumer>
      {({ gameState, handlers }) => (
        <FarmhandShuffleContextMenu {...{ ...gameState, ...handlers }} />
      )}
    </FarmhandContext.Consumer>
  )
}
