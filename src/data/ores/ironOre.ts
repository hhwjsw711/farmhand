import { itemType } from '../../enums.js'
import { IRON_SPAWN_CHANCE } from '../../constants.js'

const { freeze } = Object

/**
 * @property farmhand.module:items.ironOre
 */
export const ironOre: farmhand.item = freeze({
  description: '一块铁矿石。',
  doesPriceFluctuate: true,
  id: 'iron-ore',
  name: '铁矿石',
  type: itemType.ORE,
  value: 40,
  spawnChance: IRON_SPAWN_CHANCE,
})
