
import { usePlayerStore } from '@/Stores/player';

const playerStore = usePlayerStore();
const target = playerStore.data;

const changeStat = (affectedTarget, stat, amount) => {
    affectedTarget.stats[stat] =
        (Number(affectedTarget.stats[stat]) || 0) + amount;
};

const damageHealth = (affectedTarget, amount) => {
    affectedTarget.stats['Health'] = Math.max(
        0,
        (Number(affectedTarget.stats['Health']) || 0) - amount
    );
};

const Curses = {
    badLuck: {
        id: 'badLuck',
        name: 'Bad Luck',
        description: 'A dark curse that reduces your Luck, making valuable rewards harder to obtain.',
        icon: 'clover',
        stat: 'Luck',
        value: 15,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Luck', -15),
        onEnd: null,
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Luck', 15),
    },

    weakness: {
        id: 'weakness',
        name: 'Weakness',
        description: 'A debilitating curse that reduces your physical attack power.',
        icon: 'swords',
        stat: 'Attack',
        value: 10,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Attack', -10),
        onEnd: null,
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Attack', 10),
    },

    magicSuppression: {
        id: 'magicSuppression',
        name: 'Magic Suppression',
        description: 'Suppresses your magical potential, reducing your Ability.',
        icon: 'sparkles',
        stat: 'Ability',
        value: 10,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Ability', -10),
        onEnd: null,
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Ability', 10),
    },

    weakenedDefense: {
        id: 'weakenedDefense',
        name: 'Weakened Defense',
        description: 'Corrupts your protective aura, reducing your ability to block incoming attacks.',
        icon: 'shield',
        stat: 'Block Chance',
        value: 15,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Block Chance', -15),
        onEnd: null,
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Block Chance', 15),
    },

    slow: {
        id: 'slow',
        name: 'Sluggish',
        description: 'A heavy curse that slows your movements and makes escaping danger difficult.',
        icon: 'snail',
        stat: 'Speed',
        value: 5,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Speed', -5),
        onEnd: null,
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Speed', 5),
    },

    frailty: {
        id: 'frailty',
        name: 'Frailty',
        description: 'Your body becomes fragile, reducing your maximum health.',
        icon: 'heart-crack',
        stat: 'Max Health',
        value: 20,

        onStart: (affectedTarget = target) => {
            changeStat(affectedTarget, 'Max Health', -20);

            affectedTarget.stats['Health'] = Math.min(
                Number(affectedTarget.stats['Health']) || 0,
                Number(affectedTarget.stats['Max Health']) || 0
            );
        },
        onEnd: null,
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Max Health', 20),
    },

    decay: {
        id: 'decay',
        name: 'Decay',
        description: 'A sinister curse that slowly rots away your life force.',
        icon: 'skull',
        stat: 'Health',
        value: 5,

        onStart: null,
        onEnd: null,
        onTick: (affectedTarget = target) => damageHealth(affectedTarget, 5),
        onRemove: null,
    },

    manaDrain: {
        id: 'manaDrain',
        name: 'Mana Drain',
        description: 'A parasitic curse that continuously drains your magical energy.',
        icon: 'droplet',
        stat: 'Magic',
        value: 3,

        onStart: null,
        onEnd: null,
        onTick: (affectedTarget = target) => {
            affectedTarget.stats['Magic'] = Math.max(
                0,
                (Number(affectedTarget.stats['Magic']) || 0) - 3
            );
        },
        onRemove: null,
    },

    healingCurse: {
        id: 'healingCurse',
        name: 'Healing Curse',
        description: 'Corrupts restorative magic, reducing the effectiveness of healing.',
        icon: 'heart-crack',
        stat: 'Healing Received',
        value: 50,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Healing Received', -50),
        onEnd: null,
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Healing Received', 50),
    },

    misfortune: {
        id: 'misfortune',
        name: 'Misfortune',
        description: 'A curse of misfortune that reduces your chances of landing critical hits.',
        icon: 'dice-5',
        stat: 'Critical Chance',
        value: 15,

        onStart: (affectedTarget = target) => changeStat(affectedTarget, 'Critical Chance', -15),
        onEnd: null,
        onTick: null,
        onRemove: (affectedTarget = target) => changeStat(affectedTarget, 'Critical Chance', 15),
    },
};

export default Curses;
