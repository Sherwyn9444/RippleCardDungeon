
import { usePlayerStore } from '@/Stores/player';

import {
    buffs,
    debuffs,
    applyEffect
} from './Effects.js';

const playerStore = usePlayerStore();
const target = playerStore.data;

function getStat(name) {
    return Number(target.stats[name] ?? 0);
}

function setStat(name, value) {
    target.stats[name] = String(value);
}

function consumeMana(cost) {
    const mana = getStat('Magic');

    if (mana < cost) return false;

    setStat('Magic', mana - cost);

    return true;
}

const Spells = {
    heal: {
        id: 'heal',
        name: 'Heal',
        description: 'Restores health based on your ability and grants a blessing.',
        type: 'holy',
        tags: ['healing', 'support'],

        onLearn: null,
        onUnlearn: null,

        onCast: () => {
            const ability = getStat('Ability');

            if (!consumeMana(3)) return false;

            const health = getStat('Health');
            const maxHealth = getStat('Max Health');

            setStat('Health', Math.min(health + ability * 2, maxHealth));

            applyEffect(target, buffs.blessing, 'buff');

            return true;
        },

        onOverload: null,
    },

    fireball: {
        id: 'fireball',
        name: 'Fireball',
        description: 'Launches a blazing fireball that damages the target and inflicts burning.',
        type: 'fire',
        tags: ['offensive', 'damage'],

        onLearn: null,
        onUnlearn: null,

        onCast: (enemy) => {
            const ability = getStat('Ability');

            if (!consumeMana(5)) return false;

            const health = getStat('Health');

            setStat('Health', Math.max(0, health - ability * 2));

            applyEffect(enemy, debuffs.burning, 'debuff');

            return true;
        },

        onOverload: null,
    },

    ice_shard: {
        id: 'ice_shard',
        name: 'Ice Shard',
        description: 'Strikes the target with ice, dealing damage and inflicting freeze.',
        type: 'ice',
        tags: ['offensive', 'damage', 'control'],

        onLearn: null,
        onUnlearn: null,

        onCast: () => {
            const ability = getStat('Ability');

            if (!consumeMana(4)) return false;

            const health = getStat('Health');

            setStat(
                'Health',
                Math.max(0, health - Math.floor(ability * 1.5))
            );

            applyEffect(target, debuffs.frozen, 'debuff');

            return true;
        },

        onOverload: null,
    },

    lightning_bolt: {
        id: 'lightning_bolt',
        name: 'Lightning Bolt',
        description: 'Summons a powerful lightning strike that shocks the target.',
        type: 'lightning',
        tags: ['offensive', 'damage'],

        onLearn: null,
        onUnlearn: null,

        onCast: () => {
            const ability = getStat('Ability');

            if (!consumeMana(7)) return false;

            const health = getStat('Health');

            setStat('Health', Math.max(0, health - ability * 3));

            applyEffect(target, debuffs.shocked, 'debuff');

            return true;
        },

        onOverload: null,
    },

    mana_restore: {
        id: 'mana_restore',
        name: 'Mana Restore',
        description: 'Restores 5 mana and grants an arcane blessing.',
        type: 'arcane',
        tags: ['support', 'mana'],

        onLearn: null,
        onUnlearn: null,

        onCast: () => {
            const mana = getStat('Magic');
            const maxMana = getStat('Max Magic');

            setStat('Magic', Math.min(mana + 5, maxMana));

            applyEffect(target, buffs.arcaneBlessing, 'buff');

            return true;
        },

        onOverload: null,
    },

    strength: {
        id: 'strength',
        name: 'Strength',
        description: 'Enhances physical strength through magical energy.',
        type: 'enhancement',
        tags: ['support', 'buff'],

        onLearn: null,
        onUnlearn: null,

        onCast: () => {
            if (!consumeMana(5)) return false;

            applyEffect(target, buffs.strength, 'buff');

            return true;
        },

        onOverload: null,
    },

    defense: {
        id: 'defense',
        name: 'Defense',
        description: 'Creates a magical shield that improves defense.',
        type: 'enhancement',
        tags: ['support', 'buff'],

        onLearn: null,
        onUnlearn: null,

        onCast: () => {
            if (!consumeMana(5)) return false;

            applyEffect(target, buffs.magicShield, 'buff');

            return true;
        },

        onOverload: null,
    },

    weakness: {
        id: 'weakness',
        name: 'Weakness',
        description: 'Weakens the target through dark magic.',
        type: 'dark',
        tags: ['debuff', 'curse'],

        onLearn: null,
        onUnlearn: null,

        onCast: () => {
            if (!consumeMana(5)) return false;

            applyEffect(target, debuffs.weakness, 'debuff');

            return true;
        },

        onOverload: null,
    },

    poison: {
        id: 'poison',
        name: 'Poison',
        description: 'Inflicts a poisonous effect based on your magical ability.',
        type: 'nature',
        tags: ['offensive', 'debuff', 'damage'],

        onLearn: null,
        onUnlearn: null,

        onCast: () => {
            const ability = getStat('Ability');

            if (!consumeMana(6)) return false;

            applyEffect(target, {
                ...debuffs.poison,
                value: ability
            }, 'debuff');

            return true;
        },

        onOverload: null,
    },
};

export default Spells;
