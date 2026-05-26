export interface TuskMindConfig {
  network: 'mainnet' | 'testnet' | 'devnet';
  rpcUrl?: string;
  packageId?: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  owner: string;
}

export interface MemoryPolicy {
  id: string;
  agentId: string;
  canRead: boolean;
  canWrite: boolean;
  canRevoke: boolean;
}

export interface MemoryCapsule {
  id: string;
  agentId: string;
  policyId: string;
  blobId: string;
  contentHash: string;
  contentType: string;
  revoked: boolean;
  createdAt: number;
}

export interface MemoryPayload {
  type: string;
  data: unknown;
  metadata?: Record<string, string>;
}

export interface ProofBundle {
  memoryId: string;
  blobId: string;
  contentHash: string;
  txDigest: string;
  verified: boolean;
}
