
import { usePlayerStore } from '@/Stores/player';

const playerStore = usePlayerStore();
const target = playerStore.data;

const Effects = {
    luck: {
        id: 'luck',
        name: 'Luck',
        description: 'Increases your Luck, improving your chances of finding valuable rewards.',
        icon: 'clover',
        stat: 'Luck',
        value: 25,
        duration: 2,

        onStart: () => {target.stats['Luck'] += 25;},
        onEnd: () => {target.stats['Luck'] -= 25;},
        onTick: null,
        onRemove: () => {target.stats['Luck'] -= 25;},
    },

    defense: {
        id: 'defense',
        name: 'Defense',
        description: 'Grants additional blocking power, allowing you to withstand incoming attacks.',
        icon: 'shield',
        stat: 'Block',
        value: '25x5',
        duration: 3,

        onStart: () => {target.stats['Block Chance'] += 25; target.stats['Block Value'] += 5;},
        onEnd: () => {target.stats['Block Chance'] -= 25; target.stats['Block Value'] -= 5;},
        onTick: null,
        onRemove: () => {target.stats['Block Chance'] -= 25; target.stats['Block Value'] -= 5;},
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

        onTick: () => {
            target.stats['Magic'] = Math.min(Number(target.stats['Max Magic']) || 0, (Number(target.stats['Magic']) || 0) + 3);
        },

        onRemove: null,
    },
};

export default Effects;
