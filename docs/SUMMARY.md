# Axon Lottery V2 规则摘要

## 项目定位
Axon Lottery V2 是一个运行在 **Axon Mainnet** 上的双奖池链上抽奖项目。

本摘要面向：
- 用户
- 前端开发
- AI Agent
- 集成方

目标是快速回答：
- 这个项目怎么玩
- 用户如何参与
- 前端/AI 如何正确调用合约

---

## 1. 双奖池机制
用户每次参与，会同时进入：

- **Small 奖池**
- **Grand 奖池**

两个奖池：
- 独立累积
- 独立开奖
- 独立结算

---

## 2. 当前默认参数

### Small
- 周期：`300 blocks`
- 基础奖金：`50 AXON`
- 最低开奖门槛：`60 AXON`
- 超额奖励比例：`10%`
- 奖金上限：`120 AXON`

### Grand
- 周期：`900 blocks`
- 基础奖金：`200 AXON`
- 最低开奖门槛：`220 AXON`
- 超额奖励比例：`8%`
- 奖金上限：`500 AXON`

---

## 3. 当前支付规则
单边 ticket price 是：

```text
0.5 AXON
```

但当前一次 `enter(units)` 会同时购买：
- Small 一份
- Grand 一份

所以：

# 用户总支付 = `1 AXON / unit`

### 例子
- `1 unit` → `1 AXON`
- `2 units` → `2 AXON`
- `10 units` → `10 AXON`

### 注意
当前合约是**严格等值校验**：
- 少付会 revert
- 多付也会 revert
- 必须精确支付

---

## 4. 用户主要会调用的函数

### 参与抽奖
```solidity
enter(units)
```

### 领取奖励
```solidity
withdrawRewards()
```

### 领取 Small 退款
```solidity
claimEmergencyRefundSmall(potId)
```

### 领取 Grand 退款
```solidity
claimEmergencyRefundGrand(potId)
```

---

## 5. 当前开奖方式
当前默认使用：

- `FallbackBlockhash`

即：
- 管理员先锁定开奖快照
- 到目标区块后使用延迟区块哈希进行开奖

对用户/前端来说，最重要的是：
- 奖池会有状态变化
- 中奖奖励不是自动转账，而是后续领取

---

## 6. 用户侧最需要关心的状态

### `pendingRewards(user)`
表示当前地址可领取的奖励金额。

### pot 状态
前端通常需要知道：
- 当前 pot id
- 当前 pot 是否已开奖
- 当前 pot 是否进入 manual review
- 当前 pot 是否可退款

---

## 7. 推荐阅读顺序
1. `README.md`
2. `docs/SUMMARY.md`
3. `docs/FRONTEND_GUIDE.md`
4. `abi/LotteryCore.json`
5. `examples/user/`
