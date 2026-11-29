import { itemType } from '../../enums.js'
import { SALT_ROCK_SPAWN_CHANCE } from '../../constants.js'

const { freeze } = Object

/**
 * @property farmhand.module:items.saltRock
 */
export const saltRock: farmhand.item = freeze({
  description: '一大块盐石。',
  doesPriceFluctuate: true,
  id: 'salt-rock',
  name: '盐石',
  spawnChance: SALT_ROCK_SPAWN_CHANCE,
  type: itemType.STONE,
  value: 10,
})
