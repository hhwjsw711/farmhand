import { crop, fromSeed } from '../crop.js'
import { cropType, season } from '../../enums.js'

/**
 * @property farmhand.module:items.jalapenoSeed
 */
export const jalapenoSeed: farmhand.item = crop({
  cropType: cropType.JALAPENO,
  cropTimeline: [2, 1, 1, 1],
  growsInto: 'jalapeno',
  highDemandSeasons: [season.SPRING, season.SUMMER],
  id: 'jalapeno-seed',
  lowDemandSeasons: [season.FALL, season.WINTER],
  name: '墨西哥辣椒种子',
  tier: 4,
})

/**
 * @property farmhand.module:items.jalapeno
 */
export const jalapeno: farmhand.item = crop({
  ...fromSeed(jalapenoSeed, {
    canBeFermented: true,
  }),
  name: '墨西哥辣椒',
})
