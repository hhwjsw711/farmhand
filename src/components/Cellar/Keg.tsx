import Button from '@mui/material/Button/index.js'
import Card from '@mui/material/Card/index.js'
import CardActions from '@mui/material/CardActions/index.js'
import CardHeader from '@mui/material/CardHeader/index.js'
import { useContext } from 'react'

import { itemsMap } from '../../data/maps.js'
import { items, wines } from '../../img/index.js'
import { cellarService } from '../../services/cellar.js'
import { wineService } from '../../services/wine.js'
import { getKegDisplayName } from '../../utils/getKegDisplayName.js'
import { getKegSpoilageRate } from '../../utils/getKegSpoilageRate.js'
import { getKegValue } from '../../utils/getKegValue.js'
import { getSalePriceMultiplier } from '../../utils/getSalePriceMultiplier.js'
import { moneyString } from '../../utils/moneyString.js'
import AnimatedNumber from '../AnimatedNumber/index.js'
import FarmhandContext from '../Farmhand/Farmhand.context.js'

export function Keg({ keg }: { keg: farmhand.keg }) {
  const {
    handlers: { handleSellKegClick, handleThrowAwayKegClick },
    gameState: { completedAchievements },
  } = useContext(FarmhandContext)

  const item = itemsMap[keg.itemId]

  if (!item) {
    throw new Error(`Keg references unknown item id: ${keg.itemId}`)
  }

  let imageSrc = items[item.id]

  const recipeName = getKegDisplayName(item)

  const handleSellClick = () => {
    handleSellKegClick(keg)
  }

  const handleThrowAwayClick = () => {
    handleThrowAwayKegClick(keg)
  }

  const canBeSold = keg.daysUntilMature <= 0
  const kegValue =
    getKegValue(keg) * getSalePriceMultiplier(completedAchievements)

  if (wineService.isWineRecipe(item)) {
    imageSrc = wines[item.variety]
  }

  const spoilageRate = getKegSpoilageRate(keg)
  const spoilageRateDisplayValue = Number((spoilageRate * 100).toPrecision(2))

  return (
    <Card
      className="Keg"
      sx={{
        position: 'relative',
        '& .MuiCardHeader-avatar img': {
          width: '3em',
          filter: 'drop-shadow(1px 1px 2px rgba(255, 0, 131, 0.63))',
        },
      }}
    >
      <CardHeader
        title={recipeName}
        avatar={
          <img
            {...{
              src: imageSrc,
            }}
            alt={recipeName}
          />
        }
        subheader={
          <>
            {canBeSold ? (
              <>
                <p>成熟后已过天数：{Math.abs(keg.daysUntilMature)}</p>
                <p>
                  当前价值：{' '}
                  <AnimatedNumber
                    {...{ number: kegValue, formatter: moneyString }}
                  />
                </p>
                {cellarService.doesKegSpoil(keg) && (
                  <p>变质风险：{spoilageRateDisplayValue}%</p>
                )}
              </>
            ) : (
              <p>还需 {keg.daysUntilMature} 天成熟</p>
            )}
          </>
        }
      ></CardHeader>
      <CardActions>
        <Button
          {...{
            className: 'sell-keg',
            color: 'error',
            onClick: handleSellClick,
            variant: 'contained',
            disabled: !canBeSold,
          }}
        >
          出售
        </Button>
        {!canBeSold ? (
          <Button
            {...{
              className: 'throw-away-keg',
              color: 'error',
              onClick: handleThrowAwayClick,
              variant: 'contained',
            }}
          >
            扔掉
          </Button>
        ) : null}
      </CardActions>
    </Card>
  )
}
