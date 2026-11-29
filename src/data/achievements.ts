import { addItemToInventory } from '../game-logic/reducers/index.js'
import { doesPlotContainCrop } from '../utils/doesPlotContainCrop.js'
import { dollarString } from '../utils/dollarString.js'
import { getCropLifeStage } from '../utils/getCropLifeStage.js'
import { getProfitRecord } from '../utils/getProfitRecord.js'
import { integerString } from '../utils/integerString.js'
import { isOctober } from '../utils/isOctober.js'
import { moneyTotal } from '../utils/moneyTotal.js'
import { percentageString } from '../utils/percentageString.js'
import { memoize } from '../utils/memoize.js'
import { findInField } from '../utils/findInField.js'
import { addExperience } from '../game-logic/reducers/index.js'
import { cropLifeStage, standardCowColors } from '../enums.js'
import {
  COW_FEED_ITEM_ID,
  EXPERIENCE_VALUES,
  I_AM_RICH_BONUSES,
} from '../constants.js'

import { itemsMap, recipesMap } from './maps.js'

const { SEED } = cropLifeStage

const addMoney = (state: farmhand.state, reward: number) => ({
  ...state,
  money: moneyTotal(state.money, reward),
})

const sumOfCropsHarvested = memoize(
  (cropsHarvested: Record<string, number>) =>
    Object.values(cropsHarvested).reduce(
      (sum: number, cropHarvested: number) => sum + cropHarvested,
      0
    ),
  {}
)

const sumOfPartialRecordValues = memoize(
  (record: Partial<Record<string, number>>) =>
    Object.values(record).reduce(
      (sum: number, value: number | undefined) => sum + (value || 0),
      0
    ),
  {}
)

const PIE_RECIPE_IDS = Object.values(recipesMap)
  .filter(recipe => recipe.isPie)
  .map(recipe => recipe.id)

const sumOfPiesMade = memoize(
  (recipesMade: Partial<Record<string, number>>) =>
    PIE_RECIPE_IDS.reduce((sum, id) => sum + (recipesMade[id] || 0), 0),
  {}
)

const cowFeed = itemsMap[COW_FEED_ITEM_ID]

// Derives condition and getProgress from a single source of truth so that an
// achievement's "complete" state and its progress bar can never disagree.
export const progressAchievement = (
  goal: number,
  getCurrentValue: (state: farmhand.state) => number
): Pick<farmhand.achievement, 'condition' | 'getProgress'> => ({
  condition: state => getCurrentValue(state) >= goal,
  getProgress: state => ({ currentValue: getCurrentValue(state), goal }),
})

const achievements: farmhand.achievement[] = [
  ((reward = 100) => ({
    id: 'plant-crop',
    name: '种下作物',
    description: '购买种子并种到田里。',
    rewardDescription: dollarString(reward),
    condition: state =>
      Boolean(
        findInField(
          state.field,
          plotContent =>
            plotContent !== null &&
            doesPlotContainCrop(plotContent) &&
            getCropLifeStage(plotContent) === SEED
        )
      ),
    reward: state => addMoney(state, reward),
  }))(),

  ((reward = 150) => ({
    id: 'water-crop',
    name: '给作物浇水',
    description: '给你种下的作物浇水。',
    rewardDescription: dollarString(reward),
    condition: state =>
      Boolean(
        findInField(
          state.field,
          plot => doesPlotContainCrop(plot) && Boolean(plot.wasWateredToday)
        )
      ),
    reward: state => addMoney(state, reward),
  }))(),

  ((reward = 200) => ({
    id: 'harvest-crop',
    name: '收割作物',
    description: '收割你种下的作物。',
    rewardDescription: dollarString(reward),
    condition: state => sumOfCropsHarvested(state.cropsHarvested) >= 1,
    reward: state => addMoney(state, reward),
  }))(),

  ((reward = EXPERIENCE_VALUES.LOAN_PAID_OFF) => ({
    id: 'financial-freedom',
    name: '财务自由',
    description: '还清你最初向银行借的贷款。',
    rewardDescription: `${reward} 点经验`,
    condition: state => state.loanBalance === 0,
    reward: state => addExperience(state, reward),
  }))(),

  ((goal = 10000) => ({
    id: 'unlock-crop-price-guide',
    name: '证明你是合格的农场主',
    description: `至少挣到 ${dollarString(
      goal
    )}，证明你有经营农场的能力。获得认证的农场主可以使用「作物价格指南」——买卖决策的得力助手！`,
    rewardDescription: '作物价格指南',
    ...progressAchievement(goal, state => state.revenue),
    // Reward is a no-op for this achievement. The value of
    // state.completedAchievements['unlock-crop-price-guide'] (which is
    // automatically set to `true` in the achievement processing logic) is used
    // to gate the price guides.
    reward: state => state,
  }))(),

  ((reward = 15) => ({
    id: 'purchase-cow-pen',
    name: '购置牛棚',
    description: '建一座任意规模的牛棚，让你的牛牛伙伴哞哞入住！',
    rewardDescription: `${reward} 单位${cowFeed.name}`,
    condition: state => state.purchasedCowPen > 0,
    reward: state => addItemToInventory(state, cowFeed, reward, true),
  }))(),

  ((reward = 100, goal = Object.keys(standardCowColors).length) => ({
    id: 'purchase-all-cow-colors',
    name: '多彩牛群',
    description: '证明你爱每一头牛：把每种颜色都买上一头。',
    rewardDescription: `${reward} 单位${cowFeed.name}`,
    ...progressAchievement(
      goal,
      state =>
        Object.values(standardCowColors).filter(
          color => (state.cowColorsPurchased[color] || 0) > 0
        ).length
    ),
    reward: state => addItemToInventory(state, cowFeed, reward, true),
  }))(),

  ((reward = 150) => ({
    id: 'play-during-october',
    name: '万圣节丰收',
    description: '在十月游玩，领取应季礼物。',
    rewardDescription: `${reward} units of ${itemsMap['jackolantern'].name}`,
    condition: () => isOctober(),
    reward: state =>
      addItemToInventory(state, itemsMap['jackolantern'], reward, true),
  }))(),

  ((reward = 100, goal = 10_000) => ({
    id: 'sell-10000-jack-o-lanterns',
    name: '诡异南瓜田',
    description: `卖出 ${integerString(goal)} 单位${
      itemsMap['jackolantern'].name
    }。这足够填满一整片南瓜田了！`,
    rewardDescription: `${reward} 单位${itemsMap['scarecrow'].name}`,
    ...progressAchievement(goal, state => state.itemsSold.jackolantern || 0),
    reward: state =>
      addItemToInventory(state, itemsMap['scarecrow'], reward, true),
  }))(),

  ((goal = 5000, reward = 25) => ({
    id: 'daily-profit-1',
    name: `单日利润：${dollarString(goal)}`,
    description: `在一天之内赚到 ${dollarString(goal)} 的利润。`,
    rewardDescription: `${reward} 单位${itemsMap['fertilizer'].name}`,
    ...progressAchievement(goal, state =>
      getProfitRecord(
        state.recordSingleDayProfit,
        state.todaysRevenue,
        state.todaysLosses
      )
    ),
    reward: state =>
      addItemToInventory(state, itemsMap['fertilizer'], reward, true),
  }))(),

  ((goal = 15000, reward = 50) => ({
    id: 'daily-profit-2',
    name: `单日利润：${dollarString(goal)}`,
    description: `在一天之内赚到 ${dollarString(goal)} 的利润。`,
    rewardDescription: `${reward} 单位${itemsMap['onion-seed'].name}`,
    ...progressAchievement(goal, state =>
      getProfitRecord(
        state.recordSingleDayProfit,
        state.todaysRevenue,
        state.todaysLosses
      )
    ),
    reward: state =>
      addItemToInventory(state, itemsMap['onion-seed'], reward, true),
  }))(),

  ((goal = 50000, reward = 100) => ({
    id: 'daily-profit-3',
    name: `单日利润：${dollarString(goal)}`,
    description: `在一天之内赚到 ${dollarString(goal)} 的利润。`,
    rewardDescription: `${reward} 单位${itemsMap['tomato-seed'].name}`,
    ...progressAchievement(goal, state =>
      getProfitRecord(
        state.recordSingleDayProfit,
        state.todaysRevenue,
        state.todaysLosses
      )
    ),
    reward: state =>
      addItemToInventory(state, itemsMap['tomato-seed'], reward, true),
  }))(),

  ((goal = 2500, reward = 35, rewardItem = itemsMap['pumpkin-seed']) => ({
    id: 'profit-average-1',
    name: `7 日平均利润：${dollarString(goal)}`,
    description: `达到 ${dollarString(goal)} 的 7 日平均利润。`,
    rewardDescription: `${reward} 单位${rewardItem.name}`,
    ...progressAchievement(goal, state => state.record7dayProfitAverage),
    reward: state => addItemToInventory(state, rewardItem, reward, true),
  }))(),

  ((goal = 10000, reward = 100, rewardItem = itemsMap['potato-seed']) => ({
    id: 'profit-average-2',
    name: `7 日平均利润：${dollarString(goal)}`,
    description: `达到 ${dollarString(goal)} 的 7 日平均利润。`,
    rewardDescription: `${reward} 单位${rewardItem.name}`,
    ...progressAchievement(goal, state => state.record7dayProfitAverage),
    reward: state => addItemToInventory(state, rewardItem, reward, true),
  }))(),

  ((goal = 25000, reward = 250, rewardItem = itemsMap['soybean-seed']) => ({
    id: 'profit-average-3',
    name: `7 日平均利润：${dollarString(goal)}`,
    description: `达到 ${dollarString(goal)} 的 7 日平均利润。`,
    rewardDescription: `${reward} 单位${rewardItem.name}`,
    ...progressAchievement(goal, state => state.record7dayProfitAverage),
    reward: state => addItemToInventory(state, rewardItem, reward, true),
  }))(),

  ((goal = 50000, reward = 300, rewardItem = itemsMap['chocolate-milk']) => ({
    id: 'profit-average-4',
    name: `7 日平均利润：${dollarString(goal)}`,
    description: `达到 ${dollarString(goal)} 的 7 日平均利润。`,
    rewardDescription: `${reward} 单位${rewardItem.name}`,
    ...progressAchievement(goal, state => state.record7dayProfitAverage),
    reward: state => addItemToInventory(state, rewardItem, reward, true),
  }))(),

  ((goal = 150000, reward = 500, rewardItem = itemsMap['rainbow-milk-3']) => ({
    id: 'profit-average-5',
    name: `7 日平均利润：${dollarString(goal)}`,
    description: `达到 ${dollarString(goal)} 的 7 日平均利润。`,
    rewardDescription: `${reward} 单位${rewardItem.name}`,
    ...progressAchievement(goal, state => state.record7dayProfitAverage),
    reward: state => addItemToInventory(state, rewardItem, reward, true),
  }))(),

  ((goal = 1000000, reward = 1000, rewardItem = itemsMap['rainbowCheese']) => ({
    id: 'profit-average-6',
    name: `7 日平均利润：${dollarString(goal)}`,
    description: `达到 ${dollarString(goal)} 的 7 日平均利润。`,
    rewardDescription: `${integerString(reward)} 单位${rewardItem.name}`,
    ...progressAchievement(goal, state => state.record7dayProfitAverage),
    reward: state => addItemToInventory(state, rewardItem, reward, true),
  }))(),

  ((
    goal = 10000,
    goalItem = itemsMap['milk-3'],
    reward = 5000,
    rewardItem = itemsMap['fertilizer']
  ) => ({
    id: 'sale-goal-1',
    name: `乳业大亨`,
    description: `卖出 ${integerString(goal)} 单位${goalItem.name}。`,
    rewardDescription: `${integerString(reward)} 单位${rewardItem.name}`,
    ...progressAchievement(goal, state => state.itemsSold[goalItem.id] || 0),
    reward: state => addItemToInventory(state, rewardItem, reward, true),
  }))(),

  ((
    goal = 1000,
    goalItem = itemsMap['rainbow-milk-2'],
    reward = 500,
    rewardItem = itemsMap['scarecrow']
  ) => ({
    id: 'sale-goal-2',
    name: `普通彩虹大家族`,
    description: `卖出 ${integerString(goal)} 单位${goalItem.name}。`,
    rewardDescription: `${integerString(reward)} 单位${rewardItem.name}`,
    ...progressAchievement(goal, state => state.itemsSold[goalItem.id] || 0),
    reward: state => addItemToInventory(state, rewardItem, reward, true),
  }))(),

  ((goal = 10000, goalItem = itemsMap['burger'], reward = 5000) => ({
    id: 'sale-goal-3',
    name: `汉堡大师`,
    description: `卖出 ${integerString(goal)} 单位${goalItem.name}。`,
    rewardDescription: `${integerString(reward)} 个额外库存空间`,
    ...progressAchievement(goal, state => state.itemsSold[goalItem.id] || 0),
    reward: state => ({
      ...state,
      inventoryLimit: state.inventoryLimit + reward,
    }),
  }))(),

  ((goal = 1000, reward = 100) => ({
    id: 'steady-stasher',
    name: '稳健囤货人',
    description: `把库存容量扩大到 ${integerString(goal)} 单位。`,
    rewardDescription: `${integerString(reward)} 个额外库存空间`,
    ...progressAchievement(goal, state => state.inventoryLimit),
    reward: state => ({
      ...state,
      inventoryLimit: state.inventoryLimit + reward,
    }),
  }))(),

  ((goal = 10000, reward = 1000) => ({
    id: 'heavy-hoarder',
    name: '重度囤货人',
    description: `把库存容量扩大到 ${integerString(goal)} 单位。`,
    rewardDescription: `${integerString(reward)} 个额外库存空间`,
    ...progressAchievement(goal, state => state.inventoryLimit),
    reward: state => ({
      ...state,
      inventoryLimit: state.inventoryLimit + reward,
    }),
  }))(),

  ((goal = 100000, reward = 10000) => ({
    id: 'pro-prepper',
    name: '囤货专家',
    description: `把库存容量扩大到 ${integerString(goal)} 单位。`,
    rewardDescription: `${integerString(reward)} 个额外库存空间`,
    ...progressAchievement(goal, state => state.inventoryLimit),
    reward: state => ({
      ...state,
      inventoryLimit: state.inventoryLimit + reward,
    }),
  }))(),

  ((goal = 500000) => ({
    id: 'i-am-rich-1',
    name: '我是有钱人！',
    description: `赚到 ${dollarString(goal)}。`,
    rewardDescription: `所有销售获得 ${percentageString(
      I_AM_RICH_BONUSES[0]
    )} 加成`,
    ...progressAchievement(goal, state => state.revenue),
    reward: state => state,
  }))(),

  ((goal = 1000000) => ({
    id: 'i-am-rich-2',
    name: '百万富翁',
    description: `赚到 ${dollarString(goal)}。`,
    rewardDescription: `所有销售获得 ${percentageString(
      I_AM_RICH_BONUSES[1]
    )} 加成`,
    ...progressAchievement(goal, state => state.revenue),
    reward: state => state,
  }))(),

  ((goal = 1000000000) => ({
    id: 'i-am-rich-3',
    name: '亿万富翁',
    description: `赚到 ${dollarString(goal)}。`,
    rewardDescription: `所有销售获得 ${percentageString(
      I_AM_RICH_BONUSES[2]
    )} 加成`,
    ...progressAchievement(goal, state => state.revenue),
    reward: state => state,
  }))(),

  ((goal = Math.floor(Math.PI * 1_000_000), reward = 1000) => ({
    id: 'lord-of-the-pies',
    name: '派之领主',
    description: `手头恰好持有 ${dollarString(goal)}。`,
    rewardDescription: `${integerString(reward)} 单位${
      itemsMap['pumpkin-pie'].name
    }`,
    condition: state => Math.floor(state.money) === goal,
    reward: state =>
      addItemToInventory(state, itemsMap['pumpkin-pie'], reward, true),
  }))(),

  (() => ({
    id: 'gold-digger',
    name: '淘金者',
    description: '挖出你的第一块黄金。',
    rewardDescription: '一块金锭',
    condition: state => !!state.inventory.find(i => i.id === 'gold-ore'),
    reward: state => {
      return addItemToInventory(state, itemsMap['gold-ingot'], 1, true)
    },
  }))(),

  ((goal = 1000, reward = 50) => ({
    id: 'orchardist',
    name: '果园主',
    description: `在森林里从树上采摘 ${integerString(goal)} 个树果。`,
    rewardDescription: `${reward} 单位${itemsMap['apple-sapling'].name}`,
    ...progressAchievement(goal, state =>
      sumOfPartialRecordValues(state.treeFruitsHarvested)
    ),
    reward: state =>
      addItemToInventory(state, itemsMap['apple-sapling'], reward, true),
  }))(),

  ((goal = 100, reward = 100_000) => ({
    id: 'piemaker',
    name: '派师傅',
    description: `制作 ${integerString(goal)} 个派。`,
    rewardDescription: dollarString(reward),
    ...progressAchievement(goal, state => sumOfPiesMade(state.recipesMade)),
    reward: state => addMoney(state, reward),
  }))(),

  ((goal = 250, reward = 500) => ({
    id: 'deforestation',
    name: '滥伐森林',
    description: `在森林里砍倒 ${integerString(goal)} 棵树。`,
    rewardDescription: `${reward} 单位${itemsMap['wood'].name}`,
    ...progressAchievement(goal, state => state.treesChopped),
    reward: state => addItemToInventory(state, itemsMap['wood'], reward, true),
  }))(),

  ((reward = 100) => ({
    id: 'farmhand-shuffle-first-match',
    name: '洗牌开局',
    description: '进行你的第一局 Farmhand Shuffle。',
    rewardDescription: dollarString(reward),
    // Keyed off totalMatchesPlayed (incremented on every settled match -
    // win, loss, or draw) rather than totalWins + totalLosses, so a
    // player's first-ever match still unlocks this even if it's a draw.
    condition: state => state.farmhandShuffle.totalMatchesPlayed > 0,
    reward: state => addMoney(state, reward),
  }))(),

  ((goal = 3, reward = 150) => ({
    id: 'farmhand-shuffle-win-streak-1',
    name: '连胜热浪',
    description: `连续赢下 ${integerString(goal)} 局 Farmhand Shuffle。`,
    rewardDescription: dollarString(reward),
    ...progressAchievement(
      goal,
      state => state.farmhandShuffle.currentWinStreak
    ),
    reward: state => addMoney(state, reward),
  }))(),

  ((goal = 5, reward = 300) => ({
    id: 'farmhand-shuffle-win-streak-2',
    name: '手气正旺',
    description: `连续赢下 ${integerString(goal)} 局 Farmhand Shuffle。`,
    rewardDescription: dollarString(reward),
    ...progressAchievement(
      goal,
      state => state.farmhandShuffle.currentWinStreak
    ),
    reward: state => addMoney(state, reward),
  }))(),

  ((goal = 10, reward = 750) => ({
    id: 'farmhand-shuffle-win-streak-3',
    name: '势不可挡',
    description: `连续赢下 ${integerString(goal)} 局 Farmhand Shuffle。`,
    rewardDescription: dollarString(reward),
    ...progressAchievement(
      goal,
      state => state.farmhandShuffle.currentWinStreak
    ),
    reward: state => addMoney(state, reward),
  }))(),

  ((goal = 100, reward = 25) => ({
    id: 'landscaper',
    name: '造园师',
    description: `在森林里给树施用 ${integerString(
      goal
    )} 袋覆盖物（任意种类均可）。`,
    rewardDescription: `${reward} 单位${itemsMap['rainbow-mulch'].name}`,
    ...progressAchievement(goal, state =>
      sumOfPartialRecordValues(state.mulchApplied)
    ),
    reward: state =>
      addItemToInventory(state, itemsMap['rainbow-mulch'], reward, true),
  }))(),
]

export default achievements

export const achievementsMap = achievements.reduce(
  (acc: Record<string, farmhand.achievement>, achievement) => {
    acc[achievement.id] = achievement

    return acc
  },
  {}
)
