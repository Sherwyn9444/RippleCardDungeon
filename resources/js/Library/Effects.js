
import { usePlayerStore } from '@/Stores/player';

const playerStore = usePlayerStore();
const target = playerStore.data;

// Safely modify numeric stats
const changeStat = (affectedTarget, stat, amount) => {
    affectedTarget.stats[stat] =
        (Number(affectedTarget.stats[stat]) || 0) + amount;
};

const restoreStat = (affectedTarget, stat, maxStat, amount) => {
    affectedTarget.stats[stat] = Math.min(
        Number(affectedTarget.stats[maxStat]) || 0,
        (Number(affectedTarget.stats[stat]) || 0) + amount
    );
};

const damageHealth = (affectedTarget, amount) => {
    affectedTarget.stats['Health'] = Math.max(
        0,
        (Number(affectedTarget.stats['Health']) || 0) - amount
    );
};

const Effects = {
    // EXISTING EFFECTS

    luck: {
        id: 'luck',
        name: 'Luck',
        description: 'Increases your Luck, improving your chances of finding valuable rewards.',
        icon: 'clover',
        stat: 'Luck',
        value: 25,
        duration: 2,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Luck', 25),
        onEnd: (affectedTarget = target) => changeStat(affectedTarget, 'Luck', -25),
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Luck', -25),
    },

    defense: {
        id: 'defense',
        name: 'Defense',
        description: 'Grants additional blocking power, allowing you to withstand incoming attacks.',
        icon: 'shield',
        stat: 'Block',
        value: '25x5',
        duration: 3,

        onStart: (affectedTarget = target) => {
            changeStat(affectedTarget, 'Block Chance', 25);
            changeStat(affectedTarget, 'Block Value', 5);
        },
        onEnd: (affectedTarget = target) => {
            changeStat(affectedTarget, 'Block Chance', -25);
            changeStat(affectedTarget, 'Block Value', -5);
        },
        onTick: null,
        onRemove: (affectedTarget = target) => {
            changeStat(affectedTarget, 'Block Chance', -25);
            changeStat(affectedTarget, 'Block Value', -5);
        },
    },

    magic: {
        id: 'magic',
        name: 'Magic',
        description: 'Gradually restores magical energy over time.',
        icon: 'sparkles',
        stat: 'Magic',
        value: 3,
        duration: 3,

        onStart: null,
        onEnd: null,
        onTick: (affectedTarget = target) =>
            restoreStat(affectedTarget, 'Magic', 'Max Magic', 3),
        onRemove: null,
    },

    // SPELL EFFECTS

    blessing: {
        id: 'blessing',
        name: 'Blessing',
        description: 'A holy blessing that temporarily increases your magical ability.',
        icon: 'sun',
        stat: 'Ability',
        value: 5,
        duration: 3,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Ability', 5),
        onEnd: (affectedTarget = target) => changeStat(affectedTarget, 'Ability', -5),
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Ability', -5),
    },

    burning: {
        id: 'burning',
        name: 'Burning',
        description: 'The target is engulfed in flames and takes damage over time.',
        icon: 'flame',
        stat: 'Health',
        value: 5,
        duration: 3,

        onStart: null,
        onEnd: null,
        onTick: (affectedTarget = target) => damageHealth(affectedTarget, 5),
        onRemove: null,
    },

    frozen: {
        id: 'frozen',
        name: 'Frozen',
        description: 'The target is frozen, reducing their movement speed.',
        icon: 'snowflake',
        stat: 'Speed',
        value: 5,
        duration: 2,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Speed', -5),
        onEnd: (affectedTarget = target) => changeStat(affectedTarget, 'Speed', 5),
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Speed', 5),
    },

    shocked: {
        id: 'shocked',
        name: 'Shocked',
        description: 'Lightning disrupts the target, temporarily reducing their magical ability.',
        icon: 'zap',
        stat: 'Ability',
        value: 5,
        duration: 2,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Ability', -5),
        onEnd: (affectedTarget = target) => changeStat(affectedTarget, 'Ability', 5),
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Ability', 5),
    },

    arcaneBlessing: {
        id: 'arcaneBlessing',
        name: 'Arcane Blessing',
        description: 'An arcane blessing that gradually restores magical energy.',
        icon: 'sparkles',
        stat: 'Magic',
        value: 5,
        duration: 3,

        onStart: null,
        onEnd: null,
        onTick: (affectedTarget = target) =>
            restoreStat(affectedTarget, 'Magic', 'Max Magic', 5),
        onRemove: null,
    },

    strength: {
        id: 'strength',
        name: 'Strength',
        description: 'Enhances physical power, increasing attack damage.',
        icon: 'swords',
        stat: 'Attack',
        value: 5,
        duration: 3,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Attack', 5),
        onEnd: (affectedTarget = target) => changeStat(affectedTarget, 'Attack', -5),
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Attack', -5),
    },

    magicShield: {
        id: 'magicShield',
        name: 'Magic Shield',
        description: 'Surrounds the target with a magical barrier that improves blocking.',
        icon: 'shield',
        stat: 'Block',
        value: '25x5',
        duration: 3,

        onStart: (affectedTarget = target) => {
            changeStat(affectedTarget, 'Block Chance', 25);
            changeStat(affectedTarget, 'Block Value', 5);
        },
        onEnd: (affectedTarget = target) => {
            changeStat(affectedTarget, 'Block Chance', -25);
            changeStat(affectedTarget, 'Block Value', -5);
        },
        onTick: null,
        onRemove: (affectedTarget = target) => {
            changeStat(affectedTarget, 'Block Chance', -25);
            changeStat(affectedTarget, 'Block Value', -5);
        },
    },

    weakness: {
        id: 'weakness',
        name: 'Weakness',
        description: 'A dark curse that weakens the target and reduces their attack power.',
        icon: 'skull',
        stat: 'Attack',
        value: 5,
        duration: 3,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Attack', -5),
        onEnd: (affectedTarget = target) => changeStat(affectedTarget, 'Attack', 5),
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Attack', 5),
    },

    poison: {
        id: 'poison',
        name: 'Poison',
        description: 'A toxic substance that damages the target over time based on magical ability.',
        icon: 'skull',
        stat: 'Health',
        value: 0,
        duration: 3,

        onStart: null,
        onEnd: null,
        onTick: (affectedTarget = target) => {
            const ability = Number(target.stats['Ability']) || 0;
            damageHealth(affectedTarget, ability);
        },
        onRemove: null,
    },
};

export default Effects;
