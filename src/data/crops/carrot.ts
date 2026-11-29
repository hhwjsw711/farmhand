import { crop, fromSeed } from '../crop.js'
import { cropType, season } from '../../enums.js'

export const carrotSeed: farmhand.item = crop({
  cropType: cropType.CARROT,
  cropTimeline: [2, 1, 1, 1],
  growsInto: 'carrot',
  highDemandSeasons: [season.SPRING],
  id: 'carrot-seed',
  name: '胡萝卜种子',
  tier: 1,
})

export const carrot: farmhand.item = crop({
  ...fromSeed(carrotSeed, {
    canBeFermented: true,
  }),
  name: '胡萝卜',
})
