# 周易易经互动占卜网页 - 设计规格

## 概述

一个基于 Next.js 纯 SSG 模式的周易易经互动占卜网页，提供三种起卦方式（模拟摇铜钱、梅花易数、一键起卦），并展示包含古文原文 + 白话翻译 + 现代解读的详细卦象解读。

**技术栈**：Next.js (SSG, `output: 'export'`) + TypeScript + Tailwind CSS  
**视觉风格**：现代科技风（暗黑背景 + 霓虹渐变 + 东方哲学元素）  
**输出形式**：最终打包为单个自包含 HTML 文件（可离线打开）

---

## 页面结构与路由

### 三个页面

| 路由 | 页面 | 职责 |
|------|------|------|
| `/` | 首页 | 品牌展示、太极/卦象动效背景、简要介绍、CTA 按钮引导进入起卦 |
| `/divine` | 起卦页 | 选择起卦方式（铜钱摇卦 / 梅花易数 / 一键起卦），执行起卦过程 |
| `/result` | 结果页 | 展示卦象图、卦名、卦辞爻辞原文 + 白话翻译 + 现代解读、变卦分析 |

### 导航流程

```
首页 → [点击"开始占卜"] → 起卦页 → [选择方式并起卦] → 结果页
                                                         ↓
                                               [重新起卦] → 起卦页
                                               [返回首页] → 首页
```

### 数据传递

起卦页生成的卦象数据（六爻值数组）通过 URL query params 传递到结果页。格式：`/result?lines=9,7,8,7,9,8`。纯前端，无后端 API。

---

## 起卦系统

### 卦象数据结构

```typescript
interface Hexagram {
  lines: (6 | 7 | 8 | 9)[]  // 6=老阴(动) 7=少阳 8=少阴 9=老阳(动)，共6爻，[0]=初爻
  originalGua: number        // 本卦编号 0-63（先天八卦序）
  changedGua?: number        // 变卦编号（有动爻时才存在）
}
```

### 爻值说明

| 值 | 含义 | 阴阳 | 是否动爻 |
|----|------|------|----------|
| 6  | 老阴 | 阴   | 是（变阳）|
| 7  | 少阳 | 阳   | 否       |
| 8  | 少阴 | 阴   | 否       |
| 9  | 老阳 | 阳   | 是（变阴）|

### 三种起卦方式

#### 1. 模拟摇铜钱

- 界面显示 3 枚铜钱，用户点击「摇卦」按钮触发
- 每次摇出一爻：三枚铜钱各随机正（3）反（2），三枚之和决定爻值（6/7/8/9）
- 共摇 6 次，从初爻（底部）到上爻（顶部），逐步构建卦象
- 动画：铜钱 CSS 3D 旋转翻转 + 落地弹跳效果
- 每摇一次，卦象区域实时更新已出的爻

#### 2. 梅花易数

- 用户输入两个正整数（或点击「取当前时间」自动填入时辰数）
- 计算规则：
  - 上卦 = 第一个数 % 8（映射到八卦）
  - 下卦 = 第二个数 % 8（映射到八卦）
  - 动爻 = (两数之和) % 6 + 1（第几爻为动爻）
- 展示推算过程动画，数字流转后定格显示结果

#### 3. 一键起卦

- 用户点击按钮，使用 `crypto.getRandomValues()` 生成 6 爻随机值
- 每爻随机概率：老阴(6)=1/16，少阳(7)=5/16，少阴(8)=7/16，老阳(9)=3/16（模拟三枚铜钱的真实概率分布）
- 粒子/能量汇聚动画，快速出卦

---

## 结果页解读结构

### 页面布局（从上到下）

1. **卦象图区域**
   - 本卦卦象（SVG 绘制六爻，阳爻实线、阴爻断线）
   - 动爻标记（发光高亮）
   - 如有变卦：箭头动画 → 变卦卦象
   - 卦名大字显示（如「乾为天」）

2. **卦辞区域**
   - 卦辞原文（古文）
   - 白话翻译

3. **六爻详解（可折叠手风琴）**
   - 每爻一行，点击展开：
     - 爻辞原文 + 白话翻译
     - 如果是动爻：变爻解读
   - 动爻默认展开

4. **彖传 · 象传**
   - 原文 + 白话翻译
   - 默认折叠，点击展开

5. **现代解读与建议**
   - 综合解读文字
   - 分维度建议（事业、感情、决策等）

6. **操作按钮**
   - [重新起卦] → `/divine`
   - [返回首页] → `/`

---

## 视觉设计

### 色彩体系

| 角色 | 色值 | 用途 |
|------|------|------|
| 背景 | `#0a0a0a` → `#111111` | 页面主背景 |
| 主色 | `#6366f1` → `#8b5cf6`（靛蓝→紫） | 按钮、高亮、卦爻发光 |
| 辅助色 | `#06b6d4`（青色） | 动爻标记、次要交互 |
| 文字主色 | `#e2e8f0` | 正文 |
| 文字次色 | `#94a3b8` | 说明文字 |
| 古文色 | `#c9a96e`（金色） | 卦辞、爻辞原文 |

### 字体

- 标题/卦名/古文：`Noto Serif SC`（思源宋体），衬线体
- 正文/UI：系统默认无衬线字体栈
- 通过 Google Fonts CDN 或本地字体文件加载

### 卦象渲染

- 使用 SVG 或纯 CSS 绘制
- 阳爻：一条实线，带微弱发光（`box-shadow` / `filter: drop-shadow`）
- 阴爻：中间断开的两段线
- 动爻：脉动发光动画（`@keyframes pulse`）
- 六爻从下到上排列（初爻在底）

### 动效清单

| 场景 | 动效 |
|------|------|
| 首页背景 | 粒子/星点缓慢浮动 + 太极图缓旋 |
| 铜钱摇卦 | CSS 3D transform 翻转 + 落地弹跳 |
| 梅花易数 | 数字滚动 + 定格 |
| 一键起卦 | 能量汇聚粒子 → 卦象凝聚 |
| 卦象生成 | 爻线从下到上逐条出现，带发光扩散 |
| 本卦→变卦 | 动爻闪烁 → 变化 → 新卦定格 |
| 页面切换 | 淡入淡出过渡 |

### 响应式设计

- 移动端优先（`min-width` 断点）
- 起卦操作适配触摸手势
- 铜钱在小屏幕缩放适配
- 结果页单列布局，卦象图居中

---

## 数据层

### 64 卦数据

以 TypeScript 文件（`data/hexagrams.ts`）存储，结构：

```typescript
interface HexagramData {
  number: number           // 卦序 1-64
  name: string             // 卦名（如「乾」）
  fullName: string         // 全名（如「乾为天」）
  symbol: string           // Unicode 卦象符号
  upperTrigram: string     // 上卦名
  lowerTrigram: string     // 下卦名
  judgment: string         // 卦辞原文
  judgmentTranslation: string  // 卦辞白话
  image: string            // 象传原文
  imageTranslation: string // 象传白话
  tuan: string             // 彖传原文
  tuanTranslation: string  // 彖传白话
  lines: {
    text: string           // 爻辞原文
    translation: string    // 爻辞白话
  }[]                      // 6 爻
  modernInterpretation: {
    overview: string       // 综合解读
    career: string         // 事业
    relationship: string   // 感情
    decision: string       // 决策建议
  }
}
```

### 八卦映射

```typescript
const TRIGRAMS = ['乾','兑','离','震','巽','坎','艮','坤']  // 先天八卦序
```

六爻值 → 本卦/变卦的推算逻辑在 `lib/divination.ts` 中实现。

---

## 构建与输出

### 开发

```bash
npx create-next-app@latest . --typescript --tailwind --app --src-dir
next dev
```

### 静态导出

`next.config.ts` 配置：

```typescript
const nextConfig = {
  output: 'export',
  images: { unoptimized: true }
}
```

`next build` 后生成 `out/` 目录，包含所有页面的静态 HTML + CSS + JS。

### 单文件合并

构建后通过自定义 Node 脚本 `scripts/build-single-html.js` 将 `out/` 产物合并为单个 HTML：

1. 以 `out/index.html` 为入口
2. 将所有引用的 CSS 文件内联为 `<style>` 标签
3. 将所有引用的 JS chunk 内联为 `<script>` 标签
4. 将其他页面（divine、result）的 HTML 内容嵌入为隐藏的 `<template>` 元素
5. 注入轻量的 hash 路由脚本，通过 `hashchange` 在 `#/`、`#/divine`、`#/result` 间切换视图
6. 输出 `yijing.html`

```bash
next build
node scripts/build-single-html.js
# 产出: yijing.html（可通过 file:// 离线打开）
```

---

## 项目目录结构

```
src/
├── app/
│   ├── layout.tsx          # 全局布局（字体加载、背景）
│   ├── page.tsx            # 首页
│   ├── divine/
│   │   └── page.tsx        # 起卦页
│   └── result/
│       └── page.tsx        # 结果页
├── components/
│   ├── HexagramDisplay.tsx # 卦象 SVG 渲染组件
│   ├── CoinDivination.tsx  # 铜钱摇卦组件
│   ├── MeihuaDivination.tsx# 梅花易数组件
│   ├── QuickDivination.tsx # 一键起卦组件
│   ├── ResultDetail.tsx    # 结果详情组件
│   └── ParticleBackground.tsx # 粒子背景
├── data/
│   └── hexagrams.ts        # 64 卦完整数据
├── lib/
│   └── divination.ts       # 起卦算法 + 卦象推算逻辑
└── styles/
    └── globals.css          # Tailwind 配置 + 自定义动画
```
