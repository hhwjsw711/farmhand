import Accordion from '@mui/material/Accordion/index.js'
import AccordionDetails from '@mui/material/AccordionDetails/index.js'
import AccordionSummary from '@mui/material/AccordionSummary/index.js'
import Button from '@mui/material/Button/index.js'
import Card from '@mui/material/Card/index.js'
import CardContent from '@mui/material/CardContent/index.js'
import Divider from '@mui/material/Divider/index.js'
import globalWindow from 'global/window.js'

import { Markdown } from '../Markdown/index.js'

import { ExpandMoreIcon } from '../PixelIcon/index.js'

import { items } from '../../img/index.js'

import { STANDARD_LOAN_AMOUNT } from '../../constants.js'
import { achievementsMap } from '../../data/achievements.js'
import { stageFocusType } from '../../enums.js'
import { isDecember } from '../../utils/isDecember.js'
import { memoize } from '../../utils/memoize.js'
import Achievement from '../Achievement/index.js'
import { Div } from '../Elements/index.js'
import FarmhandContext from '../Farmhand/Farmhand.context.js'

import { SnowBackground } from './SnowBackground.js'

const onboardingAchievements = [
  achievementsMap['plant-crop'],
  achievementsMap['water-crop'],
  achievementsMap['harvest-crop'],
  achievementsMap['purchase-cow-pen'],
]

const getRemainingOnboardingAchievements = memoize(
  (completedAchievements: Partial<Record<string, boolean>>) =>
    onboardingAchievements.filter(
      achievement => achievement && !completedAchievements[achievement.id]
    )
)

const environmentAllowsInstall = ['production', 'development'].includes(
  import.meta.env?.MODE
)

const VALID_ORIGINS = [
  'https://jeremyckahn.github.io',
  'https://www.farmhand.life',
  'http://localhost:3000',
]

// https://stackoverflow.com/questions/41742390/javascript-to-check-if-pwa-or-mobile-web/41749865#41749865
const isInstallable =
  environmentAllowsInstall &&
  !globalWindow.matchMedia('(display-mode: standalone)').matches &&
  VALID_ORIGINS.includes(globalWindow.location.origin)

const Home = ({
  completedAchievements,
  handleViewChangeButtonClick,

  remainingOnboardingAchievements = getRemainingOnboardingAchievements(
    completedAchievements
  ),
}: {
  completedAchievements: Partial<Record<string, boolean>>
  handleViewChangeButtonClick: (view: string) => void
  remainingOnboardingAchievements?: farmhand.achievement[]
}) => (
  <Div
    className="Home"
    sx={{
      margin: '0 auto',
      maxWidth: 650,
      '& h1': { fontSize: '3em', marginBottom: '1em', textAlign: 'center' },
      '& h1.holiday-greeting': { lineHeight: '1.25em', color: '#fffafa' },
      '& p': { fontSize: '1.2em', lineHeight: '1.3em', marginBottom: '1em' },
      '& a': { fontWeight: 'bold' },
      '& .MuiButton-containedPrimary': { display: 'block', margin: '0 auto' },
    }}
  >
    {isDecember() ? (
      <>
        <SnowBackground />
        <h1 className="holiday-greeting">
          节日快乐！{' '}
          <span role="img" aria-label="雪人">
            ⛄️
          </span>
        </h1>
      </>
    ) : (
      <h1>欢迎！</h1>
    )}
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <h2>点击阅读开发者的留言</h2>
      </AccordionSummary>
      <AccordionDetails>
        <Markdown
          {...{
            children: `
你好，你正在玩的是 **Farmhand**！这是一个由 [Jeremy Kahn](https://github.com/jeremyckahn) 创建的开源游戏项目。项目逐步演化，如今由[一群社区贡献者](https://github.com/jeremyckahn/farmhand/blob/develop/CONTRIBUTORS.md)共同开发。

[![Source code](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com/jeremyckahn/farmhand) [![Discord](https://img.shields.io/discord/714539345050075176?label=farmhand+discord)](https://discord.gg/6cHEZ9H) [![r/FarmhandGame](https://img.shields.io/reddit/subreddit-subscribers/FarmhandGame?style=social)](https://www.reddit.com/r/FarmhandGame/) [![@FarmhandGame](https://img.shields.io/badge/@farmhandgame-E4405F?style=flat-square&logo=Instagram&logoColor=white)](https://www.instagram.com/farmhandgame/)

Farmhand 是一款把农场装进口袋的资源管理游戏，桌面与移动端都适用，每次玩 30 秒或 30 分钟都各有乐趣。你能把农场生意做得红红火火吗？试试就知道！

本项目自 2018 年持续开发至今。**Farmhand 将永远完全免费游玩**。游戏在持续开发中，新功能一就绪就会发布。欢迎所有人参与开发——想加入的话，[加入 Discord 频道](https://discord.gg/6cHEZ9H)打个招呼吧！

Farmhand 的开发完全透明：尽可能多的开发与运营信息都公开可查，包括 [API 部署日志](https://farmhand.vercel.app/_logs)、[构建任务日志](https://github.com/jeremyckahn/farmhand/actions) 和 [已部署的静态资源](https://github.com/jeremyckahn/farmhand/tree/gh-pages)。你的隐私很重要——除基础的 Google Analytics 统计外，不收集或传输任何个人信息。欢迎审计代码、日志与网络请求自行验证。Farmhand 代码采用 [GNU GPL v2](https://www.gnu.org/licenses/old-licenses/gpl-2.0.en.html) 授权，游戏美术素材采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode) 授权。

种田愉快！🐮
    `,
          }}
        />
      </AccordionDetails>
    </Accordion>
    <Divider />
    <Card>
      <CardContent>
        <Markdown
          {...{
            children: `
### 玩法简介

Farmhand 的目标是赚钱：买入、种植、收割，再卖出作物。但要盯着价格，它们每天都在涨涨跌跌！最好的农夫低价买种、高价卖粮。

只要掌握了收割的艺术，你的利润没有上限！每位农夫开局都会从银行获得 $${STANDARD_LOAN_AMOUNT} 的贷款。钱花光了随时可以再借，但要小心：还清贷款前，银行会从你的销售收入中抽成。你可以在菜单里查看银行账户。
    `,
          }}
        />
        {remainingOnboardingAchievements.length ? (
          <>
            <Markdown
              {...{
                children: `
### 新手上路

看来你是新来的，感谢光临！这里有几个小目标，帮你熟悉游戏。
    `,
              }}
            />
            <ul className="card-list">
              {remainingOnboardingAchievements.map(achievement => (
                <li key={achievement.id}>
                  <Achievement {...{ achievement }} />
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <Button
          {...{
            color: 'primary',
            onClick: () => handleViewChangeButtonClick(stageFocusType.SHOP),
            variant: 'contained',
          }}
        >
          前往商店
        </Button>
      </CardContent>
    </Card>
    <Divider />
    <Card>
      <CardContent>
        <Markdown
          {...{
            children: `
### ![Animated Scarecrow](${items['scarecrow-animated']}) 还想种更多田？ ![Animated Scarecrow](${items['scarecrow-animated']})

Farmhand 团队还有另一款游戏等你来玩：**Farmhand Go!**。你可以[在线免费试玩](https://rainbowcow-studio.itch.io/farmhand-go)，也可以[在 Steam 上购买](https://store.steampowered.com/app/2080880/Farmhand_Go/)支持开发者。

**Farmhand Go!** 是当前这款游戏的姊妹篇：更主动的玩法节奏，天数实时流转，还需要你点击驱赶乌鸦。如果你喜欢在 Farmhand 里种田、收割、卖粮，你也会爱上 **Farmhand Go!**

你正在玩的 Farmhand 仍在积极开发中，不用担心被团队抛弃——我们只是喜欢探索新点子、做好玩的游戏！
    `,
          }}
        />
      </CardContent>
    </Card>
    <Divider />
    <Card>
      <CardContent>
        <Markdown
          {...{
            children: `
### 官方周边

你可以通过购买[官方周边](https://www.zazzle.com/store/farmhandgame/products)来支持 Farmhand 的持续开发！这也能让更多人认识这个游戏，让每天都更亮一点。
    `,
          }}
        />
      </CardContent>
    </Card>
    <Divider />
    <Card>
      <CardContent>
        <Markdown
          {...{
            children: `
### 在线多人模式

你可以和其他人一起在线玩 Farmhand！在线游玩完全免费且匿名。

要联机，打开菜单里的「联机游戏」开关。默认连接到 **global** 房间，也可以选择任意其他房间；房间若不存在会自动创建，然后就可以约朋友来这个房间碰头。

在线模式与离线玩法基本一致，不同之处是波动的市场价格由同房间所有人共享。此外，你的选择会在结束农场日时影响市场：

* 买种子或收割作物会抬高对应物品的价格

* 卖出物品（种子或收成）会压低对应物品的价格

结束农场日时你会看到自己如何影响市场的通知。因为房间价格共享，**你的买卖与收割决策也会影响他人**。把握时机顺势而为，就能在和其他在线农夫的较量中抢占先机！

联机还有一个额外福利：连接房间时，**每隔一会儿就会获得免费资金**，房间人数越多拿得越多。叫上朋友进房间，给大家一起加成！
    `,
          }}
        />
      </CardContent>
    </Card>
    <Divider />
    {isInstallable && (
      <>
        <Card>
          <CardContent>
            <Markdown
              {...{
                children: `
### 安装到设备

Farmhand 可以直接从网页安装到你的设备上！安装后有无网络都能玩。

在移动设备上，只需[添加到主屏幕](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing#add_to_home_screen)即可。在桌面 Chrome 或 Microsoft Edge 上，也可以[把它安装为应用](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing#installing_pwas)。
    `,
              }}
            />
          </CardContent>
        </Card>
        <Divider />
      </>
    )}
    <Card>
      <CardContent>
        <Markdown
          {...{
            children: `
### 其他小贴士

* 按屏幕右上角的床铺按钮结束农场日并推进游戏，同时也会保存进度。

* 作物每天浇水才会生长。

* 用镰刀或锄头清除田里的杂草。

* 在工坊把收成加工成品是赚钱的好办法！

* 买了牛棚就能买卖、挤奶和繁育牛。你能繁育出传说中的彩虹牛吗？

* 立个稻草人保护你的田地！

* 留意背包容量，空间不够可以在商店买储物单元。

* 升级会解锁新作物和新物品。卖出作物、牛奶和加工品就能涨经验！

* 银行贷款每天计息，尽快还清。

* 按 “Shift + ?” 查看全部键盘快捷键。

    `,
          }}
        />
      </CardContent>
    </Card>
  </Div>
)

export default function Consumer(props: Partial<Parameters<typeof Home>[0]>) {
  return (
    <FarmhandContext.Consumer>
      {({ gameState, handlers }) => (
        <Home
          {...({
            ...gameState,
            ...handlers,
            ...props,
          } as Parameters<typeof Home>[0])}
        />
      )}
    </FarmhandContext.Consumer>
  )
}
