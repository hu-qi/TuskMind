module tuskmind::agent {
    use sui::object::{Self, UID};
    use sui::tx_context::TxContext;
    use sui::event;
    use std::string::String;

    struct AgentProfile has key, store {
        id: UID,
        name: String,
        description: String,
        owner: address,
        created_at: u64,
    }

    struct AgentCreated has copy, drop {
        agent_id: address,
        name: String,
        owner: address,
    }

    public entry fun create_agent_profile(
        name: String,
        description: String,
        ctx: &mut TxContext
    ) {
        let agent = AgentProfile {
            id: object::new(ctx),
            name,
            description,
            owner: tx_context::sender(ctx),
            created_at: tx_context::epoch(ctx),
        };
        let agent_id = object::uid_to_address(&agent.id);
        event::emit(AgentCreated {
            agent_id,
            name,
            owner: tx_context::sender(ctx),
        });
        transfer::public_transfer(agent, tx_context::sender(ctx));
    }
}
