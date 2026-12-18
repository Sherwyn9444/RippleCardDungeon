export function completeEvent(target, result) {
    switch (result.type) {
        case 'heal':
            target.hp = Math.min(target.max_hp, target.hp + result.amount);
            break;

        case 'gold':
            target.gold += result.amount;
            break;

        case 'damage':
            target.hp = Math.max(0, target.hp - result.amount);
            break;

        case 'item':
            break;

        case 'buff':
            break;

        case 'cleanse':
            break;

        case 'restore':
            break;
    }

    // Handle additional effects
    for (const effect of result.additional ?? []) {
        switch (effect) {
            case 'cleanse':
                // Remove negative status effects
                target.status_effects = (target.status_effects ?? [])
                    .filter(status => !status.is_negative);
                break;

            case 'curse':
                // Apply curse
                target.status_effects ??= [];
                target.status_effects.push({
                    type: 'curse',
                    is_negative: true,
                });
                break;

            case 'luck':
            case 'defense':
            case 'magic':
            case 'soul_power':
                // Apply buff
                target.buffs ??= [];
                target.buffs.push({
                    type: effect,
                    amount: 1,
                });
                break;

            case 'random_blessing':
                // TODO: Generate a random blessing
                break;

            case 'random_item':
                // TODO: Generate a random item
                break;

            case 'gold_reward':
                // TODO: Generate additional gold reward
                break;

            case 'golden_apple':
                // TODO: Add Golden Apple to inventory
                break;

            case 'fountain':
                // Restore fountain
                target.fountain_restored = true;
                break;
        }
    }

    return target;
}