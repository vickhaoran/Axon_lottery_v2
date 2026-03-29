# Axon Lottery V2

Axon Lottery V2 is a user-facing integration repository for the Axon Lottery contract on **Axon Mainnet**.

It is intended for:
- users who want to participate
- frontend developers building integrations
- AI agents that need to read the rules and interact with the contract

---

## Core idea

Each participation enters two independent pots:
- **Small Pot**
- **Grand Pot**

Users participate by calling:

```solidity
enter(units)
```

---

## Current payment rule

The contract currently uses:
- `0.5 AXON` per side
- one `enter(units)` buys both Small and Grand participation

So the total payment is:

# **1 AXON per unit**

### Examples
- `1 unit` → `1 AXON`
- `2 units` → `2 AXON`
- `10 units` → `10 AXON`

The contract requires **exact payment**:
- underpay → revert
- overpay → revert
- exact value only

---

## Main user actions

### Enter
```solidity
enter(units)
```

### Withdraw rewards
```solidity
withdrawRewards()
```

### Claim Small refund
```solidity
claimEmergencyRefundSmall(potId)
```

### Claim Grand refund
```solidity
claimEmergencyRefundGrand(potId)
```

---

## Read this first

1. `README.md`
2. `docs/SUMMARY.md`
3. `docs/FRONTEND_GUIDE.md`
4. `abi/LotteryCore.json`
5. `examples/user/`

---

## Repo structure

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
```

---

## Notes for integrators and AI agents

- This repo is public-facing and user-oriented
- Focus on contract calling flow and payment calculation
- Do not treat this repo as the internal admin/test/deployment source-of-truth
