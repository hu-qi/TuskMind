module tuskmind::memory {
    use sui::object::{Self, UID};
    use sui::tx_context::TxContext;
    use sui::event;
    use std::string::String;
    use std::vector;

    struct MemoryPolicy has key, store {
        id: UID,
        agent_id: address,
        can_read: bool,
        can_write: bool,
        can_revoke: bool,
    }

    struct MemoryCapsule has key, store {
        id: UID,
        agent_id: address,
        policy_id: address,
        blob_id: String,
        content_hash: vector<u8>,
        content_type: String,
        revoked: bool,
        created_at: u64,
    }

    struct PolicyCreated has copy, drop {
        policy_id: address,
        agent_id: address,
    }

    struct MemoryStored has copy, drop {
        memory_id: address,
        agent_id: address,
        blob_id: String,
    }

    struct MemoryRevoked has copy, drop {
        memory_id: address,
        agent_id: address,
    }

    public entry fun create_policy(
        agent_id: address,
        can_read: bool,
        can_write: bool,
        can_revoke: bool,
        ctx: &mut TxContext
    ) {
        let policy = MemoryPolicy {
            id: object::new(ctx),
            agent_id,
            can_read,
            can_write,
            can_revoke,
        };
        let policy_id = object::uid_to_address(&policy.id);
        event::emit(PolicyCreated { policy_id, agent_id });
        transfer::public_transfer(policy, tx_context::sender(ctx));
    }

    public entry fun store_memory(
        agent_id: address,
        policy_id: address,
        blob_id: String,
        content_hash: vector<u8>,
        content_type: String,
        ctx: &mut TxContext
    ) {
        let memory = MemoryCapsule {
            id: object::new(ctx),
            agent_id,
            policy_id,
            blob_id,
            content_hash,
            content_type,
            revoked: false,
            created_at: tx_context::epoch(ctx),
        };
        let memory_id = object::uid_to_address(&memory.id);
        event::emit(MemoryStored { memory_id, agent_id, blob_id });
        transfer::public_transfer(memory, tx_context::sender(ctx));
    }

    public entry fun revoke_memory(
        memory: &mut MemoryCapsule,
        ctx: &mut TxContext
    ) {
        assert!(!memory.revoked, 0);
        memory.revoked = true;
        let memory_id = object::uid_to_address(&memory.id);
        event::emit(MemoryRevoked {
            memory_id,
            agent_id: memory.agent_id,
        });
    }

    public fun is_revoked(memory: &MemoryCapsule): bool {
        memory.revoked
    }

    public fun get_blob_id(memory: &MemoryCapsule): String {
        memory.blob_id
    }

    public fun get_content_hash(memory: &MemoryCapsule): vector<u8> {
        memory.content_hash
    }
}
