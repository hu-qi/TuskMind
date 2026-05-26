# TuskMind SDK

TypeScript SDK for interacting with TuskMind on Sui and Walrus.

## Installation

```bash
npm install @tuskmind/sdk
```

## Quick Start

```typescript
import { TuskMind } from '@tuskmind/sdk';

const tm = new TuskMind({ network: 'testnet' });

// Create agent
const agent = await tm.createAgent({ name: 'MyAgent' });

// Store memory
const memory = await tm.remember({
  agentId: agent.id,
  policyId: policy.id,
  content: { type: 'observation', data: 'Hello World' }
});

// Recall and verify
const recalled = await tm.recallByMemoryIds([memory.id]);
const valid = await tm.verifyMemory(memory.id);
```

## API Reference

See [types.ts](./src/types.ts) for full type definitions.
