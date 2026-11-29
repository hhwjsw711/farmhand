import { itemType, toolType, toolLevel } from '../enums.js'

import * as items from './items.js'
import * as recipes from './recipes.js'

const coalNeededForIngots = (ingotId: string, amount = 1) => {
  switch (ingotId) {
    case recipes.bronzeIngot.id:
      return amount * 2

    case recipes.ironIngot.id:
      return Math.round(amount * 3.5)

    case recipes.silverIngot.id:
      return Math.round(amount * 2.5)

    case recipes.goldIngot.id:
      return amount * 3

    default:
      return amount
  }
}

const { bronzeIngot, ironIngot, silverIngot, goldIngot } = recipes
const { coal } = items

const upgrades: any = {
  [toolType.HOE]: {
    [toolLevel.DEFAULT]: {
      id: 'hoe-default',
      name: '基础锄头',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'hoe-bronze',
      description: '铲除作物时有 25% 概率收回种子',
      name: '青铜锄头',
      ingredients: {
        [bronzeIngot.id]: 8,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 8),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'hoe-iron',
      description: '铲除作物时有 50% 概率收回种子',
      name: '铁锄头',
      ingredients: {
        [ironIngot.id]: 8,
        [coal.id]: coalNeededForIngots(ironIngot.id, 8),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'hoe-silver',
      description: '铲除作物时有 75% 概率收回种子',
      name: '白银锄头',
      ingredients: {
        [silverIngot.id]: 8,
        [coal.id]: coalNeededForIngots(silverIngot.id, 8),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'hoe-gold',
      description: '铲除作物时有 100% 概率收回种子',
      name: '黄金锄头',
      ingredients: {
        [goldIngot.id]: 8,
        [coal.id]: coalNeededForIngots(goldIngot.id, 8),
      },
      isMaxLevel: true,
    },
  },
  [toolType.SCYTHE]: {
    [toolLevel.DEFAULT]: {
      id: 'scythe-default',
      name: '基础镰刀',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'scythe-bronze',
      description: '收割时作物产量 +1',
      name: '青铜镰刀',
      ingredients: {
        [bronzeIngot.id]: 10,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 10),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'scythe-iron',
      description: '收割时作物产量 +2',
      name: '铁镰刀',
      ingredients: {
        [ironIngot.id]: 10,
        [coal.id]: coalNeededForIngots(ironIngot.id, 10),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'scythe-silver',
      description: '收割时作物产量 +3',
      name: '白银镰刀',
      ingredients: {
        [silverIngot.id]: 10,
        [coal.id]: coalNeededForIngots(silverIngot.id, 10),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'scythe-gold',
      description: '收割时作物产量 +4',
      name: '黄金镰刀',
      ingredients: {
        [goldIngot.id]: 10,
        [coal.id]: coalNeededForIngots(goldIngot.id, 10),
      },
      isMaxLevel: true,
    },
  },
  [toolType.SHOVEL]: {
    [toolLevel.DEFAULT]: {
      id: 'shovel-default',
      name: '基础铲子',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'shovel-bronze',
      description: '提高发现矿石的概率',
      name: '青铜铲子',
      ingredients: {
        [bronzeIngot.id]: 15,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 15),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'shovel-iron',
      description: '提高发现矿石的概率',
      name: '铁铲子',
      ingredients: {
        [ironIngot.id]: 15,
        [coal.id]: coalNeededForIngots(ironIngot.id, 15),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'shovel-silver',
      description: '提高发现矿石的概率',
      name: '白银铲子',
      ingredients: {
        [silverIngot.id]: 15,
        [coal.id]: coalNeededForIngots(silverIngot.id, 15),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'shovel-gold',
      description: '提高发现矿石的概率',
      name: '黄金铲子',
      ingredients: {
        [goldIngot.id]: 15,
        [coal.id]: coalNeededForIngots(goldIngot.id, 15),
      },
      isMaxLevel: true,
    },
  },
  [toolType.AXE]: {
    [toolLevel.DEFAULT]: {
      id: 'axe-default',
      name: '基础斧头',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'axe-bronze',
      description: '伐木时提高木材产量',
      name: '青铜斧头',
      ingredients: {
        [bronzeIngot.id]: 12,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 12),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'axe-iron',
      description: '伐木时提高木材产量',
      name: '铁斧头',
      ingredients: {
        [ironIngot.id]: 12,
        [coal.id]: coalNeededForIngots(ironIngot.id, 12),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'axe-silver',
      description: '伐木时提高木材产量',
      name: '白银斧头',
      ingredients: {
        [silverIngot.id]: 12,
        [coal.id]: coalNeededForIngots(silverIngot.id, 12),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'axe-gold',
      description: '伐木时提高木材产量',
      name: '黄金斧头',
      ingredients: {
        [goldIngot.id]: 12,
        [coal.id]: coalNeededForIngots(goldIngot.id, 12),
      },
      isMaxLevel: true,
    },
  },
  [toolType.PICKER_POLE]: {
    [toolLevel.DEFAULT]: {
      id: 'picker-pole-default',
      name: '基础采摘杆',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'picker-pole-bronze',
      description: '每次采摘 2 个树果',
      name: '青铜采摘杆',
      ingredients: {
        [bronzeIngot.id]: 12,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 12),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'picker-pole-iron',
      description: '每次采摘 3 个树果',
      name: '铁采摘杆',
      ingredients: {
        [ironIngot.id]: 12,
        [coal.id]: coalNeededForIngots(ironIngot.id, 12),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'picker-pole-silver',
      description: '每次采摘 4 个树果',
      name: '白银采摘杆',
      ingredients: {
        [silverIngot.id]: 12,
        [coal.id]: coalNeededForIngots(silverIngot.id, 12),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'picker-pole-gold',
      description: '每次采摘 5 个树果',
      name: '黄金采摘杆',
      ingredients: {
        [goldIngot.id]: 12,
        [coal.id]: coalNeededForIngots(goldIngot.id, 12),
      },
      isMaxLevel: true,
    },
  },
}

// add some defaults to each upgrade object
for (let currentToolType in upgrades) {
  const toolUpgrades = upgrades[currentToolType]

  for (let i in toolUpgrades) {
    Object.assign(toolUpgrades[i], {
      toolType: currentToolType,
      value: 0,
      doesPriceFluctuate: false,
      type: itemType.TOOL_UPGRADE,
      level: i,
    })
  }
}

export default upgrades
