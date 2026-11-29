import { itemType } from '../../enums.js'
import { GOLD_SPAWN_CHANCE } from '../../constants.js'

const { freeze } = Object

/**
 * @property farmhand.module:items.goldOre
 */
export const goldOre: farmhand.item = freeze({
  description: '一块金矿石。',
  doesPriceFluctuate: true,
  id: 'gold-ore',
  name: '金矿石',
  type: itemType.ORE,
  value: 500,
  spawnChance: GOLD_SPAWN_CHANCE,
})
