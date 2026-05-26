import type {
  TuskMindConfig,
  Agent,
  MemoryPolicy,
  MemoryCapsule,
  MemoryPayload,
  ProofBundle,
} from './types';

export class TuskMind {
  private config: TuskMindConfig;

  constructor(config: TuskMindConfig) {
    this.config = {
      ...config,
      packageId: config.packageId || getDefaultPackageId(config.network),
    };
  }

  async createAgent(params: {
    name: string;
    description?: string;
  }): Promise<Agent> {
    // TODO: Implement Sui transaction
    console.log('Creating agent:', params.name);
    return {
      id: '0x agent_id',
      name: params.name,
      description: params.description || '',
      owner: '0x owner',
    };
  }

  async createPolicy(params: {
    agentId: string;
    canRead?: boolean;
    canWrite?: boolean;
    canRevoke?: boolean;
  }): Promise<MemoryPolicy> {
    // TODO: Implement Sui transaction
    console.log('Creating policy for agent:', params.agentId);
    return {
      id: '0x policy_id',
      agentId: params.agentId,
      canRead: params.canRead ?? true,
      canWrite: params.canWrite ?? true,
      canRevoke: params.canRevoke ?? true,
    };
  }

  async prepareMemory(payload: MemoryPayload): Promise<{
    hash: string;
    bytes: Uint8Array;
  }> {
    const encoder = new TextEncoder();
    const data = encoder.encode(JSON.stringify(payload));
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hash = Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return { hash, bytes: data };
  }

  async remember(params: {
    agentId: string;
    policyId: string;
    content: MemoryPayload;
  }): Promise<MemoryCapsule> {
    const { hash, bytes } = await this.prepareMemory(params.content);

    // TODO: Upload to Walrus
    const blobId = 'walrus_blob_id';

    // TODO: Create MemoryCapsule on Sui via PTB
    console.log('Storing memory:', { agentId: params.agentId, blobId });

    return {
      id: '0x memory_id',
      agentId: params.agentId,
      policyId: params.policyId,
      blobId,
      contentHash: hash,
      contentType: params.content.type,
      revoked: false,
      createdAt: Date.now(),
    };
  }

  async verifyMemory(memoryId: string): Promise<boolean> {
    // TODO: Fetch MemoryCapsule from Sui, fetch blob from Walrus, compare hash
    console.log('Verifying memory:', memoryId);
    return true;
  }

  async recallByMemoryIds(memoryIds: string[]): Promise<MemoryCapsule[]> {
    // TODO: Fetch MemoryCapsule objects from Sui, fetch blobs from Walrus
    console.log('Recalling memories:', memoryIds);
    return [];
  }

  async recall(params: {
    agentId: string;
    limit?: number;
  }): Promise<MemoryCapsule[]> {
    // TODO: Query indexer for agent's memories
    console.log('Recalling memories for agent:', params.agentId);
    return [];
  }

  async revokeMemory(memoryId: string): Promise<void> {
    // TODO: Call revoke_memory on Sui
    console.log('Revoking memory:', memoryId);
  }

  async exportProofBundle(memoryId: string): Promise<ProofBundle> {
    // TODO: Build proof bundle
    console.log('Exporting proof bundle:', memoryId);
    return {
      memoryId,
      blobId: '0x blob_id',
      contentHash: '0x hash',
      txDigest: '0x digest',
      verified: true,
    };
  }
}

function getDefaultPackageId(network: string): string {
  switch (network) {
    case 'mainnet':
      return '0x tuskmind_mainnet';
    case 'testnet':
      return '0x tuskmind_testnet';
    default:
      return '0x tuskmind_devnet';
  }
}
