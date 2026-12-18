
export const buffs = {
    blessing: {
        name: 'Blessing',
        stat: 'Dodge',
        value: 5,
        duration: 2
    },

    arcaneBlessing: {
        name: 'Arcane Blessing',
        stat: 'Ability',
        value: 2,
        duration: 3
    },

    strength: {
        name: 'Strength',
        stat: 'Damage',
        value: 5,
        duration: 3
    },

    magicShield: {
        name: 'Magic Shield',
        stat: 'Block',
        value: 10,
        duration: 3
    }
};

export const debuffs = {
    burning: {
        name: 'Burning',
        stat: 'Block',
        value: 3,
        duration: 2
    },

    frozen: {
        name: 'Frozen',
        stat: 'Dodge',
        value: 5,
        duration: 2
    },

    shocked: {
        name: 'Shocked',
        stat: 'Damage',
        value: 2,
        duration: 2
    },

    weakness: {
        name: 'Weakness',
        stat: 'Damage',
        value: 5,
        duration: 3
    },

    poison: {
        name: 'Poison',
        type: 'damage_over_time',
        value: 2,
        duration: 3
    }
};

// Apply effect
export function applyEffect(target, effect, type) {
    const collection = type === 'buff' ? 'buffs' : 'debuffs';

    target[collection] ??= [];

    target[collection].push({
        ...effect
    });

    return target;
}

// Calculate effective stat
export function getEffectiveStat(target, stat) {
    const base = Number(getStats(target)?.[stat] ?? 0);

    const buffValue = (target.buffs ?? [])
        .filter(effect => effect.stat === stat)
        .reduce((total, effect) => total + Number(effect.value), 0);

    const debuffValue = (target.debuffs ?? [])
        .filter(effect => effect.stat === stat)
        .reduce((total, effect) => total + Number(effect.value), 0);

    return base + buffValue - debuffValue;
}

function getStats(target) {
    return typeof target.stats === 'string'
        ? JSON.parse(target.stats)
        : target.stats;
}

// Process effects each turn
export function processEffects(target) {
    for (const effect of target.debuffs ?? []) {
        if (effect.type === 'damage_over_time') {
            const stats = getStats(target);

            stats.Health = String(
                Math.max(0, Number(stats.Health) - effect.value)
            );

            if (typeof target.stats === 'string') {
                target.stats = JSON.stringify(stats);
            }
        }
    }

    ['buffs', 'debuffs'].forEach(type => {
        target[type] = (target[type] ?? [])
            .map(effect => ({
                ...effect,
                duration: effect.duration - 1
            }))
            .filter(effect => effect.duration > 0);
    });

    return target;
}
