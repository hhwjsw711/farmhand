import { FOREST_AVAILABLE_NOTIFICATION, SHOVEL_UNLOCKED } from './strings.js'
import { itemUnlockLevels, levels } from './data/levels.js'
import { itemsMap } from './data/maps.js'
import { moneyString } from './utils/moneyString.js'
import { stageFocusType, toolType } from './enums.js'
import { getCowDisplayName } from './utils/getCowDisplayName.js'
import { getPlayerName } from './utils/getPlayerName.js'
import { getRandomLevelUpRewardQuantity } from './utils/getRandomLevelUpRewardQuantity.js'
import { integerString } from './utils/integerString.js'

export const CROWS_DESTROYED = (_: any, numCropsDestroyed: number): string =>
  `糟糕！乌鸦毁掉了 ${numCropsDestroyed} 株作物！`

export const COW_PEN_PURCHASED = (_: any, cows: number): string =>
  `购买了一座可容纳 ${cows} 头牛的牛棚！前往「牛棚」页面即可查看你的牛。`

export const CELLAR_PURCHASED = (_: any, kegCapacity: number): string =>
  `购买了一座可容纳 ${kegCapacity} 个酒桶的地窖！前往「地窖」页面即可查看酒桶库存。`

export const MILKS_PRODUCED = (
  _: any,
  milksProduced: Record<string, number>
): string => {
  let message = `你的牛产奶了：
`

  Object.keys(milksProduced)
    .sort()
    .forEach(
      milkName =>
        (message += `  - ${milksProduced[milkName]} ${milkName}
`)
    )

  return message
}

export const FRUIT_READY_TO_HARVEST = (
  _: any,
  fruitReady: Record<string, number>
): string => {
  let message = `森林里的树果可以采摘了：
`

  Object.keys(fruitReady)
    .sort()
    .forEach(
      treeName =>
        (message += `  - ${fruitReady[treeName]} 棵${treeName}树
`)
    )

  return message
}

export const FERTILIZERS_PRODUCED = (
  _: any,
  fertilizersProduced: Record<string, number>
): string => {
  let message = `你的牛产出了肥料：
`

  Object.keys(fertilizersProduced)
    .sort()
    .forEach(
      fertilizerName =>
        (message += `  - ${
          fertilizersProduced[fertilizerName]
        } ${fertilizerName}
`)
    )

  return message
}

export const COW_ATTRITION_MESSAGE = (_: any, cow: farmhand.cow): string =>
  `${cow.name} 因长期吃不饱，饿跑了！`

export const COW_BORN_MESSAGE = (
  _: any,
  parentCow1: farmhand.cow,
  parentCow2: farmhand.cow,
  offspringCow: farmhand.cow
): string =>
  `${parentCow1.name} 和 ${parentCow2.name} 生下了一头小牛：${offspringCow.name}！欢迎来到这个世界，${offspringCow.name}！`

export const RECIPE_LEARNED = (_: any, recipe: farmhand.recipe): string =>
  `你学会了一道新配方：**${recipe.name}**！`

export const RECIPES_LEARNED = (
  _: any,
  learnedRecipes: farmhand.recipe[]
): string => {
  let recipesString = ''
  const learnedRecipeNames = learnedRecipes.map(({ name }) => name)

  if (learnedRecipes.length === 2) {
    recipesString = `**${learnedRecipeNames[0]}** 和 **${learnedRecipeNames[1]}**`
  } else if (learnedRecipes.length > 2) {
    recipesString = `**${learnedRecipeNames
      .slice(0, -1)
      .join('、')}** 和 **${learnedRecipeNames.slice(-1)}**`
  }

  return `你学会了以下配方：${recipesString}！`
}

export const PRICE_CRASH = (_: any, { name }: farmhand.item): string =>
  `${name}价格已跌至谷底！在价格恢复正常前先不要出售。`

export const PRICE_SURGE = (_: any, { name }: { name: string }): string =>
  `${name}价格正处于峰值！现在是出手的时机！`

export const ACHIEVEMENT_COMPLETED = (
  _: any,
  { name, rewardDescription }: { name: string; rewardDescription: string }
): string =>
  `你达成了成就「${name}」！干得漂亮！

你获得了：${rewardDescription}`

export const LOAN_PAYOFF = (_?: any): string =>
  `你把欠银行的钱还清了！你终于自由了！`

export const LOAN_INCREASED = (_: any, loanBalance: number): string =>
  `你新借了一笔贷款，当前余额为 ${moneyString(loanBalance)}。`

export const LOAN_BALANCE_NOTIFICATION = (
  _: any,
  loanBalance: number
): string => `你的贷款余额已增长到 ${moneyString(loanBalance)}。`

export const LEVEL_GAINED_NOTIFICATION = (
  _: any,
  newLevel: number,
  randomCropSeed?: farmhand.item
): string => {
  let chunks = [
    `你升到了 **${newLevel} 级！**干得漂亮！

`,
  ]

  const levelObject = levels[newLevel]

  // These scripted rewards aren't mutually exclusive - a single level (e.g.
  // the one that unlocks the Forest) can carry more than one of them at
  // once, so each gets its own independent check rather than an else-if
  // chain, which would silently drop every reward but the first.
  if (itemUnlockLevels[newLevel]) {
    chunks.push(
      `商店现已上架：**${itemsMap[itemUnlockLevels[newLevel]].name}**。`
    )
  }

  if (levelObject && levelObject.increasesSprinklerRange) {
    chunks.push(`洒水器覆盖范围已扩大。`)
  }

  if (levelObject && levelObject.unlocksTool) {
    if (levelObject.unlocksTool.includes(toolType.SHOVEL)) {
      chunks.push(SHOVEL_UNLOCKED)
    }
  }

  if (levelObject && levelObject.unlocksStageFocusType) {
    if (levelObject.unlocksStageFocusType === stageFocusType.FOREST) {
      chunks.push(FOREST_AVAILABLE_NOTIFICATION)
    }
  }

  // A random crop seed reward only ever applies to levels with no other
  // scripted reward (see processLevelUp.ts) - chunks.length is still 1
  // (just the level-up header) if none of the checks above matched.
  if (chunks.length === 1 && randomCropSeed) {
    chunks.push(
      `你获得了 **${getRandomLevelUpRewardQuantity(newLevel)} 单位${
        randomCropSeed.name
      }** 作为奖励！`
    )
  }

  return chunks.join(' ')
}

export const CONNECTED_TO_ROOM = (_: any, room: string): string =>
  `已连接到房间 **${room}**！`

export const POSITIONS_POSTED_NOTIFICATION = (
  _: any,
  who: string,
  positions: Record<string, number>
): string => {
  const positivePositions: string[] = []
  const negativePositions: string[] = []
  const positionKeys = Object.keys(positions)

  positionKeys.forEach(itemId =>
    (positions[itemId] > 0 ? positivePositions : negativePositions).push(itemId)
  )

  const chunks = positionKeys.length ? [`${who} 扰动了市场！\n`] : []

  if (positivePositions.length) {
    chunks.push('价格上涨：')
    positivePositions.forEach(itemId =>
      chunks.push(`  - ${itemsMap[itemId].name}`)
    )
  }

  if (negativePositions.length) {
    if (positivePositions.length) {
      chunks.push('') // Adds a necessary linebreak
    }

    chunks.push('价格下跌：')
    negativePositions.forEach(itemId =>
      chunks.push(`  - ${itemsMap[itemId].name}`)
    )
  }

  return chunks.join('\n')
}

export const ROOM_FULL_NOTIFICATION = (
  _: any,
  room: string,
  nextRoom: string
): string => `房间 **${room}** 已满！正在尝试房间 **${nextRoom}**…`

export const PURCHASED_ITEM_PEER_NOTIFICATION = (
  _: any,
  quantity: number,
  { name }: farmhand.item
): string => `购买了 ${integerString(quantity)} 单位${name}。`

export const SOLD_ITEM_PEER_NOTIFICATION = (
  _: any,
  quantity: number,
  { name }: farmhand.item
): string => `卖出 ${integerString(quantity)} 单位${name}。`

export const SOLD_FERMENTED_ITEM_PEER_NOTIFICATION = (
  _: any,
  item: farmhand.item
): string => `卖出了一单位${FERMENTED_CROP_NAME(_, item)}。`

export const TOOL_UPGRADED_NOTIFICATION = (
  _: any,
  toolName: string,
  upgradedName: string
): string => `你的${toolName}已升级为 **${upgradedName}**！`

export const INGREDIENTS_LIST_ITEM = (
  _: any,
  quantityNeeded: number,
  ingredientName: string,
  quantityAvailable: string | number
): string =>
  `${quantityNeeded} × ${ingredientName}（现有 ${quantityAvailable}）`

export const OFFER_COW_FOR_TRADE = (_: any, cowDisplayName: string): string =>
  `将 ${cowDisplayName} 挂牌，供在线玩家交易`

export const WITHDRAW_COW_FROM_TRADE = (
  _: any,
  cowDisplayName: string
): string => `将 ${cowDisplayName} 收回，不再参与交易`

export const COW_TRADED_NOTIFICATION = (
  _: any,
  cowTradedAway: farmhand.cow,
  cowReceived: farmhand.cow,
  playerId: string,
  allowCustomPeerCowNames: boolean
): string =>
  `你用 ${getCowDisplayName(
    cowTradedAway,
    playerId,
    allowCustomPeerCowNames
  )} 换来了 ${getCowDisplayName(
    cowReceived,
    playerId,
    allowCustomPeerCowNames
  )}！`

export const SHOVELED_PLOT = (_: any, item: farmhand.item): string =>
  `翻掘出${item.name}的地块`

export const FERMENTED_CROP_NAME = (_: any, item: farmhand.item): string =>
  `发酵${item.name}`

export const KEG_SPOILED_MESSAGE = (_: any, keg: farmhand.keg): string =>
  `糟糕！你的 ${FERMENTED_CROP_NAME(_, itemsMap[keg.itemId])} 变质了！`

export const KEGS_READY_TO_SELL = (
  _: any,
  kegsReady: Record<string, number>
): string => {
  let message = `地窖里的酒桶可以出售了：
`

  Object.keys(kegsReady)
    .sort()
    .forEach(
      name =>
        (message += `  - ${kegsReady[name]} ${name}
`)
    )

  return message
}

export const NEW_COW_OFFERED_FOR_TRADE = (
  _: any,
  peerMetadata: farmhand.peerMetadata
): string => `${getPlayerName(peerMetadata.playerId)} 挂出了一头新的待交易牛！`

export const FOREST_EXPANDED = (_: any, numTrees: number): string =>
  `森林扩张了！你现在最多可以栽种 ${numTrees} 棵树。`

export const EXPERIENCE_GAUGE_TOOLTIP_LABEL = (
  _: any,
  experiencePointsToNextLevel: number,
  nextLevel: number
): string => {
  if (experiencePointsToNextLevel === 1) {
    return `再获得 1 点经验即可到达 ${integerString(nextLevel)} 级！`
  }

  return `还需 ${integerString(
    experiencePointsToNextLevel
  )} 点经验即可到达 ${integerString(nextLevel)} 级`
}
