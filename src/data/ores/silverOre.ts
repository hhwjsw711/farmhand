import { itemType } from '../../enums.js'
import { SILVER_SPAWN_CHANCE } from '../../constants.js'

const { freeze } = Object

/**
 * @property farmhand.module:items.silverOre
 */
export const silverOre: farmhand.item = freeze({
  description: '一块银矿石。',
  doesPriceFluctuate: true,
  id: 'silver-ore',
  name: '银矿石',
  type: itemType.ORE,
  value: 100,
  spawnChance: SILVER_SPAWN_CHANCE,
})
