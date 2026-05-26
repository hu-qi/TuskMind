module tuskmind::registry {
    use sui::object::{Self, UID};
    use sui::tx_context::TxContext;
    use sui::event;
    use std::string::String;

    struct TuskMindRegistry has key, store {
        id: UID,
        name: String,
        agent_count: u64,
    }

    struct RegistryCreated has copy, drop {
        registry_id: address,
        name: String,
    }

    public entry fun create_registry(name: String, ctx: &mut TxContext) {
        let registry = TuskMindRegistry {
            id: object::new(ctx),
            name,
            agent_count: 0,
        };
        let registry_id = object::uid_to_address(&registry.id);
        event::emit(RegistryCreated { registry_id, name });
        transfer::public_transfer(registry, tx_context::sender(ctx));
    }
}
