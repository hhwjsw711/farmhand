import React from 'react'
import Button from '@mui/material/Button/index.js'
import Card from '@mui/material/Card/index.js'
import CardActions from '@mui/material/CardActions/index.js'
import CardContent from '@mui/material/CardContent/index.js'
import CardHeader from '@mui/material/CardHeader/index.js'
import Tab from '@mui/material/Tab/index.js'
import Tabs from '@mui/material/Tabs/index.js'
import Typography from '@mui/material/Typography/index.js'

import FarmhandContext from '../Farmhand/Farmhand.context.js'
import { moneyString } from '../../utils/moneyString.js'
import { dollarString } from '../../utils/dollarString.js'
import { getCostOfNextStorageExpansion } from '../../utils/getCostOfNextStorageExpansion.js'
import { integerString } from '../../utils/integerString.js'
import { memoize } from '../../utils/memoize.js'
import { items } from '../../img/index.js'
import { itemType, stageFocusType, toolType } from '../../enums.js'
import {
  INFINITE_STORAGE_LIMIT,
  PURCHASEABLE_CELLARS,
  PURCHASEABLE_COMBINES,
  PURCHASEABLE_COMPOSTERS,
  PURCHASEABLE_COW_PENS,
  PURCHASEABLE_FIELD_SIZES,
  PURCHASABLE_FOREST_SIZES,
  PURCHASEABLE_SMELTERS,
  PURCHASEABLE_WOOD_CHIPPERS,
  STORAGE_EXPANSION_AMOUNT,
} from '../../constants.js'
import Inventory from '../Inventory/index.js'
import TierPurchase from '../TierPurchase/index.js'
import { Div } from '../Elements/index.js'
import { centerTabsSx } from '../../styles/sx.js'
import { useTabQueryParam } from '../../hooks/useTabQueryParam.js'

import { TabPanel, a11yProps } from './TabPanel/index.js'

const getShopCategory = (
  item: farmhand.item
): 'seeds' | 'saplings' | 'fieldTools' => {
  if (item.type === itemType.CROP) return 'seeds'
  if (item.type === itemType.TREE && item.isPlantableTree) return 'saplings'
  return 'fieldTools'
}

const categorizeShopInventory = memoize(
  (
    shopInventory: farmhand.item[]
  ): Record<'seeds' | 'saplings' | 'fieldTools', farmhand.item[]> =>
    shopInventory.reduce(
      (acc, inventoryItem) => {
        acc[getShopCategory(inventoryItem)].push(inventoryItem)

        return acc
      },
      {
        seeds: [] as farmhand.item[],
        saplings: [] as farmhand.item[],
        fieldTools: [] as farmhand.item[],
      }
    )
)

export const Shop = ({
  handleCombinePurchase,
  handleComposterPurchase,
  handleCowPenPurchase,
  handleCellarPurchase,
  handleFieldPurchase,
  handleForestPurchase,
  handleSmelterPurchase,
  handleStorageExpansionPurchase,
  handleWoodChipperPurchase,
  inventoryLimit,
  levelEntitlements,
  money,
  purchasedCombine,
  purchasedComposter,
  purchasedCowPen,
  purchasedCellar,
  purchasedField,
  purchasedForest,
  purchasedSmelter,
  purchasedWoodChipper,
  shopInventory,
  toolLevels,
  valueAdjustments,

  storageUpgradeCost = getCostOfNextStorageExpansion(inventoryLimit),
}: {
  handleCombinePurchase: (id: number) => void
  handleComposterPurchase: (id: number) => void
  handleCowPenPurchase: (id: number) => void
  handleCellarPurchase: (id: number) => void
  handleFieldPurchase: (id: number) => void
  handleForestPurchase: (id: number) => void
  handleSmelterPurchase: (id: number) => void
  handleStorageExpansionPurchase: () => void
  handleWoodChipperPurchase: (id: number) => void
  inventoryLimit: number
  levelEntitlements: farmhand.levelEntitlements
  money: number
  purchasedCombine: number
  purchasedComposter: number
  purchasedCowPen: number
  purchasedCellar: number
  purchasedField: number
  purchasedForest: number
  purchasedSmelter: number
  purchasedWoodChipper: number
  shopInventory: farmhand.item[]
  toolLevels: Record<string, string>
  valueAdjustments: Record<string, number>
  storageUpgradeCost?: number
}) => {
  const { seeds, saplings, fieldTools } = categorizeShopInventory(shopInventory)

  const isForestUnlocked =
    levelEntitlements.stageFocusType[stageFocusType.FOREST]

  const showSaplings = isForestUnlocked && saplings.length > 0

  const suppliesTabIndex = showSaplings ? 2 : 1
  const upgradesTabIndex = showSaplings ? 3 : 2

  const [currentTab, setCurrentTab] = useTabQueryParam(
    ['种子', showSaplings ? '树苗' : '', '补给', '升级'].filter(Boolean)
  )

  return (
    <Div className="Shop" sx={centerTabsSx}>
      <Tabs
        value={currentTab}
        onChange={(_e, newTab) => setCurrentTab(newTab)}
        aria-label="商店页签"
      >
        <Tab {...{ label: '种子', ...a11yProps(0) }} />
        {showSaplings ? <Tab {...{ label: '树苗', ...a11yProps(1) }} /> : null}
        <Tab {...{ label: '补给', ...a11yProps(suppliesTabIndex) }} />
        <Tab {...{ label: '升级', ...a11yProps(upgradesTabIndex) }} />
      </Tabs>
      <TabPanel value={currentTab} index={0}>
        <Inventory
          {...{
            items: seeds,
            isPurchaseView: true,
            placeholder: '搜索种子…',
          }}
        />
      </TabPanel>
      {showSaplings ? (
        <TabPanel value={currentTab} index={1}>
          <Inventory
            {...{
              items: saplings,
              isPurchaseView: true,
              placeholder: '搜索树苗…',
            }}
          />
        </TabPanel>
      ) : null}
      <TabPanel value={currentTab} index={suppliesTabIndex}>
        <Inventory
          {...{
            items: fieldTools,
            isPurchaseView: true,
            placeholder: '搜索补给…',
          }}
        />
      </TabPanel>
      <TabPanel value={currentTab} index={upgradesTabIndex}>
        <ul className="card-list">
          {inventoryLimit > INFINITE_STORAGE_LIMIT && (
            <li>
              <Card>
                <CardHeader
                  {...{
                    avatar: (
                      <img
                        {...{ src: items['inventory-box'] }}
                        alt={'储物箱'}
                      />
                    ),
                    title: '储物单元',
                    subheader: (
                      <div>
                        <p>价格：{moneyString(storageUpgradeCost)}</p>
                        <p>
                          当前背包容量：
                          {integerString(inventoryLimit)}
                        </p>
                      </div>
                    ),
                  }}
                />
                <CardContent>
                  <Typography>
                    购买储物单元，背包容量增加 {STORAGE_EXPANSION_AMOUNT}
                    格。
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    {...{
                      disabled: money < storageUpgradeCost,
                      color: 'primary',
                      onClick: handleStorageExpansionPurchase,
                      variant: 'contained',
                    }}
                  >
                    购买
                  </Button>
                </CardActions>
              </Card>
            </li>
          )}

          <li>
            <TierPurchase
              {...{
                onBuyClick: handleFieldPurchase,
                maxedOutPlaceholder: '你已经买下了最大号的田地！',
                purchasedTier: purchasedField,
                renderTierLabel: ({
                  columns,
                  price,
                  rows,
                }: {
                  columns: number
                  price: number
                  rows: number
                }) => `${dollarString(price)}：${columns} × ${rows}`,
                tiers: PURCHASEABLE_FIELD_SIZES,
                title: '扩建田地',
              }}
            />
          </li>
          <li>
            <TierPurchase
              {...{
                onBuyClick: handleCowPenPurchase,
                maxedOutPlaceholder: '你已经买下了最大号的牛棚！',
                purchasedTier: purchasedCowPen,
                renderTierLabel: ({
                  cows,
                  price,
                }: {
                  cows: number
                  price: number
                }) => `${dollarString(price)}：${cows} 头牛的牛棚`,
                tiers: PURCHASEABLE_COW_PENS,
                title: '购买牛棚',
              }}
            />
          </li>
          <li>
            <TierPurchase
              {...{
                onBuyClick: handleCellarPurchase,
                maxedOutPlaceholder: '你已经买下了最大号的地窖！',
                purchasedTier: purchasedCellar,
                renderTierLabel: ({
                  space,
                  price,
                }: {
                  space: number
                  price: number
                }) => `${dollarString(price)}：可容纳 ${space} 个酒桶`,
                tiers: PURCHASEABLE_CELLARS,
                title: '购买地窖',
              }}
            />
          </li>
          {isForestUnlocked ? (
            <li>
              <TierPurchase
                {...{
                  onBuyClick: handleForestPurchase,
                  maxedOutPlaceholder: '你已经买下了最大号的森林！',
                  purchasedTier: purchasedForest,
                  renderTierLabel: ({
                    columns,
                    price,
                    rows,
                  }: {
                    columns: number
                    price: number
                    rows: number
                  }) => `${dollarString(price)}：${columns} × ${rows}`,
                  tiers: PURCHASABLE_FOREST_SIZES,
                  title: '扩建森林',
                }}
              />
            </li>
          ) : null}
          <li>
            <TierPurchase
              {...{
                description: '购买联合收割机，每天开始时自动收割成熟的作物。',
                onBuyClick: handleCombinePurchase,
                maxedOutPlaceholder: '你已经买下了最好的联合收割机！',
                purchasedTier: purchasedCombine,
                renderTierLabel: ({
                  type,
                  price,
                }: {
                  type: string
                  price: number
                }) => `${dollarString(price)}：${type} 型联合收割机`,
                tiers: PURCHASEABLE_COMBINES,
                title: '购买联合收割机',
              }}
            />
          </li>
          {toolLevels[toolType.SHOVEL] ? (
            <li>
              <TierPurchase
                {...{
                  description: '购买熔炉，可将矿石冶炼成锭和其他实用物品。',
                  onBuyClick: handleSmelterPurchase,
                  maxedOutPlaceholder: '你已经买下熔炉了！',
                  purchasedTier: purchasedSmelter,
                  renderTierLabel: ({
                    type,
                    price,
                  }: {
                    type: string
                    price: number
                  }) => `${dollarString(price)}：${type} 型熔炉`,
                  tiers: PURCHASEABLE_SMELTERS,
                  title: '购买熔炉',
                }}
              />
            </li>
          ) : null}
          <li>
            <TierPurchase
              {...{
                description: '购买堆肥机，把杂草变成肥料。',
                onBuyClick: handleComposterPurchase,
                maxedOutPlaceholder: '你已经买下堆肥机了！',
                purchasedTier: purchasedComposter,
                renderTierLabel: ({
                  type,
                  price,
                }: {
                  type: string
                  price: number
                }) => `${dollarString(price)}：${type} 型堆肥机`,
                tiers: PURCHASEABLE_COMPOSTERS,
                title: '购买堆肥机',
              }}
            />
          </li>
          {isForestUnlocked ? (
            <li>
              <TierPurchase
                {...{
                  description: '购买碎木机，把木材加工成木屑以制作覆盖物。',
                  onBuyClick: handleWoodChipperPurchase,
                  maxedOutPlaceholder: '你已经买下碎木机了！',
                  purchasedTier: purchasedWoodChipper,
                  renderTierLabel: ({
                    type,
                    price,
                  }: {
                    type: string
                    price: number
                  }) => `${dollarString(price)}：${type} 型碎木机`,
                  tiers: PURCHASEABLE_WOOD_CHIPPERS,
                  title: '购买碎木机',
                }}
              />
            </li>
          ) : null}
        </ul>
      </TabPanel>
    </Div>
  )
}

export default function Consumer(props: Partial<Parameters<typeof Shop>[0]>) {
  return (
    <FarmhandContext.Consumer>
      {({ gameState, handlers }) => (
        <Shop
          {...({
            ...gameState,
            ...handlers,
            ...props,
          } as Parameters<typeof Shop>[0])}
        />
      )}
    </FarmhandContext.Consumer>
  )
}
