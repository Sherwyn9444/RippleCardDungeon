import { usePlayerStore } from '@/Stores/player';
import Effects from './Effects';
import Weapons from './Weapons';
export function completeEvent(result) {

    const playerStore = usePlayerStore();
    const target = playerStore.data;
    
    if (!target) return;
    
    const amount = Number(result.amount) || 0;

    switch (result.type) {
        case 'heal':
            target.stats['Health'] = Math.min(Number(target.stats['Max Health']) || 0, (Number(target.stats['Health']) || 0) + Number(amount));
            break;

        case 'gold':
            target.stats['Gold'] = (Number(target.stats['Gold']) || 0) + Number(amount);
            target.stats['XP'] = (Number(target.stats['XP']) || 0) + (Number(result.xp) || 0);
            break;

        case 'xp':
            target.stats['XP'] = (Number(target.stats['XP']) || 0) + Number(amount);
            break;

        case 'damage':
            target.stats['Health'] = Math.max(0, (Number(target.stats['Health']) || 0) - Number(amount));
            break;

        case 'item':
            break;

        case 'weapon': {
            const weapon = Weapons[result.weapon];
            const gold = Number(target.stats['Gold']) || 0;

            if (weapon && gold >= weapon.price) {
                target.weapon = weapon.id;
                target.stats['Gold'] = gold - weapon.price;
            }
            break;
        }

        case 'buff':
            target.buffs ??= [];

            target.buffs.push(
                ...(result.buff ?? [])
                    .map(buff => {
                        const effect = Effects[buff];

                        return effect ? {
                            ...effect,
                            duration: Number(result.amount) || effect.duration
                        } : null;
                    })
                    .filter(Boolean)
            );

            break;

        case 'cleanse':
            break;

        case 'restore':
            break;
    }

    // Handle additional effects
    for (const effect of result.additional ?? []) {
        switch (effect) {
            case 'cleanse': {
                const curses = target.status_effects ?? [];

                const curseIndexes = curses
                    .map((status, index) => status.type === 'curse' ? index : -1)
                    .filter(index => index !== -1);

                if (curseIndexes.length > 0) {
                    const randomIndex = curseIndexes[
                        Math.floor(Math.random() * curseIndexes.length)
                    ];

                    curses.splice(randomIndex, 1);
                }

                target.status_effects = curses;
                break;
            }

            case 'curse':
                break;

            case 'random_blessing':
            case 'random_item':
            case 'gold_reward':
                const additional = (Math.floor(Math.random() * (Number(amount) * 2)) - Number(amount));
                target.stats['Gold'] = (Number(target.stats['Gold']) || 0) + Number(amount) + Number(additional);
                break;
            case 'golden_apple':
                break;

            case 'fountain':
                target.fountain_restored = true;
                break;
        }
    }

    // Ensure the store retains the updated player data
    // console.log(target);
    playerStore.updatePlayer(target);

    return target;
}