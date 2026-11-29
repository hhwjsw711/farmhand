import { cowColors } from './enums.js'

export const PROGRESS_SAVED_MESSAGE = '进度已保存！'
export const RAIN_MESSAGE = '夜里下雨了！'
export const STORM_MESSAGE = '夜里起了风暴！'
export const STORM_DESTROYS_SCARECROWS_MESSAGE =
  '夜里起了风暴！稻草人无一幸存！'
export const LIGHTNING_ROD_STRUCK_MESSAGE =
  '夜里起了风暴！你的避雷针为保护田地挡下了一击。'
export const LIGHTNING_ROD_DESTROYED_MESSAGE =
  '夜里起了风暴！你的避雷针为保护田地而被击毁。'
export const LIGHTNING_ROD_REPLANTED_MESSAGE =
  '夜里起了风暴！你的避雷针遭受了致命一击，但一道彩虹之力立刻原地补种了新的避雷针！'
export const FARM_PRODUCTS_TOOLTIP_TEXT =
  '此数值仅包含已种植作物、加工品和畜产品的销售收入。'
export const COW_SOLD_TOOLTIP_TEXT =
  '此数值仅包含你并非最初买主的牛只（即转手卖出的部分）。'
export const DATA_DELETED = '本地游戏数据已删除。'
export const INVALID_DATA_PROVIDED = '提供的游戏数据无效。'
export const UPDATE_AVAILABLE = '游戏有可用更新！刷新页面即可查看新内容。'
export const SERVER_ERROR = '连接服务器时出现问题，请稍后重试。'
export const CONNECTING_TO_SERVER = '连接中…'
export const DISCONNECTING_FROM_SERVER = '正在断开连接…'
export const DISCONNECTED_FROM_SERVER = '你已切换到离线模式。'
export const REQUESTED_COW_TRADE_UNAVAILABLE =
  '你要的这头牛已经不在可交易状态。'
export const UNKNOWN_COW_TRADE_FAILURE = '牛只交易请求出了点问题，请重试！'
export const COW_ALREADY_OWNED = '你似乎已经拥有这头牛了！'
export const OUT_OF_COW_FEED_NOTIFICATION =
  '牛饲料用光了！趁牛没饿跑，赶紧补货！'
export const INVENTORY_FULL_NOTIFICATION = '背包已满！'

export const SHOVELED = '已翻掘的地块'

export const WATERING_CAN_ALT_TEXT = '用于给植物补水的水壶。'
export const WATERING_CAN_HIDDEN_TEXT = '选择水壶以给作物浇水'
export const SCYTHE_ALT_TEXT = '用于收割作物的镰刀。'
export const SCYTHE_HIDDEN_TEXT = '选择镰刀以收割成熟的作物'
export const HOE_ALT_TEXT =
  '用于铲除并处置作物的锄头。也会把可回收再种的物品收回背包。'
export const HOE_HIDDEN_TEXT = '选择锄头以清除作物，或收回可再种植的田块物品'
export const SHOVEL_ALT_TEXT = '用于挖矿的铲子。'
export const SHOVEL_HIDDEN_TEXT = '选择铲子以挖掘矿石'
export const AXE_ALT_TEXT = '用于伐木的斧头。'
export const AXE_HIDDEN_TEXT = '选择斧头前往森林伐木获取木材'
export const PICKER_POLE_ALT_TEXT = '用于采摘树果的采摘杆。'
export const PICKER_POLE_HIDDEN_TEXT = '选择采摘杆以采摘森林中成熟的树果'

// TODO: Implement all of these upgrades
export const TOOL_LEVEL_INFO = {
  SCYTHE: {
    DEFAULT: '**基础**：每块地收割 1 株作物。',
    BRONZE: '**青铜**：每块地收割 2 株作物。',
    IRON: '**铁**：每块地收割 3 株作物。',
    SILVER: '**白银**：每块地收割 4 株作物。',
    GOLD: '**黄金**：每块地收割 5 株作物。',
  },
  SHOVEL: {
    DEFAULT: '**基础**：有 30% 概率挖出资源。',
    BRONZE: '**青铜**：有 40% 概率挖出资源。',
    IRON: '**铁**：有 50% 概率挖出资源。',
    SILVER: '**白银**：有 60% 概率挖出资源。',
    GOLD: '**黄金**：有 70% 概率挖出资源。',
  },
  WATERING_CAN: {
    DEFAULT: '**基础**：使地块保持湿润 1 天。',
    BRONZE: '**青铜**：使地块保持湿润 2 天。',
    IRON: '**铁**：使地块保持湿润 3 天。',
    SILVER: '**白银**：使地块保持湿润 4 天。',
    GOLD: '**黄金**：使地块保持湿润 5 天。',
  },
  HOE: {
    DEFAULT: '**基础**：直接销毁作物。',
    BRONZE: '**青铜**：铲除作物时有 25% 概率收回种子。',
    IRON: '**铁**：铲除作物时有 50% 概率收回种子。',
    SILVER: '**白银**：铲除作物时有 75% 概率收回种子。',
    GOLD: '**黄金**：铲除作物时有 100% 概率收回种子。',
  },
  AXE: {
    DEFAULT: '**基础**：每棵树可砍得 1-2 木材。',
    BRONZE: '**青铜**：每棵树可砍得 2-4 木材。',
    IRON: '**铁**：每棵树可砍得 4-6 木材。',
    SILVER: '**白银**：每棵树可砍得 6-8 木材。',
    GOLD: '**黄金**：每棵树可砍得 8-10 木材。',
  },
  PICKER_POLE: {
    DEFAULT: '**基础**：每次采摘 1 个树果。',
    BRONZE: '**青铜**：每次采摘 2 个树果。',
    IRON: '**铁**：每次采摘 3 个树果。',
    SILVER: '**白银**：每次采摘 4 个树果。',
    GOLD: '**黄金**：每次采摘 5 个树果。',
  },
}

export const FORGE_AVAILABLE_NOTIFICATION = '**熔炉**现在可以在工坊使用了！'

export const RECYCLING_AVAILABLE_NOTIFICATION =
  '**回收**配方现在可以在工坊使用了！'

export const FOREST_AVAILABLE_NOTIFICATION = '**森林**已开放！'

export const WOOD_CHIPPER_AVAILABLE_NOTIFICATION =
  '**碎木机**配方现在可以在工坊使用了！'

export const COW_COLOR_NAMES = {
  [cowColors.BLUE]: '蓝色',
  [cowColors.BROWN]: '棕色',
  [cowColors.GREEN]: '绿色',
  [cowColors.ORANGE]: '橙色',
  [cowColors.PURPLE]: '紫色',
  [cowColors.RAINBOW]: '彩虹',
  [cowColors.WHITE]: '白色',
  [cowColors.YELLOW]: '黄色',
}

export const SHOVEL_UNLOCKED = '你解锁了新的田地工具——**铲子**！'
