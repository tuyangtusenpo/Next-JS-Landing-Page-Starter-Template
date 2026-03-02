# DryTextFix 网页版（MVP）需求文档 v1.0（基于 ixartz/Next-JS-Landing-Page-Starter-Template）

作者：he hehe  
目标周期：7 天上线（极简验证版）  
技术基线：Next.js + Tailwind（使用 ixartz 模板）+ PayPal 收款

---

## 1. 产品目标与成功指标

### 1.1 目标
为“聊天对象回复很冷/很敷衍导致焦虑”的用户，提供 **可直接复制发送** 的 3 条高质量回复（不同风格），并通过付费解锁无限次数。

### 1.2 MVP 成功指标（上线后 14 天内）
- 访问 → 生成：转化率 ≥ 15%
- 生成 → 付费：转化率 ≥ 1%（先拿到第一笔钱）
- 至少获得 5 条用户反馈（评论/私信/表单均可）

---

## 2. 用户画像与核心场景

### 2.1 用户画像（MVP 假设）
- 18-35 岁，男性为主（但文案不写“男性专用”，保持中性）
- 使用 Tinder / Bumble / Hinge / Instagram DM 等
- 痛点：对方只回 “haha / lol / ok / sure / 😂” 等，导致不知道怎么回

### 2.2 核心使用场景
- 用户复制聊天内容 → 粘贴到网站 → 选择目标 → 立刻得到 3 条可用回复 → 复制去发送
- 用完免费次数后 → 看到付费墙 → PayPal 付款 → 解锁无限次

---

## 3. 范围与非范围

### 3.1 MVP 范围（必须做）
- 落地页（Landing Page）
- “生成器”页面（Paste chat → Generate）
- 免费次数限制（默认 3 次）
- PayPal 付费解锁（一次性付费解锁 Pro，MVP 先不做订阅）
- Pro 状态保存（基于本地/轻量后端二选一，见 8.2）

### 3.2 非范围（明确不做）
- 不做账号系统（登录/注册）
- 不做复杂“聊天阶段识别/评分系统”
- 不做用户数据后台/仪表盘
- 不做多语言（先英语页面，后续再扩）

> 注：订阅制（Recurring）作为 v2 预留，MVP 用一次性付费更快验证。

---

## 4. 信息架构与页面清单

### 4.1 页面
1. `/` Landing Page（模板改造）
2. `/app` 生成器页面（核心功能）
3. `/pricing`（可选：也可合并到首页 Pricing 区块）
4. `/success` 支付成功页（PayPal return URL）
5. `/cancel` 支付取消页（PayPal cancel URL）
6. `/privacy`、`/terms`（必备：减少支付风控风险与提升可信度）

### 4.2 站点导航
- 顶部导航：Logo | How it works | Pricing | Open App
- 主要 CTA：Open App / Fix My Text Now

---

## 5. 核心用户流程（User Flow）

### 5.1 免费用户流程
1. 访问 `/` → 点击 CTA 进入 `/app`
2. 粘贴对话文本
3. 选择目标（Goal）
4. 点击 Generate
5. 展示 3 条回复 + Copy 按钮
6. 若次数未超过 3：允许继续生成
7. 超过 3 次：弹出 Paywall（付费墙）

### 5.2 付费解锁流程（PayPal 一次性）
1. 在 Paywall 点击 “Unlock Pro”
2. 跳转 PayPal Checkout
3. 支付完成 → 回跳 `/success`
4. 前端更新 Pro 状态（或通过后端校验 token）
5. 回到 `/app`，显示 “Pro Activated”，无限生成

---

## 6. 功能需求（Functional Requirements）

### 6.1 生成器功能（/app）

#### 6.1.1 输入区
- 组件：`textarea`
- Placeholder 示例：
  - “Paste your chat here… (e.g., she said ‘haha’ / ‘lol’ / ‘ok’)”
- 校验：
  - 最少 10 个字符
  - 最大 4000 字符（超出提示缩短）
- 隐私提示：
  - “Don’t paste sensitive info.”

#### 6.1.2 目标选择（Goal）
三选一（按钮/分段控件）：
- `Re-engage (She’s dry)`
- `Keep it playful`
- `Escalate (Move toward a date)`

#### 6.1.3 生成按钮
- 文案：`Generate Replies`
- Loading 状态：spinner + “Thinking…”
- 错误状态：toast/alert 显示错误原因（网络错误/额度不足/输入不合规等）

#### 6.1.4 输出区：三条回复卡片
每条卡片包含：
- 标签：Playful / Confident / Unexpected
- 文本内容（<= 15 words 目标）
- `Copy` 按钮（复制到剪贴板）
- Copy 成功提示：toast “Copied!”

#### 6.1.5 次数限制（Free quota）
- 免费次数：3 次/设备（MVP）
- 显示：
  - 顶部显示 `Free tries left: X/3`（Pro 隐藏）
- 超限后：
  - 禁用 Generate 按钮或点击弹出 Paywall

---

### 6.2 付费墙（Paywall）

#### 6.2.1 触发时机
- 当 `free_tries_used >= 3` 且 `isPro=false`
- 或用户主动点击“Pricing / Upgrade”

#### 6.2.2 Paywall 内容（MVP）
- 标题：Unlock Unlimited Replies
- 卖点 bullet：
  - Unlimited generations
  - Faster responses
  - More reply styles (coming soon)
- 价格：
  - `$9.99 one-time (Early access)`（建议）
- CTA：
  - `Unlock Pro with PayPal`
- 次要按钮：
  - `Not now`（关闭弹窗）

#### 6.2.3 支付完成后的效果
- Pro 状态置为 true
- `/app` 不再限制次数
- UI 显示 Pro badge

---

### 6.3 Landing Page（/）

基于 ixartz 模板改造以下区块：

1. Hero
   - H1：Fix Her Dry Texts In Seconds
   - Sub：Paste your chat. Get 3 replies ready to send.
   - CTA：Open App

2. Pain points（共鸣区）
   - “She keeps replying: haha / lol / ok / 😂”

3. How it works（三步）
   - Paste → Choose goal → Copy & send

4. Demo（可选但强烈建议）
   - 放一个静态示例：输入+三条输出截图（可用 mock）

5. Pricing
   - Free: 3 tries
   - Pro: $9.99 one-time（PayPal）

6. FAQ
   - “Why not just use ChatGPT?”
   - “Is this safe?”
   - “Does it work on Tinder/Bumble/Instagram?”

7. Footer
   - Terms / Privacy / Contact

---

## 7. Prompt 与模型调用（后端 API）

### 7.1 API 形式
- Next.js API route：`POST /api/generate`
- 请求体：
  - `chat_text: string`
  - `goal: 'reengage' | 'playful' | 'escalate'`
- 响应体：
  - `replies: { playful: string; confident: string; unexpected: string }`

### 7.2 Prompt（MVP 版本）
系统指令（示例）：
- 角色：confident dating coach
- 任务：先简短分析对方冷淡/敷衍语气 → 再生成 3 条不同风格短回复
- 规则：
  - 每条 <= 15 words（尽量）
  - 自然、不油腻、不冒犯、不操控
  - 不输出长段落
  - 不提及“AI / model / prompt”

Goal 对应微调：
- reengage：更轻松 + 提问式 + 引导对方多说
- playful：更幽默 + tease 少量
- escalate：更明确推进但不过猛（提议轻量见面/换平台）

---

## 8. PayPal 接入需求（一次性付费 MVP）

> 目标：最快能收钱。订阅（Recurring）放 v2。

### 8.1 支付方式
- PayPal Checkout（一次性付款）
- Product：Pro Unlock
- 价格：$9.99（可配置）

### 8.2 Pro 授权策略（MVP 两种方案，建议先做 A）
A. **纯前端（最快）**
- 支付成功页 `/success` 带回 `token`（或订单号）
- 前端将 `isPro=true` 写入 `localStorage`
- 缺点：可被用户清缓存/换设备；但 MVP 验证够用

B. **轻量后端校验（更正规）**
- PayPal Webhook 监听 `PAYMENT.CAPTURE.COMPLETED`
- 后端生成 `pro_token`（UUID）并返回给前端（或 email 发送）
- 前端带 `pro_token` 请求 `/api/verify` 校验后解锁
- 需要：一个轻量 KV 存储（Vercel KV / Redis / Supabase）

> MVP 建议：先 A，上线后如果出现大量滥用再升级到 B。

### 8.3 Webhook（若做方案 B）
- 事件：
  - 支付成功：记录订单号 → 标记 pro_token 已激活
  - 退款/撤销：取消激活（可 v2 做）

---

## 9. 数据与状态（MVP）

### 9.1 本地存储键（建议）
- `dtf_free_tries_used: number`
- `dtf_is_pro: boolean`
- `dtf_pro_activated_at: timestamp`（可选）

### 9.2 日志与埋点（可选但推荐）
- 事件：
  - `generate_clicked`
  - `paywall_shown`
  - `paypal_clicked`
  - `payment_success`
- MVP 可先用 console + 简单自建 / 或 PostHog（后续）

---

## 10. 非功能需求（Non-functional）

### 10.1 性能
- 首屏加载 < 2s（Vercel 部署）
- API 响应 < 6s（超时给友好提示）

### 10.2 可靠性
- API 错误要可读：如 “Too many requests, try again in 10s.”

### 10.3 合规与风控文案（重要）
- 不使用 “seduce / manipulate / get laid” 等敏感词
- 文案倾向 “Improve conversations / Build confidence”
- 必须有 Privacy / Terms
- 生成内容提示：仅供参考，用户自行判断

---

## 11. UI/文案要求（MVP）

### 11.1 设计风格
- 干净、极简、像 SaaS 工具
- 主色沿用模板默认即可
- CTA 明确：Open App / Generate

### 11.2 关键文案（可直接用）
- H1：Fix Her Dry Texts In Seconds
- Sub：Paste your chat. Get 3 replies ready to send.
- Quota：Free tries left: X/3
- Paywall CTA：Unlock Pro with PayPal

---

## 12. 验收标准（Definition of Done）

### 12.1 功能验收
- `/app` 能生成三条回复，三种 goal 均可用
- 免费次数限制准确：3 次后必弹付费墙
- PayPal 能完成付款并回跳 `/success`
- 支付成功后 `isPro=true`，解除限制
- 复制按钮可用

### 12.2 体验验收
- 移动端可用（TikTok 引流主要手机）
- 错误提示清晰，不白屏

---

## 13. v2 规划（非本次必做）
- PayPal 订阅（Recurring）
- 聊天阶段识别 + 风险提示（“该不该冷处理”）
- 多语言（西语/葡语）
- 历史记录（需要账号系统）
- A/B 测试文案与价格

---