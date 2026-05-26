# Sui Move Contracts

TuskMind smart contracts for Sui blockchain.

## Build

```bash
sui move build
```

## Test

```bash
sui move test
```

## Deploy

```bash
sui client publish --gas-budget 100000000
```

## Modules

- `registry.move` — Global agent registry
- `agent.move` — Agent profile management
- `memory.move` — Memory policy and capsule management
