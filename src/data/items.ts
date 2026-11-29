import { fieldMode, itemType } from '../enums.js'
import {
  COW_FEED_ITEM_ID,
  HUGGING_MACHINE_ITEM_ID,
  INITIAL_SPRINKLER_RANGE,
  PURCHASEABLE_COW_PENS,
} from '../constants.js'

const { freeze } = Object
const {
  COW_FEED,
  FERTILIZER,
  HUGGING_MACHINE,
  MILK,
  SCARECROW,
  SPRINKLER,
  WEED,
  WOOD,
} = itemType

export {
  asparagus,
  asparagusSeed,
  blueberry,
  blueberrySeed,
  carrot,
  carrotSeed,
  corn,
  cornSeed,
  garlic,
  garlicSeed,
  // Green grapes
  grapeChardonnay,
  grapeSauvignonBlanc,
  // grapePinotBlanc,
  // grapeMuscat,
  // grapeRiesling,
  // End green grapes
  // Purple grapes
  // grapeMerlot,
  grapeCabernetSauvignon,
  // grapeSyrah,
  grapeTempranillo,
  grapeNebbiolo,
  // End purple grapes
  grapeSeed,
  jalapeno,
  jalapenoSeed,
  olive,
  oliveSeed,
  onion,
  onionSeed,
  pea,
  peaSeed,
  potato,
  potatoSeed,
  pumpkin,
  pumpkinSeed,
  soybean,
  soybeanSeed,
  spinach,
  spinachSeed,
  sunflower,
  sunflowerSeed,
  strawberry,
  strawberrySeed,
  sugarcane,
  sugarcaneSeed,
  sweetPotato,
  sweetPotatoSeed,
  tomato,
  tomatoSeed,
  watermelon,
  watermelonSeed,
  wheat,
  wheatSeed,
} from './crops/index.js'

export { apple, appleSapling, banana, bananaSapling } from './trees/index.js'

export const weed = freeze({
  id: 'weed',
  name: '杂草',
  value: 0.1,
  doesPriceFluctuate: false,
  type: WEED,
})

export {
  bronzeOre,
  coal,
  goldOre,
  ironOre,
  silverOre,
  stone,
  saltRock,
} from './ores/index.js'

////////////////////////////////////////
//
// FOREST RESOURCES
//
////////////////////////////////////////

/**
 * @property farmhand.module:items.wood
 */
export const wood: farmhand.item = freeze({
  description: '从树上砍下的一段结实木材。',
  doesPriceFluctuate: false,
  id: 'wood',
  name: '木材',
  type: WOOD,
  value: 10,
})

////////////////////////////////////////
//
// FIELD TOOLS
//
////////////////////////////////////////

/**
 * @property farmhand.module:items.rainbowFertilizer
 */
export const rainbowFertilizer: farmhand.item = freeze({
  description:
    '帮助作物长得快一些，并在收割后自动补种。补种会消耗种子，没有种子时则会消失。对稻草人也同样有效。',
  enablesFieldMode: fieldMode.FERTILIZE,
  id: 'rainbow-fertilizer',
  name: '彩虹肥料',
  type: FERTILIZER,
  // Rainbow Fertilizer is worth less than regular Fertilizer because it is not
  // sold in the shop. Items that are sold in the shop have automatically
  // reduced resale value, but since that would not apply to Rainbow
  // Fertilizer, it is pre-reduced via this hardcoded value.
  value: 15,
})

/**
 * @property farmhand.module:items.sprinkler
 */
export const sprinkler: farmhand.item = freeze({
  description: '每天自动为相邻植物浇水。',
  enablesFieldMode: fieldMode.SET_SPRINKLER,
  // Note: The actual hoveredPlotRangeSize of sprinklers grows with the
  // player's level.
  hoveredPlotRangeSize: INITIAL_SPRINKLER_RANGE,
  id: 'sprinkler',
  isReplantable: true,
  name: '洒水器',
  type: SPRINKLER,
  value: 120,
})

/**
 * @property farmhand.module:items.scarecrow
 */
export const scarecrow: farmhand.item = freeze({
  description: '防止乌鸦偷吃作物。一个稻草人就能保护整块田地，但它们害怕风暴。',
  enablesFieldMode: fieldMode.SET_SCARECROW,
  // Note: This needs to be a safe number (rather than Infinity) because it
  // potentially gets JSON.stringify-ed during data export. Non-safe numbers
  // get stringify-ed to "null", which breaks reimporting.
  hoveredPlotRangeSize: Number.MAX_SAFE_INTEGER,
  id: 'scarecrow',
  isReplantable: true,
  name: '稻草人',
  type: SCARECROW,
  value: 160,
})

////////////////////////////////////////
//
// COW ITEMS
//
////////////////////////////////////////

/**
 * @property farmhand.module:items.cowFeed
 */
export const cowFeed: farmhand.item = freeze({
  id: COW_FEED_ITEM_ID,
  description: '每头牛每天自动消耗一单位牛饲料。吃饱的牛会增重并保持体重。',
  name: '牛饲料',
  type: COW_FEED,
  value: 5,
})

/**
 * @property farmhand.module:items.huggingMachine
 */
export const huggingMachine: farmhand.item = freeze({
  id: HUGGING_MACHINE_ITEM_ID,
  description: '每天自动拥抱一头牛三次。',
  name: '拥抱机',
  type: HUGGING_MACHINE,
  value: 500,
  getMaxPurchaseQuantity: (state: farmhand.state) => {
    const huggingMachinesInInventory =
      state.inventory.find(i => i.id === HUGGING_MACHINE_ITEM_ID)?.quantity ?? 0

    const huggingMachinesInUse = state.cowInventory.filter(
      cow => cow.isUsingHuggingMachine
    ).length

    const cowCapacity =
      PURCHASEABLE_COW_PENS.get(state.purchasedCowPen)?.cows ?? 0

    return Math.max(
      0,
      cowCapacity - huggingMachinesInInventory - huggingMachinesInUse
    )
  },
})

/**
 * @property farmhand.module:items.milk1
 */
export const milk1: farmhand.item = freeze({
  id: 'milk-1',
  name: 'C级牛奶',
  type: MILK,
  value: 40,
})

/**
 * @property farmhand.module:items.milk2
 */
export const milk2: farmhand.item = freeze({
  id: 'milk-2',
  name: 'B级牛奶',
  type: MILK,
  value: 80,
})

/**
 * @property farmhand.module:items.milk3
 */
export const milk3: farmhand.item = freeze({
  id: 'milk-3',
  name: 'A级牛奶',
  type: MILK,
  value: 120,
})

/**
 * @property farmhand.module:items.rainbowMilk1
 */
export const rainbowMilk1: farmhand.item = freeze({
  id: 'rainbow-milk-1',
  name: 'C级彩虹牛奶',
  type: MILK,
  value: 60,
})

/**
 * @property farmhand.module:items.rainbowMilk2
 */
export const rainbowMilk2: farmhand.item = freeze({
  id: 'rainbow-milk-2',
  name: 'B级彩虹牛奶',
  type: MILK,
  value: 120,
})

/**
 * @property farmhand.module:items.rainbowMilk3
 */
export const rainbowMilk3: farmhand.item = freeze({
  id: 'rainbow-milk-3',
  name: 'A级彩虹牛奶',
  type: MILK,
  value: 180,
})

/**
 * @property farmhand.module:items.chocolateMilk
 */
export const chocolateMilk: farmhand.item = freeze({
  id: 'chocolate-milk',
  name: '巧克力牛奶',
  type: MILK,
  value: 80,
})
