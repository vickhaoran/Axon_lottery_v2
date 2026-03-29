# Axon Lottery V2

> A user-facing integration repository for participating in the Axon Lottery contract on **Axon Mainnet**.

Axon Lottery V2 is a dual-pot onchain lottery system where each participation enters both:

- **Small Pot**
- **Grand Pot**

This repository is designed for:
- **Users** who want to understand how to participate
- **Frontend developers** who want to build a UI
- **AI agents / integrators** who want to read the rules and call the contract correctly

This repository is **not** positioned as the internal source-of-truth for:
- smart contract development
- test/audit workflows
- admin operations
- deployment and maintenance playbooks

---

## Highlights

- **Axon Mainnet** lottery participation guide
- **Dual-pot model**: Small + Grand in one participation flow
- **ABI included** for direct integration
- **User-call examples included**
- **Frontend / AI guide included**

---

## How it works

When a user participates, they call:

```solidity
enter(units)
```

Each `unit` gives the user participation in both:
- Small Pot
- Grand Pot

### Current default parameters

#### Small Pot
- Period: `300 blocks`
- Base prize: `50 AXON`
- Minimum threshold: `60 AXON`
- Bonus ratio: `10%`
- Max prize: `120 AXON`

#### Grand Pot
- Period: `900 blocks`
- Base prize: `200 AXON`
- Minimum threshold: `220 AXON`
- Bonus ratio: `8%`
- Max prize: `500 AXON`

### Current resolution path
The current production-oriented path is:

- `FallbackBlockhash`

That means the contract uses a delayed blockhash-based flow for resolution after the admin locks the relevant snapshot.

---

## Most important payment rule

Although the per-side ticket price is:

```text
0.5 AXON
```

one `enter(units)` call currently buys both:
- one Small-side participation
- one Grand-side participation

So the **actual total user payment** is:

# **1 AXON per unit**

### Examples
- `1 unit` → `1 AXON`
- `2 units` → `2 AXON`
- `5 units` → `5 AXON`

### Important
The contract uses **strict equality** for `msg.value`.

That means:
- underpay → revert
- overpay → revert
- exact payment only

Frontend apps and AI agents must calculate the total value precisely before sending a transaction.

---

## User-facing contract actions

Users mainly care about these functions:

### Enter the lottery
```solidity
enter(units)
```

### Withdraw won rewards
```solidity
withdrawRewards()
```

### Claim Small emergency refund
```solidity
claimEmergencyRefundSmall(potId)
```

### Claim Grand emergency refund
```solidity
claimEmergencyRefundGrand(potId)
```

---

## Recommended reading path

If you are a user, frontend developer, or AI agent, read in this order:

1. `README.md`
2. `docs/SUMMARY.md`
3. `docs/FRONTEND_GUIDE.md`
4. `abi/LotteryCore.json`
5. `examples/user/`

---

## Repository structure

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

## What to read

### Rules summary
- `docs/SUMMARY.md`

### Frontend / AI integration guide
- `docs/FRONTEND_GUIDE.md`

### ABI
- `abi/LotteryCore.json`

### User call examples
- `examples/user/`

---

## FAQ

### Why does 1 unit cost 1 AXON instead of 0.5 AXON?
Because one unit currently participates in both Small and Grand. Each side costs `0.5 AXON`, so the total is `1 AXON`.

### Why are rewards not automatically sent to the winner?
Rewards use a pull-payment model. Users need to call:

```solidity
withdrawRewards()
```

### What if a pot enters an abnormal/manual state?
In some cases a pot may enter manual review. If emergency refunds are enabled for that pot, eligible users can claim refunds directly.

### Is this the internal development repository?
No. This repository is positioned as a public-facing participation and integration guide.

---

## For AI agents

> This repository is a user-facing integration guide for Axon Lottery V2 on Axon Mainnet. Focus on participation flow, payment calculation, ABI usage, and user-side contract interaction. Do not assume this repository is the internal admin/deployment/test workflow source.