import { itemType, fieldMode, recipeType } from '../enums.js'
import {
  GRAPES_REQUIRED_FOR_WINE,
  RECIPE_INGREDIENT_VALUE_MULTIPLIER,
} from '../constants.js'
import { getYeastRequiredForWine } from '../utils/getYeastRequiredForWine.js'

import * as items from './items.js'
import baseItemsMap from './items-map.js'
import { grapeVarietyNameMap } from './crops/grape.js'

const itemsMap = { ...baseItemsMap }

interface PartialRecipe {
  id: string
  name: string
  ingredients: Record<string, number>
  condition: (state: farmhand.state) => boolean
  description?: string
  recipeType: any
  type?: any
  [key: string]: any
}

const convertToRecipe = (partialRecipe: PartialRecipe): farmhand.recipe => {
  const recipe = Object.freeze({
    type: itemType.CRAFTED_ITEM,
    value: Object.keys(partialRecipe.ingredients).reduce(
      (sum, itemId) =>
        sum +
        RECIPE_INGREDIENT_VALUE_MULTIPLIER *
          itemsMap[itemId].value *
          partialRecipe.ingredients[itemId],
      0
    ),
    ...partialRecipe,
  })

  itemsMap[partialRecipe.id] = recipe

  return recipe
}

/**
 * @property farmhand.module:recipes.salt
 */
export const salt: farmhand.recipe = convertToRecipe({
  id: 'salt',
  name: '盐',
  ingredients: {
    [items.saltRock.id]: 1,
  },
  condition: state => (state.itemsSold[items.saltRock.id] || 0) >= 30,
  description: '可用于调味和发酵。',
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.flour
 */
export const flour: farmhand.recipe = convertToRecipe({
  id: 'flour',
  name: '面粉',
  ingredients: {
    [items.wheat.id]: 10,
  },
  condition: state => (state.itemsSold[items.wheat.id] || 0) >= 20,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.sugar
 */
export const sugar: farmhand.recipe = convertToRecipe({
  id: 'sugar',
  name: '糖',
  ingredients: {
    [items.sugarcane.id]: 5,
  },
  condition: state => (state.itemsSold[items.sugarcane.id] || 0) >= 25,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.yeast
 */
export const yeast: farmhand.recipe = convertToRecipe({
  id: 'yeast',
  name: '酵母',
  ingredients: {
    [flour.id]: 5,
  },
  condition: state => (state.itemsSold[flour.id] || 0) >= 25,
  recipeType: recipeType.KITCHEN,
})

const getWineRecipeFromGrape = (grape: farmhand.grape): farmhand.wine => {
  return {
    ...convertToRecipe({
      id: grape.wineId,
      name: `${grapeVarietyNameMap[grape.variety]}葡萄酒`,
      type: itemType.CRAFTED_ITEM,
      ingredients: {
        [grape.id]: GRAPES_REQUIRED_FOR_WINE,
        [yeast.id]: getYeastRequiredForWine(grape.variety),
      },
      recipeType: recipeType.WINE,
      // NOTE: This prevents wines from appearing in the Learned Recipes list in the Workshop
      condition: () => false,
    }),
    variety: grape.variety,
  }
}

/**
 * @property farmhand.module:recipes.bread
 */
export const bread: farmhand.recipe = convertToRecipe({
  id: 'bread',
  name: '面包',
  ingredients: {
    [flour.id]: 10,
    [yeast.id]: 5,
  },
  condition: state =>
    (state.itemsSold[flour.id] || 0) >= 30 &&
    (state.itemsSold[yeast.id] || 0) >= 15,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.butter
 */
export const butter: farmhand.recipe = convertToRecipe({
  id: 'butter',
  name: '黄油',
  ingredients: {
    [items.milk3.id]: 5,
  },
  condition: state => (state.itemsSold[items.milk3.id] || 0) >= 30,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.sunButter
 */
export const sunButter: farmhand.recipe = convertToRecipe({
  id: 'sun-butter',
  name: '葵花籽酱',
  ingredients: {
    [items.sunflower.id]: 25,
  },
  condition: state => (state.itemsSold[items.sunflower.id] || 0) >= 200,
  recipeType: recipeType.KITCHEN,
})

/*
 * @property farmhand.module:recipes.oliveOil
 * @type {farmhand.recipe}
 */
export const oliveOil = convertToRecipe({
  id: 'olive-oil',
  name: '橄榄油',
  ingredients: {
    [items.olive.id]: 250,
  },
  condition: state => (state.itemsSold[items.olive.id] || 0) >= 500,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.cheese
 */
export const cheese: farmhand.recipe = convertToRecipe({
  id: 'cheese',
  name: '奶酪',
  ingredients: {
    [items.milk3.id]: 8,
  },
  condition: state => (state.itemsSold[items.milk3.id] || 0) >= 20,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.rainbowCheese
 */
export const rainbowCheese: farmhand.recipe = convertToRecipe({
  id: 'rainbowCheese',
  name: '彩虹奶酪',
  ingredients: {
    [items.rainbowMilk3.id]: 10,
  },
  condition: state => (state.itemsSold[items.rainbowMilk3.id] || 0) >= 30,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.chocolate
 */
export const chocolate: farmhand.recipe = convertToRecipe({
  id: 'chocolate',
  name: '巧克力',
  ingredients: {
    [items.chocolateMilk.id]: 10,
  },
  condition: state => (state.itemsSold[items.chocolateMilk.id] || 0) >= 25,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.carrotSoup
 */
export const carrotSoup: farmhand.recipe = convertToRecipe({
  id: 'carrot-soup',
  name: '胡萝卜汤',
  ingredients: {
    [items.carrot.id]: 4,
  },
  condition: state => (state.itemsSold[items.carrot.id] || 0) >= 10,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.jackolantern
 */
export const jackolantern: farmhand.recipe = convertToRecipe({
  id: 'jackolantern',
  name: '南瓜灯',
  ingredients: {
    [items.pumpkin.id]: 1,
  },
  condition: state => (state.itemsSold[items.pumpkin.id] || 0) >= 50,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.spaghetti
 */
export const spaghetti: farmhand.recipe = convertToRecipe({
  id: 'spaghetti',
  name: '意式细面',
  ingredients: {
    [items.wheat.id]: 10,
    [items.tomato.id]: 2,
  },
  condition: state =>
    (state.itemsSold[items.wheat.id] || 0) >= 20 &&
    (state.itemsSold[items.tomato.id] || 0) >= 5,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.frenchOnionSoup
 */
export const frenchOnionSoup: farmhand.recipe = convertToRecipe({
  id: 'french-onion-soup',
  name: '法式洋葱汤',
  ingredients: {
    [items.onion.id]: 5,
    [cheese.id]: 2,
    [salt.id]: 2,
  },
  condition: state =>
    (state.itemsSold[items.onion.id] || 0) >= 15 &&
    (state.itemsSold[cheese.id] || 0) >= 10,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.burger
 */
export const burger: farmhand.recipe = convertToRecipe({
  id: 'burger',
  name: '汉堡',
  ingredients: {
    [bread.id]: 1,
    [cheese.id]: 1,
    [items.onion.id]: 1,
    [items.soybean.id]: 12,
    [items.spinach.id]: 1,
    [items.tomato.id]: 1,
  },
  condition: state =>
    (state.itemsSold[bread.id] || 0) >= 5 &&
    (state.itemsSold[cheese.id] || 0) >= 5 &&
    (state.itemsSold[items.onion.id] || 0) >= 5 &&
    (state.itemsSold[items.soybean.id] || 0) >= 25 &&
    (state.itemsSold[items.spinach.id] || 0) >= 5 &&
    (state.itemsSold[items.tomato.id] || 0) >= 5,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.summerSalad
 */
export const summerSalad: farmhand.recipe = convertToRecipe({
  id: 'summer-salad',
  name: '夏日沙拉',
  ingredients: {
    [items.spinach.id]: 6,
    [items.corn.id]: 1,
    [items.carrot.id]: 1,
  },
  condition: state =>
    (state.itemsSold[items.spinach.id] || 0) >= 30 &&
    (state.itemsSold[items.corn.id] || 0) > 5 &&
    (state.itemsSold[items.carrot.id] || 0) > 5,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.soyMilk
 */
export const soyMilk: farmhand.recipe = convertToRecipe({
  id: 'soy-milk',
  name: '豆奶',
  ingredients: {
    [items.soybean.id]: 20,
  },
  condition: state => (state.itemsSold[items.soybean.id] || 0) >= 100,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.chocolateSoyMilk
 */
export const chocolateSoyMilk: farmhand.recipe = convertToRecipe({
  id: 'chocolate-soy-milk',
  name: '巧克力豆奶',
  ingredients: {
    [soyMilk.id]: 1,
    [chocolate.id]: 1,
  },
  condition: state =>
    (state.itemsSold[soyMilk.id] || 0) >= 5 &&
    (state.itemsSold[chocolate.id] || 0) >= 5,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.tofu
 */
export const tofu: farmhand.recipe = convertToRecipe({
  id: 'tofu',
  name: '豆腐',
  ingredients: {
    [soyMilk.id]: 4,
  },
  condition: state => (state.itemsSold[soyMilk.id] || 0) >= 20,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.chicknPotPie
 */
export const chicknPotPie: farmhand.recipe = convertToRecipe({
  id: 'chickn-pot-pie',
  name: '素鸡派',
  ingredients: {
    [tofu.id]: 6,
    [items.pea.id]: 10,
    [items.carrot.id]: 8,
    [items.wheat.id]: 12,
    [soyMilk.id]: 3,
  },
  condition: state =>
    (state.itemsSold[tofu.id] || 0) >= 30 &&
    (state.itemsSold[items.pea.id] || 0) >= 225 &&
    (state.itemsSold[items.carrot.id] || 0) >= 300 &&
    (state.itemsSold[items.wheat.id] || 0) >= 425 &&
    (state.itemsSold[soyMilk.id] || 0) >= 15,
  recipeType: recipeType.KITCHEN,
  isPie: true,
})

/**
 * @property farmhand.module:recipes.hotSauce
 */
export const hotSauce: farmhand.recipe = convertToRecipe({
  id: 'hot-sauce',
  name: '辣酱',
  ingredients: {
    [items.jalapeno.id]: 10,
    [salt.id]: 1,
  },
  condition: state => (state.itemsSold[items.jalapeno.id] || 0) >= 50,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.salsa
 */
export const salsa: farmhand.recipe = convertToRecipe({
  id: 'salsa',
  name: '莎莎酱',
  ingredients: {
    [items.jalapeno.id]: 1,
    [items.onion.id]: 1,
    [items.tomato.id]: 1,
    [items.corn.id]: 1,
  },
  condition: state =>
    (state.itemsSold[items.jalapeno.id] || 0) >= 5 &&
    (state.itemsSold[items.onion.id] || 0) >= 5 &&
    (state.itemsSold[items.tomato.id] || 0) >= 5 &&
    (state.itemsSold[items.corn.id] || 0) >= 5,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.spicyCheese
 */
export const spicyCheese: farmhand.recipe = convertToRecipe({
  id: 'spicy-cheese',
  name: '辣味奶酪',
  ingredients: {
    [items.jalapeno.id]: 4,
    [items.milk3.id]: 10,
  },
  condition: state =>
    (state.itemsSold[items.jalapeno.id] || 0) >= 20 &&
    (state.itemsSold[items.milk3.id] || 0) >= 50,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.vegetableOil
 */
export const vegetableOil: farmhand.recipe = convertToRecipe({
  id: 'vegetable-oil',
  name: '植物油',
  ingredients: {
    [items.soybean.id]: 350,
  },
  condition: state => (state.itemsSold[items.soybean.id] || 0) >= 900,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.friedTofu
 */
export const friedTofu: farmhand.recipe = convertToRecipe({
  id: 'fried-tofu',
  name: '炸豆腐',
  ingredients: {
    [tofu.id]: 1,
    [vegetableOil.id]: 2,
  },
  condition: state =>
    (state.itemsSold[tofu.id] || 0) >= 50 &&
    (state.itemsSold[vegetableOil.id] || 0) >= 50,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.spicyPickledGarlic
 */
export const spicyPickledGarlic: farmhand.recipe = convertToRecipe({
  id: 'spicy-pickled-garlic',
  name: '辣泡蒜',
  ingredients: {
    [items.jalapeno.id]: 2,
    [items.garlic.id]: 5,
  },
  condition: state =>
    (state.itemsSold[items.jalapeno.id] || 0) >= 12 &&
    (state.itemsSold[items.garlic.id] || 0) >= 25,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.garlicFries
 */
export const garlicFries: farmhand.recipe = convertToRecipe({
  id: 'garlic-fries',
  name: '蒜香薯条',
  ingredients: {
    [items.potato.id]: 5,
    [items.garlic.id]: 3,
    [vegetableOil.id]: 1,
    [salt.id]: 2,
  },
  condition: state =>
    (state.itemsSold[items.potato.id] || 0) >= 50 &&
    (state.itemsSold[items.garlic.id] || 0) >= 30,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.garlicBread
 */
export const garlicBread: farmhand.recipe = convertToRecipe({
  id: 'garlic-bread',
  name: '蒜香面包',
  ingredients: {
    [bread.id]: 1,
    [items.garlic.id]: 5,
    [oliveOil.id]: 1,
  },
  condition: state =>
    (state.itemsSold[bread.id] || 0) >= 30 &&
    (state.itemsSold[oliveOil.id] || 0) >= 20 &&
    (state.itemsSold[items.garlic.id] || 0) >= 50,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.strawberryJam
 */
export const strawberryJam: farmhand.recipe = convertToRecipe({
  id: 'strawberry-jam',
  name: '草莓果酱',
  ingredients: {
    [items.strawberry.id]: 10,
  },
  condition: state => (state.itemsSold[items.strawberry.id] || 0) >= 60,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.spicyAppleJam
 */
export const spicyAppleJam: farmhand.recipe = convertToRecipe({
  id: 'spicy-apple-jam',
  name: '辣味苹果酱',
  ingredients: {
    [items.apple.id]: 10,
    [items.jalapeno.id]: 3,
  },
  condition: state =>
    (state.itemsSold[items.apple.id] || 0) >= 60 &&
    (state.itemsSold[items.jalapeno.id] || 0) >= 15,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.popcorn
 */
export const popcorn: farmhand.recipe = convertToRecipe({
  id: 'popcorn',
  name: '爆米花',
  ingredients: {
    [items.corn.id]: 2,
    [butter.id]: 1,
  },
  condition: state =>
    (state.itemsSold[items.corn.id] || 0) >= 12 &&
    (state.itemsSold[butter.id] || 0) >= 6,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.pumpkinPie
 */
export const pumpkinPie: farmhand.recipe = convertToRecipe({
  id: 'pumpkin-pie',
  name: '南瓜派',
  ingredients: {
    [items.pumpkin.id]: 4,
    [items.wheat.id]: 10,
    [butter.id]: 2,
  },
  condition: state =>
    (state.itemsSold[items.pumpkin.id] || 0) >= 200 &&
    (state.itemsSold[items.wheat.id] || 0) >= 250 &&
    (state.itemsSold[butter.id] || 0) >= 75,
  recipeType: recipeType.KITCHEN,
  isPie: true,
})

/**
 * @property farmhand.module:recipes.applePie
 */
export const applePie: farmhand.recipe = convertToRecipe({
  id: 'apple-pie',
  name: '苹果派',
  ingredients: {
    [items.apple.id]: 4,
    [flour.id]: 2,
    [butter.id]: 2,
  },
  condition: state =>
    (state.itemsSold[items.apple.id] || 0) >= 60 &&
    (state.itemsSold[flour.id] || 0) >= 15 &&
    (state.itemsSold[butter.id] || 0) >= 75,
  recipeType: recipeType.KITCHEN,
  isPie: true,
})

/**
 * @property farmhand.module:recipes.appleJuice
 */
export const appleJuice: farmhand.recipe = convertToRecipe({
  id: 'apple-juice',
  name: '苹果汁',
  ingredients: {
    [items.apple.id]: 6,
    [sugar.id]: 2,
  },
  condition: state =>
    (state.itemsSold[items.apple.id] || 0) >= 60 &&
    (state.itemsSold[sugar.id] || 0) >= 10,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.grapeSyrup
 */
export const grapeSyrup: farmhand.recipe = convertToRecipe({
  id: 'grape-syrup',
  name: '葡萄糖浆',
  ingredients: {
    [items.grapeCabernetSauvignon.id]: 8,
  },
  condition: state =>
    (state.itemsSold[items.grapeCabernetSauvignon.id] || 0) >= 25,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.bananaBread
 */
export const bananaBread: farmhand.recipe = convertToRecipe({
  id: 'banana-bread',
  name: '香蕉面包',
  ingredients: {
    [items.banana.id]: 4,
    [flour.id]: 3,
    [oliveOil.id]: 1,
  },
  condition: state =>
    (state.itemsSold[items.banana.id] || 0) >= 60 &&
    (state.itemsSold[flour.id] || 0) >= 20 &&
    (state.itemsSold[oliveOil.id] || 0) >= 20,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.bananaCreamPie
 */
export const bananaCreamPie: farmhand.recipe = convertToRecipe({
  id: 'banana-cream-pie',
  name: '香蕉奶油派',
  ingredients: {
    [items.banana.id]: 4,
    [flour.id]: 2,
    [butter.id]: 2,
    [sugar.id]: 2,
    [items.milk3.id]: 5,
  },
  condition: state =>
    (state.itemsSold[items.banana.id] || 0) >= 60 &&
    (state.itemsSold[flour.id] || 0) >= 15 &&
    (state.itemsSold[butter.id] || 0) >= 75 &&
    (state.itemsSold[sugar.id] || 0) >= 10 &&
    (state.itemsSold[items.milk3.id] || 0) >= 30,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.sweetPotatoPie
 */
export const sweetPotatoPie: farmhand.recipe = convertToRecipe({
  id: 'sweet-potato-pie',
  name: '红薯派',
  ingredients: {
    [items.sweetPotato.id]: 6,
    [items.wheat.id]: 10,
    [butter.id]: 2,
  },
  condition: state =>
    (state.itemsSold[items.sweetPotato.id] || 0) >= 200 &&
    (state.itemsSold[items.wheat.id] || 0) >= 250 &&
    (state.itemsSold[butter.id] || 0) >= 75,
  recipeType: recipeType.KITCHEN,
  isPie: true,
})

/**
 * @property farmhand.module:recipes.sweetPotatoFries
 */
export const sweetPotatoFries: farmhand.recipe = convertToRecipe({
  id: 'sweet-potato-fries',
  name: '红薯薯条',
  ingredients: {
    [items.sweetPotato.id]: 10,
    [vegetableOil.id]: 1,
    [salt.id]: 1,
  },
  condition: state => (state.itemsSold[items.sweetPotato.id] || 0) >= 100,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.onionRings
 */
export const onionRings: farmhand.recipe = convertToRecipe({
  id: 'onion-rings',
  name: '洋葱圈',
  ingredients: {
    [items.onion.id]: 1,
    [vegetableOil.id]: 1,
    [items.wheat.id]: 5,
    [soyMilk.id]: 1,
    [salt.id]: 3,
  },
  condition: state =>
    (state.itemsSold[items.onion.id] || 0) >= 50 &&
    (state.itemsSold[vegetableOil.id] || 0) > 20 &&
    (state.itemsSold[soyMilk.id] || 0) > 20 &&
    (state.itemsSold[items.wheat.id] || 0) > 30,
  recipeType: recipeType.KITCHEN,
})

/**
 * @property farmhand.module:recipes.bronzeIngot
 */
export const bronzeIngot: farmhand.recipe = convertToRecipe({
  id: 'bronze-ingot',
  name: '青铜锭',
  ingredients: {
    [items.bronzeOre.id]: 5,
    [items.coal.id]: 5,
  },
  condition: state =>
    state.purchasedSmelter > 0 &&
    (state.itemsSold[items.bronzeOre.id] || 0) >= 50,
  recipeType: recipeType.FORGE,
})

/**
 * @property farmhand.module:recipes.ironIngot
 */
export const ironIngot: farmhand.recipe = convertToRecipe({
  id: 'iron-ingot',
  name: '铁锭',
  ingredients: {
    [items.ironOre.id]: 5,
    [items.coal.id]: 12,
  },
  condition: state =>
    state.purchasedSmelter > 0 &&
    (state.itemsSold[items.ironOre.id] || 0) >= 50,
  recipeType: recipeType.FORGE,
})

/**
 * @property farmhand.module:recipes.silverIngot
 */
export const silverIngot: farmhand.recipe = convertToRecipe({
  id: 'silver-ingot',
  name: '银锭',
  ingredients: {
    [items.silverOre.id]: 5,
    [items.coal.id]: 8,
  },
  condition: state =>
    state.purchasedSmelter > 0 &&
    (state.itemsSold[items.silverOre.id] || 0) >= 50,
  recipeType: recipeType.FORGE,
})

/**
 * @property farmhand.module:recipes.goldIngot
 */
export const goldIngot: farmhand.recipe = convertToRecipe({
  id: 'gold-ingot',
  name: '金锭',
  ingredients: {
    [items.goldOre.id]: 5,
    [items.coal.id]: 10,
  },
  condition: state =>
    state.purchasedSmelter > 0 &&
    (state.itemsSold[items.goldOre.id] || 0) >= 50,
  recipeType: recipeType.FORGE,
})

/**
 * @property farmhand.module:recipes.basicLightningRod
 */
export const basicLightningRod: farmhand.recipe = convertToRecipe({
  id: 'basic-lightning-rod',
  name: '基础避雷针',
  type: itemType.LIGHTNING_ROD,
  description:
    '放置在田地里，可在风暴中保护田地免遭雷击。可承受 10 次雷击后被摧毁。',
  enablesFieldMode: fieldMode.SET_LIGHTNING_ROD,
  hoveredPlotRangeSize: Number.MAX_SAFE_INTEGER,
  lightningStrikeCapacity: 10,
  destructionYield: { itemId: items.ironOre.id, quantity: 4 },
  ingredients: {
    [ironIngot.id]: 5,
  },
  condition: state =>
    state.purchasedSmelter > 0 && (state.itemsSold[ironIngot.id] || 0) >= 10,
  recipeType: recipeType.FORGE,
})

/**
 * @property farmhand.module:recipes.superiorLightningRod
 */
export const superiorLightningRod: farmhand.recipe = convertToRecipe({
  id: 'superior-lightning-rod',
  name: '进阶避雷针',
  type: itemType.LIGHTNING_ROD,
  description:
    '放置在田地里，可在风暴中保护田地免遭雷击。可承受 25 次雷击后被摧毁。',
  enablesFieldMode: fieldMode.SET_LIGHTNING_ROD,
  hoveredPlotRangeSize: Number.MAX_SAFE_INTEGER,
  lightningStrikeCapacity: 25,
  destructionYield: { itemId: items.silverOre.id, quantity: 4 },
  ingredients: {
    [ironIngot.id]: 4,
    [silverIngot.id]: 3,
  },
  condition: state =>
    state.purchasedSmelter > 0 && (state.itemsSold[silverIngot.id] || 0) >= 10,
  recipeType: recipeType.FORGE,
})

/**
 * @property farmhand.module:recipes.ultimateLightningRod
 */
export const ultimateLightningRod: farmhand.recipe = convertToRecipe({
  id: 'ultimate-lightning-rod',
  name: '终极避雷针',
  type: itemType.LIGHTNING_ROD,
  description:
    '放置在田地里，可在风暴中保护田地免遭雷击。可承受 100 次雷击后被摧毁。',
  enablesFieldMode: fieldMode.SET_LIGHTNING_ROD,
  hoveredPlotRangeSize: Number.MAX_SAFE_INTEGER,
  lightningStrikeCapacity: 100,
  destructionYield: { itemId: items.goldOre.id, quantity: 4 },
  ingredients: {
    [ironIngot.id]: 4,
    [goldIngot.id]: 3,
  },
  condition: state =>
    state.purchasedSmelter > 0 && (state.itemsSold[goldIngot.id] || 0) >= 10,
  recipeType: recipeType.FORGE,
})

export const compost = convertToRecipe({
  id: 'compost',
  name: '堆肥',
  ingredients: {
    [items.weed.id]: 10,
  },
  condition: state =>
    state.purchasedComposter > 0 &&
    (state.itemsSold[items.weed.id] || 0) >= 100,
  description: '可以用来制作肥料。',
  recipeType: recipeType.RECYCLING,
  type: itemType.CRAFTED_ITEM,
})

/**
 * @property farmhand.module:recipes.fertilizer
 */
export const fertilizer: farmhand.item = convertToRecipe({
  id: 'fertilizer',
  name: '肥料',
  ingredients: {
    [compost.id]: 3,
  },
  condition: state =>
    state.purchasedComposter > 0 && (state.itemsSold[compost.id] || 0) >= 10,
  description: '帮助作物生长和成熟得快一些。',
  enablesFieldMode: fieldMode.FERTILIZE,
  recipeType: recipeType.RECYCLING,
  type: itemType.FERTILIZER,
  value: 25,
})

/**
 * @property farmhand.module:recipes.woodChips
 */
export const woodChips: farmhand.recipe = convertToRecipe({
  id: 'wood-chips',
  name: '木屑',
  ingredients: { [items.wood.id]: 1 },
  condition: state =>
    state.purchasedWoodChipper > 0 &&
    (state.itemsSold[items.wood.id] || 0) >= 20,
  description: '切碎的木料，可用于制作覆盖物。',
  recipeType: recipeType.WOOD_CHIPPER,
  type: itemType.CRAFTED_ITEM,
})

/**
 * @property farmhand.module:recipes.mulch
 */
export const mulch: farmhand.recipe = convertToRecipe({
  id: 'mulch',
  name: '覆盖物',
  ingredients: { [woodChips.id]: 3, [compost.id]: 1 },
  condition: state =>
    state.purchasedWoodChipper > 0 &&
    (state.itemsSold[woodChips.id] || 0) >= 10,
  description: '帮助树木长得快一些。',
  enablesFieldMode: fieldMode.FERTILIZE,
  recipeType: recipeType.WOOD_CHIPPER,
  type: itemType.MULCH,
  // Also directly purchasable in the Shop's Supplies tab - mirrors how
  // fertilizer's value (25) doubles as both its sell price and its Shop
  // purchase price (purchaseItem.ts prices off an item's own `value`,
  // adjusted by daily fluctuation - there's no separate "shop price"
  // field).
  value: 50,
})

/**
 * @property farmhand.module:recipes.rainbowMulch
 */
export const rainbowMulch: farmhand.recipe = convertToRecipe({
  id: 'rainbow-mulch',
  name: '彩虹覆盖物',
  ingredients: {
    [woodChips.id]: 3,
    [items.rainbowFertilizer.id]: 1,
  },
  // Mirrors mulch's own condition (rather than checking
  // state.learnedRecipes['mulch'], which reflects the *previous*
  // updateLearnedRecipes pass, not this one) - held back until the same
  // point mulch itself unlocks, plus proof the player has actually gotten
  // rainbow-fertilizer at least once (no itemsSold-style "sell some of
  // it first" gate, unlike wood-chips/mulch above - rainbow-fertilizer is
  // already rare, and the player needs it to make rainbow-mulch, not to
  // sell it away).
  condition: state =>
    state.purchasedWoodChipper > 0 &&
    (state.itemsSold[woodChips.id] || 0) >= 10 &&
    state.hasProducedRainbowFertilizer,
  description: '帮助树木长得快一些，并加快树果的再次成熟。',
  enablesFieldMode: fieldMode.FERTILIZE,
  recipeType: recipeType.WOOD_CHIPPER,
  type: itemType.MULCH,
})

/**
 * @property farmhand.module:recipes.wineChardonnay
 */
export const wineChardonnay = getWineRecipeFromGrape({
  ...items.grapeChardonnay,
})

/**
 * @property farmhand.module:recipes.wineSauvignonBlanc
 */
export const wineSauvignonBlanc = getWineRecipeFromGrape({
  ...items.grapeSauvignonBlanc,
})

///**
// * @property farmhand.module:recipes.winePinotBlanc
// */
//export const winePinotBlanc = getWineRecipeFromGrape({
//  ...items.grapePinotBlanc,
//})

///**
// * @property farmhand.module:recipes.wineMuscat
// */
//export const wineMuscat = getWineRecipeFromGrape({
//  ...items.grapeMuscat,
//})

///**
// * @property farmhand.module:recipes.wineRiesling
// */
//export const wineRiesling = getWineRecipeFromGrape({
//  ...items.grapeRiesling,
//})

///**
// * @property farmhand.module:recipes.wineMerlot
// */
//export const wineMerlot = getWineRecipeFromGrape({
//  ...items.grapeMerlot,
//})

/**
 * @property farmhand.module:recipes.wineCabernetSauvignon
 */
export const wineCabernetSauvignon = getWineRecipeFromGrape({
  ...items.grapeCabernetSauvignon,
})

///**
// * @property farmhand.module:recipes.wineSyrah
// */
//export const wineSyrah = getWineRecipeFromGrape({
//  ...items.grapeSyrah,
//})

/**
 * @property farmhand.module:recipes.wineTempranillo
 */
export const wineTempranillo = getWineRecipeFromGrape({
  ...items.grapeTempranillo,
})

/**
 * @property farmhand.module:recipes.wineNebbiolo
 */
export const wineNebbiolo = getWineRecipeFromGrape({
  ...items.grapeNebbiolo,
})
