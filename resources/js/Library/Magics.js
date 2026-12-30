
import Effects from './Effects.js';

function getStat(target, name) {
    return Number(target?.stats?.[name] ?? 0);
}

function setStat(target, name, value) {
    if (!target?.stats) return;
    target.stats[name] = String(value);
}

function consumeMana(target, cost) {
    const mana = getStat(target, 'Magic');

    if (!target?.stats || mana < cost) return false;

    setStat(target, 'Magic', mana - cost);

    return true;
}

function damageTarget(target, amount) {
    if (!target?.stats) return 0;

    const health = getStat(target, 'Health');
    const dealt = health > 0
        ? Math.min(health, Math.max(1, Math.floor(amount)))
        : 0;
    setStat(target, 'Health', Math.max(0, health - dealt));

    return dealt;
}

function applyEffect(target, effectId, collection) {
    const effect = Effects[effectId];
    if (!target || !effect) return;

    target[collection] ??= [];
    target[collection].push({ ...effect });
    effect.onStart?.(target);
}

const Spells = {
    heal: {
        id: 'heal',
        name: 'Heal',
        description: 'Restores health based on your ability and grants a blessing.',
        type: 'holy',
        tags: ['healing', 'support'],
        manaCost: 3,

        onLearn: null,
        onUnlearn: null,

        onCast: (_enemy, caster) => {
            const ability = getStat(caster, 'Ability');

            if (!consumeMana(caster, 3)) return false;

            const health = getStat(caster, 'Health');
            const maxHealth = getStat(caster, 'Max Health');

            setStat(caster, 'Health', Math.min(health + ability * 2, maxHealth));

            applyEffect(caster, 'blessing', 'buffs');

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
        manaCost: 5,

        onLearn: null,
        onUnlearn: null,

        onCast: (enemy, caster) => {
            if (!enemy?.stats || !consumeMana(caster, 5)) return false;

            const dealt = damageTarget(enemy, getStat(caster, 'Ability') * 2);
            applyEffect(enemy, 'burning', 'debuffs');

            return dealt > 0;
        },

        onOverload: null,
    },

    ice_shard: {
        id: 'ice_shard',
        name: 'Ice Shard',
        description: 'Strikes the target with ice, dealing damage and inflicting freeze.',
        type: 'ice',
        tags: ['offensive', 'damage', 'control'],
        manaCost: 4,

        onLearn: null,
        onUnlearn: null,

        onCast: (enemy, caster) => {
            if (!enemy?.stats || !consumeMana(caster, 4)) return false;

            damageTarget(enemy, getStat(caster, 'Ability') * 1.5);
            applyEffect(enemy, 'frozen', 'debuffs');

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
        manaCost: 7,

        onLearn: null,
        onUnlearn: null,

        onCast: (enemy, caster) => {
            if (!enemy?.stats || !consumeMana(caster, 7)) return false;

            damageTarget(enemy, getStat(caster, 'Ability') * 3);
            applyEffect(enemy, 'shocked', 'debuffs');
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
        manaCost: 0,

        onLearn: null,
        onUnlearn: null,

        onCast: (_enemy, caster) => {
            if (!caster?.stats) return false;

            const mana = getStat(caster, 'Magic');
            const maxMana = getStat(caster, 'Max Magic');
            setStat(caster, 'Magic', Math.min(mana + 5, maxMana));

            applyEffect(caster, 'arcaneBlessing', 'buffs');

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
        manaCost: 5,

        onLearn: null,
        onUnlearn: null,

        onCast: (_enemy, caster) => {
            if (!consumeMana(caster, 5)) return false;

            applyEffect(caster, 'strength', 'buffs');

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
        manaCost: 5,

        onLearn: null,
        onUnlearn: null,

        onCast: (_enemy, caster) => {
            if (!consumeMana(caster, 5)) return false;

            applyEffect(caster, 'magicShield', 'buffs');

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
        manaCost: 5,

        onLearn: null,
        onUnlearn: null,

        onCast: (enemy, caster) => {
            if (!enemy || !consumeMana(caster, 5)) return false;

            applyEffect(enemy, 'weakness', 'debuffs');
            enemy.stats.Damage = Math.max(
                1,
                (Number(enemy.stats.Damage) || 0) - 5
            );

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
        manaCost: 6,

        onLearn: null,
        onUnlearn: null,

        onCast: (enemy, caster) => {
            if (!enemy?.stats || !consumeMana(caster, 6)) return false;

            const ability = getStat(caster, 'Ability');
            damageTarget(enemy, ability);

            applyEffect(enemy, 'poison', 'debuffs');

            return true;
        },

        onOverload: null,
    },
};

export default Spells;
