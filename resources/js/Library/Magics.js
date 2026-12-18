
import {
    buffs,
    debuffs,
    applyEffect
} from './Effects.js';

function getStats(target) {
    if (!target?.stats) return null;

    return typeof target.stats === 'string'
        ? JSON.parse(target.stats)
        : target.stats;
}

function saveStats(target, stats) {
    target.stats = typeof target.stats === 'string'
        ? JSON.stringify(stats)
        : stats;

    return target;
}

function getStat(target, name) {
    return Number(getStats(target)?.[name] ?? 0);
}

function setStat(target, name, value) {
    const stats = getStats(target);
    if (!stats) return target;

    stats[name] = String(value);
    return saveStats(target, stats);
}

function consumeMana(caster, cost) {
    const mana = getStat(caster, 'Magic');

    if (mana < cost) return false;

    setStat(caster, 'Magic', mana - cost);

    return true;
}

// HEAL
function heal(caster, target) {
    const ability = getStat(caster, 'Ability');

    if (!consumeMana(caster, 3)) return false;

    const health = getStat(target, 'Health');
    const maxHealth = getStat(target, 'Max Health');

    setStat(
        target,
        'Health',
        Math.min(health + ability * 2, maxHealth)
    );

    applyEffect(target, buffs.blessing, 'buff');

    return true;
}

// FIREBALL
function fireball(caster, target) {
    const ability = getStat(caster, 'Ability');

    if (!consumeMana(caster, 5)) return false;

    const health = getStat(target, 'Health');

    setStat(target, 'Health', Math.max(0, health - ability * 2));

    applyEffect(target, debuffs.burning, 'debuff');

    return true;
}

// ICE SHARD
function iceShard(caster, target) {
    const ability = getStat(caster, 'Ability');

    if (!consumeMana(caster, 4)) return false;

    const health = getStat(target, 'Health');

    setStat(
        target,
        'Health',
        Math.max(0, health - Math.floor(ability * 1.5))
    );

    applyEffect(target, debuffs.frozen, 'debuff');

    return true;
}

// LIGHTNING BOLT
function lightningBolt(caster, target) {
    const ability = getStat(caster, 'Ability');

    if (!consumeMana(caster, 7)) return false;

    const health = getStat(target, 'Health');

    setStat(target, 'Health', Math.max(0, health - ability * 3));

    applyEffect(target, debuffs.shocked, 'debuff');

    return true;
}

// MANA RESTORE
function manaRestore(caster, target, value = 5) {
    const mana = getStat(target, 'Magic');

    setStat(target, 'Magic', mana + value);

    applyEffect(target, buffs.arcaneBlessing, 'buff');

    return true;
}

// STRENGTH
function strength(caster, target) {
    if (!consumeMana(caster, 5)) return false;

    applyEffect(target, buffs.strength, 'buff');

    return true;
}

// DEFENSE
function defense(caster, target) {
    if (!consumeMana(caster, 5)) return false;

    applyEffect(target, buffs.magicShield, 'buff');

    return true;
}

// WEAKNESS
function weakness(caster, target) {
    if (!consumeMana(caster, 5)) return false;

    applyEffect(target, debuffs.weakness, 'debuff');

    return true;
}

// POISON
function poison(caster, target) {
    const ability = getStat(caster, 'Ability');

    if (!consumeMana(caster, 6)) return false;

    applyEffect(target, {
        ...debuffs.poison,
        value: ability
    }, 'debuff');

    return true;
}

export {
    heal,
    fireball,
    iceShard,
    lightningBolt,
    manaRestore,
    strength,
    defense,
    weakness,
    poison
};
