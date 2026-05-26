# TuskMind

**Persistent, verifiable memory for autonomous agents on Walrus.**

> Walrus stores the bytes. Sui stores the proof. Agents get durable memory.

## What is TuskMind?

TuskMind is a decentralized memory layer for AI agents built on Sui and Walrus. It provides:

- **Persistent Memory** — Agent memories stored as Walrus blobs with Sui on-chain proofs
- **Verifiable Recall** — Digest verification ensures memory integrity
- **Policy-Based Access** — MemoryPolicies control who can read/write/revoke
- **Lifecycle Management** — Create, store, verify, recall, revoke

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  Agent/SDK  │────▶│  Sui Move    │────▶│   Walrus    │
│             │     │  Objects     │     │   Blobs     │
└─────────────┘     └──────────────┘     └─────────────┘
       │                    │                    │
       ▼                    ▼                    ▼
  createAgent()      MemoryCapsule         Payload Storage
  remember()         MemoryPolicy          Content Addressing
  recall()           AgentProfile          Blob ID
  verify()           Registry              Digest Hash
  revoke()
```

## Sui Move Objects

| Object | Purpose |
|--------|---------|
| `TuskMindRegistry` | Global registry of all agents |
| `AgentProfile` | Agent identity and metadata |
| `MemoryPolicy` | Access control rules |
| `MemoryCapsule` | Individual memory unit with blob reference |
| `AgentRunReceipt` | Optional execution receipt |

## SDK API (`@tuskmind/sdk`)

```typescript
import { TuskMind } from '@tuskmind/sdk';

const tm = new TuskMind({ network: 'testnet' });

// Create agent
const agent = await tm.createAgent({ name: 'MyAgent' });

// Create memory policy
const policy = await tm.createPolicy({ agentId: agent.id });

// Store memory
const memory = await tm.remember({
  agentId: agent.id,
  policyId: policy.id,
  content: { type: 'observation', data: '...' }
});

// Recall memory (clears local state first)
const recalled = await tm.recallByMemoryIds([memory.id]);

// Verify integrity
const valid = await tm.verifyMemory(memory.id);

// Revoke memory
await tm.revokeMemory(memory.id);
```

## Project Structure

```
TuskMind/
├── apps/
│   ├── web/          # Demo web application
│   └── dashboard/    # Admin dashboard
├── packages/
│   ├── move/         # Sui Move contracts
│   ├── sdk/          # TypeScript SDK
│   ├── react/        # React hooks & components
│   └── shared/       # Shared types & utilities
├── services/
│   ├── api/          # REST API server
│   ├── indexer/      # Sui event indexer
│   └── workers/      # Background job workers
├── docs/             # Documentation
└── scripts/          # Build & deploy scripts
```

## Quick Start

```bash
# Install dependencies
pnpm install

# Build Move contracts
pnpm run build:move

# Run demo
pnpm run dev
```

## Demo Flow

1. Connect wallet (or zkLogin)
2. Create AgentProfile object
3. Create MemoryPolicy object
4. Write memory payload → Upload to Walrus
5. Create MemoryCapsule via PTB (Sui transaction)
6. Clear local state
7. Recall memory from Sui + Walrus
8. Verify digest integrity
9. Revoke memory
10. Show revoked memory excluded from recall

## Tracks

- **Main Track**: Special — Walrus
- **Sub Track**: The Agentic Web

## License

MIT
