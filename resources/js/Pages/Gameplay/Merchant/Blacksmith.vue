<script setup>
import { computed, ref, watch } from 'vue';
import { usePlayerStore } from '@/Stores/player';
import Weapons from '@/Library/Weapons';

const props = defineProps({
    event: {
        type: Object,
        default: null,
    },
});

const emits = defineEmits(['close', 'complete']);
const playerStore = usePlayerStore();
const rarityColors = {
    common: 'grey',
    uncommon: 'green',
    rare: 'blue',
    legendary: 'amber-darken-2',
};

const shuffle = (weapons) => {
    const shuffled = [...weapons];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }

    return shuffled;
};

const getRarityWeights = (floorLevel) => {
    if (floorLevel >= 10) {
        return { common: 5, uncommon: 25, rare: 40, legendary: 30 };
    }

    if (floorLevel >= 6) {
        return { common: 15, uncommon: 35, rare: 35, legendary: 15 };
    }

    if (floorLevel >= 3) {
        return { common: 35, uncommon: 45, rare: 20, legendary: 0 };
    }

    return { common: 60, uncommon: 40, rare: 0, legendary: 0 };
};

const pickByRarity = (weapons, weights) => {
    const rarities = Object.entries(weights)
        .filter(([rarity, weight]) => weight > 0 && weapons.some(weapon => weapon.rarity === rarity));
    const totalWeight = rarities.reduce((total, [, weight]) => total + weight, 0);
    let roll = Math.random() * totalWeight;

    for (const [rarity, weight] of rarities) {
        roll -= weight;

        if (roll < 0) {
            const candidates = weapons.filter(weapon => weapon.rarity === rarity);
            return shuffle(candidates)[0];
        }
    }

    return shuffle(weapons)[0];
};

const getOffers = (floorNumber) => {
    const weapons = Object.values(Weapons);
    const weights = getRarityWeights(Math.max(1, Number(floorNumber) || 1));
    const commonWeapons = weapons.filter(weapon => weapon.rarity === 'common');
    const floorOffers = commonWeapons.length
        ? [shuffle(commonWeapons)[0]]
        : [];

    while (floorOffers.length < 3) {
        const remaining = weapons.filter(weapon => !floorOffers.includes(weapon));
        const weapon = pickByRarity(remaining, weights) || shuffle(remaining)[0];

        if (!weapon) break;
        floorOffers.push(weapon);
    }

    const randomOffers = shuffle(
        weapons.filter(weapon => !floorOffers.includes(weapon))
    ).slice(0, 2);
    return [...floorOffers, ...randomOffers];
};

const offers = ref([]);
watch(
    [() => props.event, () => props.event?.floorNumber],
    () => {
        offers.value = getOffers(props.event?.floorNumber);
    },
    { immediate: true }
);
const gold = computed(() => Number(playerStore.data?.stats?.Gold) || 0);
const equippedWeaponId = computed(() => {
    const weapon = playerStore.data?.weapon;
    return typeof weapon === 'string' ? weapon : weapon?.id;
});

const purchase = (weapon) => {
    if (gold.value < weapon.price) return;

    emits('complete', {
        name: `Blacksmith - ${weapon.name}`,
        description: `You bought and equipped the ${weapon.name} for ${weapon.price} gold.`,
        type: 'weapon',
        weapon: weapon.id,
    });
};
</script>

<template>
    <v-card>
        <v-card-title class="text-h5 d-flex align-center justify-space-between px-6 pt-5">
            <span>Blacksmith</span>
            <v-chip color="amber-darken-2" prepend-icon="mdi-gold">
                {{ gold }} Gold
            </v-chip>
        </v-card-title>

        <v-card-text>
            <p class="mb-4">
                Browse the blacksmith's weapons. Buying one equips it immediately and replaces your current weapon.
            </p>

            <v-row>
                <v-col
                    v-for="weapon in offers"
                    :key="weapon.id"
                    cols="12"
                    sm="6"
                >
                    <v-card variant="outlined" class="h-100">
                        <v-card-item>
                            <template #prepend>
                                <v-avatar color="surface-variant">
                                    <v-icon icon="mdi-sword" />
                                </v-avatar>
                            </template>
                            <v-card-title>{{ weapon.name }}</v-card-title>
                            <v-card-subtitle>
                                <v-chip
                                    size="x-small"
                                    :color="rarityColors[weapon.rarity] || 'grey'"
                                    class="text-capitalize"
                                >
                                    {{ weapon.rarity }}
                                </v-chip>
                            </v-card-subtitle>
                        </v-card-item>

                        <v-card-text class="pt-0">
                            <div>{{ weapon.description }}</div>
                            <div class="mt-2 text-body-2">
                                Damage: <strong>{{ weapon.damage }}</strong>
                            </div>
                        </v-card-text>

                        <v-card-actions class="px-4 pb-4">
                            <v-btn
                                v-if="equippedWeaponId === weapon.id"
                                disabled
                                variant="tonal"
                                block
                            >
                                Equipped
                            </v-btn>
                            <v-btn
                                v-else
                                color="primary"
                                variant="tonal"
                                :disabled="gold < weapon.price"
                                block
                                @click="purchase(weapon)"
                            >
                                Buy for {{ weapon.price }} Gold
                            </v-btn>
                        </v-card-actions>
                    </v-card>
                </v-col>
            </v-row>
        </v-card-text>

        <v-card-actions class="px-6 pb-5">
            <v-spacer />
            <v-btn
                variant="text"
                @click="emits('close', { name: 'Blacksmith - Leave' })"
            >
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>