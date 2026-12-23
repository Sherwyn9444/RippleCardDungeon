
import { usePlayerStore } from '@/Stores/player';

const playerStore = usePlayerStore();
const target = playerStore.data;

const Items = {
    golden_apple: {
        id: 'golden_apple',
        name: 'Golden Apple',
        description: 'A rare golden apple blessed by the harvest. Restores 50 HP.',
        image: 'Assets/Items/GoldenApple.png',
        type: 'consumable',
        tags: ['food', 'rare'],
        use: 1,

        onEquip: null,
        onUnequip: null,
        onUse: () => {
            target.stats['Health'] = Math.min(
                Number(target.stats['Max Health']) || 0,
                (Number(target.stats['Health']) || 0) + 50
            );
        },
        onSell: null,
        onHealthChange: null,
        onManaChange: null,
        onAttack: null,
        onMagic: null,
    },

    iron_sword: {
        id: 'iron_sword',
        name: 'Iron Sword',
        description: 'A reliable sword that increases attack power. +5 Damage',
        image: 'Assets/Items/IronSword.png',
        type: 'permanent',
        tags: ['weapon', 'melee', 'common'],
        use: 100,

        onEquip: () => {
            target.stats['Damage'] = (Number(target.stats['Damage']) || 0) + 5;
        },
        onUnequip: () => {
            target.stats['Damage'] = (Number(target.stats['Damage']) || 0) - 5;
        },
        onUse: null,
        onSell: null,
        onHealthChange: null,
        onManaChange: null,
        onAttack: null,
        onMagic: null,
    },

    vampire_ring: {
        id: 'vampire_ring',
        name: 'Vampire Ring',
        description: 'Steals life from enemies when attacking. Grants 15% lifesteal.',
        image: 'Assets/Items/VampireRing.png',
        type: 'artifact',
        tags: ['accessory', 'magic', 'rare'],
        use: 100,

        onEquip: null,
        onUnequip: null,
        onUse: null,
        onSell: null,
        onHealthChange: null,
        onManaChange: null,

        onAttack: (damage) => {
            target.stats['Health'] = Math.min(
                Number(target.stats['Max Health']) || 0,
                (Number(target.stats['Health']) || 0) + Math.floor(Number(damage) * 0.15)
            );
        },

        onMagic: null,
    },

    mana_crystal: {
        id: 'mana_crystal',
        name: 'Mana Crystal',
        description: 'A glowing crystal that restores 40 mana.',
        image: 'Assets/Items/ManaCrystal.png',
        type: 'consumable',
        tags: ['magic', 'uncommon'],
        use: 1,

        onEquip: null,
        onUnequip: null,
        onUse: () => {
            target.stats['Mana'] = Math.min(
                Number(target.stats['Max Mana']) || 0,
                (Number(target.stats['Mana']) || 0) + 40
            );
        },
        onSell: null,
        onHealthChange: null,
        onManaChange: null,
        onAttack: null,
        onMagic: null,
    },
};

export default Items;
