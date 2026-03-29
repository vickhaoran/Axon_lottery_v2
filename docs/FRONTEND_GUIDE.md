# Axon Lottery V2 前端 / AI 接入指南

> 这份文档面向：
> - 前端开发者
> - AI Agent
> - SDK / 集成方
>
> 重点说明：
> - 如何计算支付金额
> - 如何调用用户侧函数
> - 如何展示用户关心的状态

---

## 1. 你最先要知道的事

当前合约里：

- 单边 `ticketPrice = 0.5 AXON`
- 但一次 `enter(units)` 会同时买入：
  - Small 一份
  - Grand 一份

所以：

# 用户总支付 = `units * 1 AXON`

不是：

```text
units * 0.5 AXON
```

---

## 2. 正确的支付计算方式

最稳的方式不是写死 `1 AXON / unit`，而是：

1. 读取当前 active small scheme 的 `ticketPrice`
2. 读取当前 active grand scheme 的 `ticketPrice`
3. 计算：

```text
totalValue = units * smallTicketPrice + units * grandTicketPrice
```

当前默认配置下：

- `smallTicketPrice = 0.5 AXON`
- `grandTicketPrice = 0.5 AXON`

所以结果才是：

```text
totalValue = units * 1 AXON
```

---

## 3. 用户侧主要函数

### 3.1 enter
```solidity
enter(uint256 units)
```

调用时必须附带：

```text
msg.value = units * (smallTicketPrice + grandTicketPrice)
```

### 3.2 withdrawRewards
```solidity
withdrawRewards()
```

用于领取中奖奖励。

### 3.3 claimEmergencyRefundSmall
```solidity
claimEmergencyRefundSmall(uint256 potId)
```

### 3.4 claimEmergencyRefundGrand
```solidity
claimEmergencyRefundGrand(uint256 potId)
```

用于 pot 开启 emergency refund 后领取退款。

---

## 4. 前端最少要展示的内容

## 首页
建议展示：
- 当前 Small pot
- 当前 Grand pot
- 当前总 stake
- 当前规则摘要
- 每 unit 总支付金额

## 用户页
建议展示：
- 当前地址 `pendingRewards`
- 当前地址 entry / 参与情况
- 可否领取奖励
- 可否领取退款

---

## 5. 推荐的交互文案

### 购买区域
- 单边票价：`0.5 AXON`
- 双奖池总支付：`1 AXON / unit`
- 每 1 unit 同时获得：
  - Small 1 份参与权
  - Grand 1 份参与权

### 领奖区域
- `Claim Rewards`

### 退款区域
- `Claim Small Refund`
- `Claim Grand Refund`

---

## 6. 不要做的事

### 不要把单边 ticketPrice 当成总支付
这会让用户少付，交易直接失败。

### 不要假设奖励自动到账
用户必须主动调用 `withdrawRewards()`。

### 不要把 manual review 简化成“开奖中”
这会误导用户。

---

## 7. 给 AI 的最简说明

如果你是 AI Agent，要帮助用户参与这个项目，请优先做：

1. 读取 `README.md`
2. 读取 `docs/SUMMARY.md`
3. 用 `abi/LotteryCore.json` 确认函数签名
4. 按当前 small + grand ticketPrice 计算总支付
5. 再帮助用户调用：
   - `enter(units)`
   - `withdrawRewards()`
   - `claimEmergencyRefundSmall(potId)`
   - `claimEmergencyRefundGrand(potId)`
