export const buffs = {
    luck: {
        name: 'Luck',
        icon: 'clover',
        stat: 'Luck',
        value: 25,
        duration: 2
    },

    defense: {
        name: 'Defense',
        icon: 'shield',
        stat: 'Block',
        value: '25x5',
        duration: 3
    },

    magic: {
        name: 'Magic',
        icon: 'sparkles',
        stat: 'Magic',
        value: 3,
        duration: 3
    }
};

export const debuffs = {
    badLuck: {
        name: 'Bad Luck',
        stat: 'Luck',
        value: 5,
        duration: 2
    },

    weakenedDefense: {
        name: 'Weakened Defense',
        stat: 'Defense',
        value: 5,
        duration: 3
    },

    weakenedMagic: {
        name: 'Weakened Magic',
        stat: 'Magic',
        value: 5,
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

// Get base stats
function getStats(target) {
    return typeof target.stats === 'string'
        ? JSON.parse(target.stats)
        : target.stats ?? {};
}

// Calculate effective stat
export function getEffectiveStat(target, stat) {
    const base = Number(getStats(target)?.[stat] ?? 0);

    const buffValue = (target.buffs ?? [])
        .filter(effect => effect.stat === stat)
        .reduce((total, effect) => total + Number(effect.value || 0), 0);

    const debuffValue = (target.debuffs ?? [])
        .filter(effect => effect.stat === stat)
        .reduce((total, effect) => total + Number(effect.value || 0), 0);

    return base + buffValue - debuffValue;
}

// Process effects each turn
export function processEffects(target) {

    ['buffs', 'debuffs'].forEach(type => {
        target[type] = (target[type] ?? [])
            .map(effect => ({
                ...effect,
                duration: Number(effect.duration) - 1
            }))
            .filter(effect => effect.duration > 0);
    });

    return target;
}