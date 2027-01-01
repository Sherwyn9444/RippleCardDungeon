const Weapons = {
    blunt_axe: {
        id: 'blunt_axe',
        name: 'Blunt Axe',
        description: 'A heavy, worn axe that deals reliable physical damage.',
        damage: 5,
        price: 30,
        rarity: 'common',
        type: 'axe',
        onDamage: (target, damage) => damage,
        onEquip: (player) => {},
    },

    iron_sword: {
        id: 'iron_sword',
        name: 'Iron Sword',
        description: 'A balanced sword forged for dependable combat.',
        damage: 7,
        price: 30,
        rarity: 'common',
        type: 'sword',
        onDamage: (target, damage) => damage,
        onEquip: (player) => {},
    },

    hunters_bow: {
        id: 'hunters_bow',
        name: "Hunter's Bow",
        description: 'A well-made bow that rewards careful attacks.',
        damage: 6,
        price: 60,
        rarity: 'uncommon',
        type: 'bow',
        onDamage: (target, damage) => damage,
        onEquip: (player) => {},
    },

    silver_dagger: {
        id: 'silver_dagger',
        name: 'Silver Dagger',
        description: 'A quick silver blade that pierces lightly armored foes.',
        damage: 8,
        price: 60,
        rarity: 'uncommon',
        type: 'dagger',
        onDamage: (target, damage) => damage,
        onEquip: (player) => {},
    },

    ember_spear: {
        id: 'ember_spear',
        name: 'Ember Spear',
        description: 'A fiery spear that adds 3 bonus damage on every hit.',
        damage: 10,
        price: 120,
        rarity: 'rare',
        type: 'spear',
        onDamage: (target, damage) => damage + 3,
        onEquip: (player) => {},
    },

    soul_reaver: {
        id: 'soul_reaver',
        name: 'Soul Reaver',
        description: 'A cursed greatsword that restores 20 percent of damage dealt.',
        damage: 12,
        price: 120,
        rarity: 'rare',
        type: 'greatsword',
        onDamage: (target, damage) => {
            if (target?.stats) {
                target.stats.Health = Math.max(
                    0,
                    Math.min(
                        Number(target.stats['Max Health']) || Number(target.stats.Health) || 0,
                        (Number(target.stats.Health) || 0) + Math.floor(damage * 0.2)
                    )
                );
            }
            return damage;
        },
        onEquip: (player) => {},
    },

    dragonblade: {
        id: 'dragonblade',
        name: 'Dragonblade',
        description: 'A legendary blade radiating destructive dragonfire.',
        damage: 18,
        price: 250,
        rarity: 'legendary',
        type: 'sword',
        onDamage: (target, damage) => damage + 5,
        onEquip: (player) => {},
    },
};

export default Weapons;