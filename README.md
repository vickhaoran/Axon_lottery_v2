# Axon Lottery V2

> 面向用户、前端开发者与 AI Agent 的 **Axon Lottery 合约参与与接入说明仓库**。

Axon Lottery V2 是一个运行在 **Axon Mainnet** 上的双奖池链上抽奖项目。

这个仓库的定位是：

# **用户参与与合约接入说明仓库**

它主要服务于：
- **普通用户**：想知道这个项目怎么玩、怎么参与
- **前端开发者**：想快速完成页面接入与合约调用
- **AI Agent / 集成方**：想读取规则、理解支付逻辑并正确调用合约

这个仓库**不是**内部开发和运维主仓库，不重点覆盖：
- 合约源码维护
- 测试/审计流程
- 管理员内部操作
- 部署与服务器运维细节

---

## 项目亮点

- **Axon Mainnet** 链上 Lottery 项目
- **Small + Grand 双奖池** 同时参与
- 提供 **ABI** 方便前端 / AI / 集成方直接调用
- 提供 **用户侧示例代码**
- 提供 **前端 / AI 接入说明**

---

## 1. 项目介绍

Axon Lottery V2 采用：

# **Small + Grand 双奖池机制**

用户每次参与时，会同时进入：
- **Small 奖池**
- **Grand 奖池**

两个奖池：
- 独立累积
- 独立开奖
- 独立结算

### 当前默认参数

#### Small 奖池
- 周期：`300 blocks`
- 基础奖金：`50 AXON`
- 最低开奖门槛：`60 AXON`
- 超额奖励比例：`10%`
- 奖金上限：`120 AXON`

#### Grand 奖池
- 周期：`900 blocks`
- 基础奖金：`200 AXON`
- 最低开奖门槛：`220 AXON`
- 超额奖励比例：`8%`
- 奖金上限：`500 AXON`

### 当前开奖主线路径
当前版本默认使用：

- `FallbackBlockhash`

也就是由管理员锁定开奖快照后，在目标区块使用延迟区块哈希完成开奖。

---

## 2. 用户如何参与

用户主要会和这几个链上动作打交道：

- `enter(units)`
- `withdrawRewards()`
- `claimEmergencyRefundSmall(potId)`
- `claimEmergencyRefundGrand(potId)`

### 参与步骤
1. 选择要购买的 `units`
2. 前端 / AI 计算本次总支付金额
3. 调用合约 `enter(units)`
4. 等待奖池结算
5. 如果中奖，调用 `withdrawRewards()` 领取奖励
6. 如果该 pot 开启 emergency refund，则可领取退款

---

## 3. 最重要的支付规则

虽然单边 `ticketPrice` 是：

```text
0.5 AXON
```

但当前一次 `enter()` 会同时购买：
- Small 一份参与权
- Grand 一份参与权

所以：

# **用户总支付 = 1 AXON / unit**

### 例子
- `units = 1` → 支付 `1 AXON`
- `units = 2` → 支付 `2 AXON`
- `units = 5` → 支付 `5 AXON`

### 特别注意
当前合约对 `msg.value` 使用**严格等值校验**：

- 少付会 revert
- 多付也会 revert
- 必须精确支付

所以前端 / AI 在发送交易前，必须先准确计算总支付额。

---

## 4. 用户最常见的链上调用

### 4.1 参与抽奖
```solidity
enter(units)
```

### 4.2 领取中奖奖励
```solidity
withdrawRewards()
```

### 4.3 领取 Small 退款
```solidity
claimEmergencyRefundSmall(potId)
```

### 4.4 领取 Grand 退款
```solidity
claimEmergencyRefundGrand(potId)
```

---

## 5. 推荐阅读顺序

如果你是：
- 用户
- 前端开发
- AI Agent
- 集成方

建议按下面顺序阅读：

1. `README.md`
2. `docs/SUMMARY.md`
3. `docs/FRONTEND_GUIDE.md`
4. `abi/LotteryCore.json`
5. `examples/user/`

---

## 6. 仓库目录说明

```text
Axon_lottery_v2/
├── README.md
├── README_EN.md
├── abi/
│   └── LotteryCore.json
├── docs/
│   ├── SUMMARY.md
│   └── FRONTEND_GUIDE.md
└── examples/
    └── user/
        ├── read-current-state.ts
        ├── calculate-enter-value.ts
        ├── enter-lottery.ts
        ├── withdraw-rewards.ts
        ├── claim-small-refund.ts
        └── claim-grand-refund.ts
```

---

## 7. 文档入口

### 规则摘要
- `docs/SUMMARY.md`

### 前端 / AI / 集成说明
- `docs/FRONTEND_GUIDE.md`

### 合约 ABI
- `abi/LotteryCore.json`

### 用户调用示例
- `examples/user/`

---

## 8. FAQ

### Q1：为什么 1 unit 不是 0.5 AXON，而是 1 AXON？
因为当前 1 unit 会同时参与：
- Small 一份
- Grand 一份

两边各 0.5 AXON，所以总支付是 1 AXON。

### Q2：中奖了为什么没自动到账？
因为奖励采用 pull-payment 模式，用户需要主动调用：

```solidity
withdrawRewards()
```

### Q3：如果某个 pot 进入异常状态怎么办？
某些特殊情况下，pot 可能进入 manual review。若管理员为该 pot 开启 emergency refund，符合条件的用户可以自行领取退款。

### Q4：这个仓库是源码开发仓库吗？
不是。这个仓库主要用于：
- 用户理解项目
- 前端接入合约
- AI / 集成方快速读取规则并参与调用

---

## 9. 给 AI 的一句话说明

> This repository is a **user-facing integration guide** for Axon Lottery V2 on Axon Mainnet.  
> Focus on participation flow, payment calculation, ABI usage, and user-side contract interaction.  
> Do not assume this repository is the internal admin/deployment/test workflow source.