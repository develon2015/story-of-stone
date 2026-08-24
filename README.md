# 石头记 · 红楼梦诗词鉴赏

> 滿紙荒唐言，一把辛酸淚！都云作者癡，誰解其中味？

一个以 **Vue 3 + TypeScript + SCSS** 打造的《红楼梦》诗词鉴赏应用，主打**沉浸式学习与赏析**体验：竖排右起仿古籍排版、繁体为宗可转简体、多套复古装帧主题随心换。

## 功能特性

- **前 80 回全部韵文**：共 150 篇——诗、词、曲、赋、诔、偈、联、谜、酒令诸体俱备。名篇如葬花吟、题帕三绝、芙蓉女儿诔、姽嫿词、红楼梦曲、太虚幻境判词、菊花诗、柳絮词、怀古绝句、芦雪庵即景联句等。
- **简繁体切换**：默认繁体。基于 [opencc-js](https://github.com/nk2028/opencc-js) 词组级转换，界面文案与诗文正文同步切换。
- **多套迥异主题**：丹青古艳（默认）/ 水墨留白 / 工笔重彩 / 古籍线装，一键换装，即时生效并持久化。
- **竖排为主、可切横排**：详情页正文竖排右起（`writing-mode: vertical-rl`），超宽时横向卷动，如展书卷。竖排下支持鼠标按住拖拽滚动（内容跟随鼠标，触屏为原生滑动；代价是竖排不可选字，横排不受影响）。
- **字号三档**：小 / 中（默认）/ 大，仅缩放诗文正文，标题不受影响。
- **检索与导航**：总目按回目分组编排；支持按篇名、作者、回目、诗句全文检索；详情页底部及正文左右提供前篇/后篇跳转，键盘 `←` / `→` 亦可切换上下篇。
- **设置持久化**：主题、简繁、排版、字号偏好经 localStorage 记忆。

## 快速开始

```bash
npm install        # 安装依赖
npm run dev        # 启动开发服务器
npm run type-check # TypeScript 类型检查（vue-tsc）
npm run build      # 类型检查 + 生产构建
npm run preview    # 预览生产构建
```

> Node 版本要求：`^22.18.0 || >=24.12.0`（见 `engines`）。
> Windows PowerShell 下若执行策略拦截 `npm.ps1`，请以 `npm.cmd` 代之。

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | Vue 3（`<script setup>` 组合式 API） |
| 语言 | TypeScript（开启 `noUncheckedIndexedAccess`） |
| 样式 | SCSS + CSS 自定义属性（主题变量） |
| 状态 | Pinia（设置持久化） |
| 路由 | Vue Router 5 |
| 构建 | Vite 8 + vue-tsc |
| 简繁转换 | opencc-js |

## 目录结构

```
src/
├── main.ts                  # 应用入口，引入全局 SCSS
├── App.vue                  # 外壳：页头 + 路由视图（带过渡）+ 页脚
├── router/index.ts          # 路由：/ 、/poems 、/poem/:id 、/about
├── styles/main.scss         # 多套主题 CSS 变量 + 全局基础样式
├── data/
│   ├── types.ts             # Poem 接口及 ScriptVariant/ThemeId/LayoutMode 类型
│   └── poems/
│       ├── ch01-05.ts       # 第 1–5 回（好了歌、判词、红楼梦曲等）
│       ├── ch08-28.ts       # 第 8–28 回（大观园题咏、灯谜、葬花吟等）
│       ├── ch34-40.ts       # 第 34–40 回（题帕三绝、白海棠、菊花诗等）
│       ├── ch45-52.ts       # 第 45–52 回（秋窗风雨夕、怀古诗、即景联句等）
│       ├── ch53-80.ts       # 第 53–80 回（五美吟、柳絮词、芙蓉女儿诔等）
│       └── index.ts         # 汇总：allPoems / getPoemById / groupByChapter / neighborsOf
├── stores/settings.ts       # Pinia store：主题/简繁/排版/字号，watch 同步 localStorage
├── composables/useT.ts      # 简繁转换 composable：模板中 st('繁體文案')
├── utils/script.ts          # toScript()：OpenCC t→cn 转换封装
├── components/
│   ├── AppHeader.vue        # 页头：导航 + 主题/简繁/排版/字号四组切换器
│   ├── PoemBody.vue         # 诗文正文渲染（竖排/横排双模式，含分节与落款）
│   └── PoemCard.vue         # 诗词卡片（总目/检索/名篇共用）
└── views/
    ├── HomeView.vue         # 卷首：竖排大题 + 引诗 + 名篇撷英
    ├── PoemListView.vue     # 总目：按回分组 + 全文检索
    ├── PoemDetailView.vue   # 详情：题笺 + 正文 + 按语 + 前后篇导航
    └── AboutView.vue        # 关于：辑录说明 + 主题换装入口
```

## 核心设计

### 1. 单一数据源 · 繁体存储

全部诗文**一律以繁体录入**数据文件，简体不落盘——渲染时经 OpenCC 实时转换：

```
数据（繁体） ──useT()/toScript()──> 界面（繁/简）
```

好处：避免简繁两份数据不同步；转换交给 OpenCC 词组级词典（如「皇后」不会误转「皇後」）。

`Poem` 接口（`src/data/types.ts`）：

```ts
interface Poem {
  id: string            // URL 标识，全局唯一
  title: string         // 篇名（繁体）
  chapter: number       // 回目数 1–80
  chapterTitle: string  // 回目全名（繁体）
  author?: string       // 书中人物（如「林黛玉」）
  form: string          // 文体：诗、词、曲、赋、诔、偈、联、谜、令……
  lines: string[]       // 诗行；空串 '' 表示节间空行
  note?: string         // 版本或语境按语
}
```

- 联句、酒令等特殊格式，于行首冠以人物，如 `'湘雲：龍鬥陣雲銷。……'`。
- 数据按回目范围切分为 5 个文件，`index.ts` 汇总导出并按 `chapter` 排序。

### 2. 简繁切换：`useT` composable

界面文案同样以繁体书写于模板中，经 `st()` 包裹即可随设置切换：

```vue
<script setup lang="ts">
const st = useT()
</script>
<template>
  <h1>{{ st('總目') }}</h1>
</template>
```

`st` 内部读取 Pinia store 的 `script` 响应式状态，切换即时生效，无需刷新。

### 3. 主题系统：CSS 变量 + `data-theme`

多套主题各定义一组 CSS 自定义属性（`src/styles/main.scss`），经 `<html data-theme="...">` 切换，风格迥异：

- `danqing` 丹青古艳——赭石铺底，青绿叠峰，金碧辉映
- `ink` 水墨留白——宣纸素白 + 浓墨朱砂，直角无饰、无纹理，极简水墨
- `gongbi` 工笔重彩——**深色主题**：深绛底 + 泥金勾线，织锦交叉暗纹（`repeating-linear-gradient`），圆角卡片
- `thread` 古籍线装——旧纸黄卷 + 青墨，纸纤维横纹，双线书框（`3px double`）

组件只引用变量（`var(--ink)`、`var(--card)` 等），不写死颜色，故主题对全部页面自动生效。差异化维度：底色明暗（gongbi 为明暗反转）、`--texture` 纹理、`--frame-border` 装帧边框、`--card-radius` 圆角、`--shadow` / `--shadow-hover`、`--hero-char-opacity` 等。

### 4. 竖排排版与拖拽滚动

`PoemBody.vue` 依设置渲染双模式：

- **竖排**：`writing-mode: vertical-rl` + `text-orientation: upright`，列自右向左；容器定高、超宽横向卷动；`line-height` 在竖排中即列距。
- **横排**：常规居中排版。
- 字号统一受 `--scale`（设置中的 fontScale）缩放。
- **拖拽滚动**（仅竖排）：采用「禁选择·全区域拖动」方案——`user-select: none` + 光标 `grab`/`grabbing`，Pointer Events 实现内容跟随鼠标（仅拦 `pointerType === 'mouse'`，触摸交原生 pan-x；内容未溢出不启动）。注意 vertical-rl 容器的 `scrollLeft` 为**负向区间 `[-max, 0]`**，其增量语义与横排一致（减少 ⇒ 内容右移），故公式为 `scrollLeft = start - dx`（实测验证）。

### 5. 字号与翻篇导航

- **字号**：`fontScale` 取 `1 / 1.5 / 2`（小 / 中 / 大，默认中），经 `--scale` CSS 变量仅作用于 `PoemBody` 正文（标题、界面控件不受影响）。
- **翻篇**：`PoemDetailView` 正文左右各一枚半嵌式悬浮箭头，`opacity` 默认 0，`.reading-wrap:hover` 时显现（`@media (hover: hover)` 限定指针设备；触屏常显半透明）；`window` 上的 `keydown` 监听 `←` / `→` 调 `router.push` 切换上下篇，输入控件聚焦时不拦截。
- 注意 `prev` / `next` 须为独立 `computed`——同路由参数变化时组件复用，解构 `computed().value` 会丢失响应性。

### 6. 设置持久化

`stores/settings.ts` 以 `watch` 监听全部设置项，变更即写 localStorage（key：`sos-settings`，含 `version` 字段）并同步 `document.documentElement.dataset.theme`；启动时回读。无 `version` 的旧数据视为遗留默认值，`fontScale` 重置为新默认「中」。

## 数据校验纪要

开发中曾以 OpenCC 反向转换（`s2t`）扫描全部数据行，人工甄别异体字误报（如「余」为第一人称、「云證」为动词、星宿之「斗」皆正确），修正了「龍鬥」（争斗义）与篇名「姽嫿」等处。后续增补数据时建议遵循：

1. **录入即繁体**，录入后可用同法扫描简体残留；
2. `id` 保持全局唯一（建议 `拼音-语义` 式，如 `zanghua-yin`）；
3. 长篇（如芙蓉女儿诔）以空串 `''` 分节，提升竖排阅读节奏。

## 已知事项

- 生产主包 gzip 约 587 KB（opencc 词典 + 全量诗文），本地体验无碍；若需上线，可对 `data/poems/*` 与 opencc 做动态 `import()` 分包。
- 楷体渲染依赖系统字体栈（Kaiti/STKaiti/BiauKai 等），各平台字形略有差异。
