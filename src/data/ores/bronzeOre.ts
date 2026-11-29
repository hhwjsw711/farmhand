import { itemType } from '../../enums.js'
import { BRONZE_SPAWN_CHANCE } from '../../constants.js'

const { freeze } = Object

/**
 * @property farmhand.module:items.bronzeOre
 */
export const bronzeOre: farmhand.item = freeze({
  description: '一块青铜矿石。',
  doesPriceFluctuate: true,
  id: 'bronze-ore',
  name: '青铜矿石',
  type: itemType.ORE,
  value: 25,
  spawnChance: BRONZE_SPAWN_CHANCE,
})
