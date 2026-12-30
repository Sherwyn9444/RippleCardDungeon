const Enemy = {
    carnivorous_plant: {
        id: 'carnivorous_plant',
        name: 'Carnivorous Plant',
        description: 'A patient woodland horror that lashes out with thorn-covered vines.',
        image: '/Enemy/Carnivorious Plant.png',
        rarity: 'common',
        tier: 1,
        stats: {
            Health: 16,
            MaxHealth: 16,
            Damage: 4,
            Speed: 3,
            Defense: 1,
        },
        rewards: {
            Gold: [4, 8],
            XP: [8, 12],
        },
        attacks: [
            { name: 'Vine Lash', damage: 1, chance: 0.6 },
            { name: 'Thorn Snap', damage: 1.25, chance: 0.4 },
        ],
    },

    demon_imp: {
        id: 'demon_imp',
        name: 'Demon Imp',
        description: 'A quick, spiteful fiend that strikes with claws and cruel timing.',
        image: '/Enemy/Demon Imp.png',
        rarity: 'common',
        tier: 1,
        stats: {
            Health: 14,
            MaxHealth: 14,
            Damage: 5,
            Speed: 7,
            Defense: 1,
        },
        rewards: {
            Gold: [5, 10],
            XP: [9, 14],
        },
        attacks: [
            { name: 'Claw Swipe', damage: 1, chance: 0.65 },
            { name: 'Infernal Poke', damage: 1.35, chance: 0.35 },
        ],
    },

    demon_wolf: {
        id: 'demon_wolf',
        name: 'Demon Wolf',
        description: 'A relentless predator with blackened fur and burning eyes.',
        image: '/Enemy/Demon Wolf.png',
        rarity: 'uncommon',
        tier: 2,
        stats: {
            Health: 24,
            MaxHealth: 24,
            Damage: 7,
            Speed: 8,
            Defense: 2,
        },
        rewards: {
            Gold: [8, 14],
            XP: [14, 20],
        },
        attacks: [
            { name: 'Hellfang Bite', damage: 1.1, chance: 0.7 },
            { name: 'Shadow Pounce', damage: 1.4, chance: 0.3 },
        ],
    },

    evil_eye: {
        id: 'evil_eye',
        name: 'Evil Eye',
        description: 'A floating cursed orb whose gaze drains resolve and flesh alike.',
        image: '/Enemy/Evil Eye.png',
        rarity: 'uncommon',
        tier: 2,
        stats: {
            Health: 20,
            MaxHealth: 20,
            Damage: 8,
            Speed: 5,
            Defense: 3,
        },
        rewards: {
            Gold: [9, 16],
            XP: [16, 22],
        },
        attacks: [
            { name: 'Hex Beam', damage: 1, chance: 0.55 },
            { name: 'Petrifying Gaze', damage: 1.3, chance: 0.45 },
        ],
    },

    goblin_assassin: {
        id: 'goblin_assassin',
        name: 'Goblin Assassin',
        description: 'A nimble dungeon killer that favors ambushes and precise strikes.',
        image: '/Enemy/Goblin Assassin.png',
        rarity: 'uncommon',
        tier: 2,
        stats: {
            Health: 22,
            MaxHealth: 22,
            Damage: 9,
            Speed: 10,
            Defense: 2,
        },
        rewards: {
            Gold: [10, 18],
            XP: [18, 24],
        },
        attacks: [
            { name: 'Hidden Blade', damage: 1.15, chance: 0.6 },
            { name: 'Ambush Strike', damage: 1.5, chance: 0.4 },
        ],
    },

    lava_arachnid: {
        id: 'lava_arachnid',
        name: 'Lava Arachnid',
        description: 'A molten arachnid that scorches anything caught in its eight-legged charge.',
        image: '/Enemy/Lava Arachnid.png',
        rarity: 'rare',
        tier: 3,
        stats: {
            Health: 34,
            MaxHealth: 34,
            Damage: 11,
            Speed: 7,
            Defense: 4,
        },
        rewards: {
            Gold: [16, 26],
            XP: [24, 32],
        },
        attacks: [
            { name: 'Molten Bite', damage: 1.1, chance: 0.65 },
            { name: 'Lava Spit', damage: 1.45, chance: 0.35 },
        ],
    },

    lich: {
        id: 'lich',
        name: 'Lich',
        description: 'An ancient sorcerer bound beyond death, wielding frost and forbidden magic.',
        image: '/Enemy/Lich.png',
        rarity: 'epic',
        tier: 4,
        stats: {
            Health: 46,
            MaxHealth: 46,
            Damage: 14,
            Speed: 6,
            Defense: 6,
        },
        rewards: {
            Gold: [24, 40],
            XP: [36, 48],
        },
        attacks: [
            { name: 'Soul Bolt', damage: 1.15, chance: 0.55 },
            { name: 'Death Touch', damage: 1.55, chance: 0.45 },
        ],
    },

    purple_slime: {
        id: 'purple_slime',
        name: 'Purple Slime',
        description: 'A strangely resilient dungeon slime charged with unstable magic.',
        image: '/Enemy/Purple Slime.png',
        rarity: 'common',
        tier: 1,
        stats: {
            Health: 18,
            MaxHealth: 18,
            Damage: 4,
            Speed: 2,
            Defense: 3,
        },
        rewards: {
            Gold: [4, 9],
            XP: [7, 13],
        },
        attacks: [
            { name: 'Slime Tackle', damage: 1, chance: 0.7 },
            { name: 'Arcane Splatter', damage: 1.25, chance: 0.3 },
        ],
    },
};

export const Enemies = Enemy;

export function createEnemy(enemyId, level = Enemy[enemyId]?.tier ?? 1) {
    const template = Enemy[enemyId];

    if (!template) return null;

    const enemyLevel = Math.max(template.tier, Math.floor(Number(level) || 1));
    const bonusLevels = enemyLevel - template.tier;
    const maxHealth = Math.round(template.stats.MaxHealth * (1 + bonusLevels * 0.2));

    return {
        ...template,
        level: enemyLevel,
        stats: {
            ...template.stats,
            Health: maxHealth,
            MaxHealth: maxHealth,
            Damage: Math.round(template.stats.Damage * (1 + bonusLevels * 0.12)),
            Defense: template.stats.Defense + Math.floor(bonusLevels / 3),
        },
        rewards: {
            Gold: template.rewards.Gold.map((reward) =>
                Math.round(reward * (1 + bonusLevels * 0.15))
            ),
            XP: template.rewards.XP.map((reward) =>
                Math.round(reward * (1 + bonusLevels * 0.15))
            ),
        },
        attacks: template.attacks.map((attack) => ({ ...attack })),
    };
}

export function getEnemiesByTier(maxTier = Infinity) {
    return Object.values(Enemy).filter((enemy) => enemy.tier <= maxTier);
}

export function getRandomEnemy(floorLevel = 1) {
    const level = Math.max(1, Math.floor(Number(floorLevel) || 1));
    const maxTier = Math.min(4, level);
    const available = getEnemiesByTier(maxTier);
    if (!available.length) return null;

    return createEnemy(
        available[Math.floor(Math.random() * available.length)].id,
        level
    );
}

export default Enemy;