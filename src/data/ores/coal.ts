import { itemType } from '../../enums.js'
import { COAL_SPAWN_CHANCE } from '../../constants.js'

const { freeze } = Object

/**
 * @property farmhand.module:items.coal
 */
export const coal: farmhand.item = freeze({
  description: '一块煤炭。',
  doesPriceFluctuate: false,
  id: 'coal',
  name: '煤炭',
  type: itemType.FUEL,
  spawnChance: COAL_SPAWN_CHANCE,
  value: 2,
})
