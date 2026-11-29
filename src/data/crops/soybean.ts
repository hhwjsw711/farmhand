import { crop, fromSeed } from '../crop.js'
import { cropType } from '../../enums.js'

/**
 * @property farmhand.module:items.soybeanSeed
 */
export const soybeanSeed: farmhand.item = crop({
  cropType: cropType.SOYBEAN,
  cropTimeline: [2, 2],
  growsInto: 'soybean',
  id: 'soybean-seed',
  name: '大豆种子',
  tier: 3,
})

/**
 * @property farmhand.module:items.soybean
 */
export const soybean: farmhand.item = crop({
  ...fromSeed(soybeanSeed, {
    canBeFermented: true,
  }),
  name: '大豆',
})
