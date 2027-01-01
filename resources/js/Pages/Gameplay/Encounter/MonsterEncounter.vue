<script setup>
import { computed, ref, watch } from 'vue';
import { usePlayerStore } from '@/Stores/player';
import { getRandomEnemy } from '@/Library/Enemy.js';
import Spells from '@/Library/Magics.js';
import Weapons from '@/Library/Weapons.js';

const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const playerStore = usePlayerStore();
const floorLevel = Math.max(1, Number(props.event?.floorNumber) || 1);
const enemy = ref(getRandomEnemy(floorLevel));
const selectedSpellId = ref('');
const equippedWeapon = computed(() => {
    const weapon = playerStore.data?.weapon;
    const weaponId = typeof weapon === 'string' ? weapon : weapon?.id;
    return Weapons[weaponId] ?? null;
});

const playerHealth = computed(() =>
    Number(playerStore.data?.stats?.Health ?? 0)
);
const playerMaxHealth = computed(() =>
    Number(playerStore.data?.stats?.['Max Health'] ?? playerHealth.value)
);
const playerMagic = computed(() =>
    Number(playerStore.data?.stats?.Magic ?? 0)
);
const enemyHealth = ref(enemy.value?.stats.Health ?? 0);
const lastAction = ref('');
const learnedSpells = computed(() => {
    const learnedIds = Array.isArray(playerStore.data?.magics)
        ? playerStore.data.magics.map((magic) =>
            typeof magic === 'string' ? magic : magic?.id
        )
        : [];

    return learnedIds
        .map((id) => Spells[id])
        .filter(Boolean);
});
const selectedSpellData = computed(() =>
    learnedSpells.value.find((spell) => spell.id === selectedSpellId.value) ??
        learnedSpells.value[0] ??
        null
);

watch(learnedSpells, (spells) => {
    if (!spells.some((spell) => spell.id === selectedSpellId.value)) {
        selectedSpellId.value = spells[0]?.id ?? '';
    }
}, { immediate: true });

const randomBetween = (range) => {
    if (!range) return 0;
    return Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
};

const chooseEnemyAttack = () => {
    if (!enemy.value) return null;

    const roll = Math.random();
    let cumulative = 0;

    for (const attack of enemy.value.attacks) {
        cumulative += attack.chance;
        if (roll <= cumulative) return attack;
    }

    return enemy.value.attacks[enemy.value.attacks.length - 1];
};

const finishEncounter = () => {
    const gold = randomBetween(enemy.value.rewards.Gold);
    const xp = randomBetween(enemy.value.rewards.XP);

    emits('complete', {
        name: `${enemy.value.name} Defeated`,
        description: `You defeated the level ${enemy.value.level} ${enemy.value.name} and gained ${gold} gold and ${xp} XP.`,
        type: 'gold',
        amount: gold,
        xp,
    });
};

const enemyTurn = () => {
    if (enemyHealth.value <= 0) {
        finishEncounter();
        return;
    }

    const stats = playerStore.data?.stats ?? {};
    const attack = chooseEnemyAttack();
    const incoming = Math.max(
        1,
        Math.round(enemy.value.stats.Damage * attack.damage)
    );

    stats.Health = Math.max(0, Number(stats.Health ?? 0) - incoming);
    playerStore.updatePlayer(playerStore.data);
    lastAction.value += ` ${enemy.value.name} used ${attack.name} for ${incoming} damage.`;
};

const attackEnemy = () => {
    if (!enemy.value || enemyHealth.value <= 0 || playerHealth.value <= 0) return;

    const stats = playerStore.data?.stats ?? {};
    const weaponDamage = Number(equippedWeapon.value?.damage ?? 1);
    const damage = Math.max(
        1,
        Number(stats.Damage ?? 1) * weaponDamage - enemy.value.stats.Defense
    );
    const isCritical = Math.random() * 100 < Number(stats['Critical Chance'] ?? 0);
    const criticalDamage = isCritical
        ? damage * Number(stats['Critical Value'] ?? 2)
        : damage;
    const modifiedDamage = equippedWeapon.value?.onDamage(
        playerStore.data,
        criticalDamage
    ) ?? criticalDamage;
    const dealt = Math.max(1, Number(modifiedDamage) || 0);

    enemyHealth.value = Math.max(0, enemyHealth.value - dealt);
    playerStore.updatePlayer(playerStore.data);
    lastAction.value = isCritical
        ? `Critical hit! You dealt ${dealt} damage.`
        : `You dealt ${dealt} damage.`;
    enemyTurn();
};

const castSpell = () => {
    if (
        !enemy.value ||
        !selectedSpellData.value ||
        enemyHealth.value <= 0 ||
        playerHealth.value <= 0 ||
        playerMagic.value < selectedSpellData.value.manaCost
    ) return;

    const previousHealth = enemyHealth.value;
    const castSucceeded = selectedSpellData.value.onCast(enemy.value, playerStore.data);
    if (!castSucceeded) return;

    enemyHealth.value = Number(enemy.value.stats.Health) || 0;
    const damage = previousHealth - enemyHealth.value;
    playerStore.updatePlayer(playerStore.data);
    lastAction.value = damage > 0
        ? `${selectedSpellData.value.name} dealt ${damage} damage.`
        : `${selectedSpellData.value.name} was cast.`;
    enemyTurn();
};
</script>

<template>
    <v-card v-if="enemy">
        <v-card-title class="text-h5 d-flex align-center justify-space-between px-6 pt-5">
            <span>Monster Encounter</span>
            <div class="d-flex ga-2">
                <v-chip color="primary" size="small">Level {{ enemy.level }}</v-chip>
                <v-chip :color="enemy.rarity === 'epic' ? 'purple' : enemy.rarity === 'rare' ? 'orange' : 'primary'" size="small">
                    {{ enemy.rarity }}
                </v-chip>
            </div>
        </v-card-title>

        <v-card-text>
            <v-row align="center">
                <v-col cols="12" md="5">
                    <v-img
                        :src="enemy.image"
                        height="260"
                        contain
                        class="enemy-image"
                    />
                </v-col>

                <v-col cols="12" md="7">
                    <div class="text-h5 font-weight-bold">{{ enemy.name }}</div>
                    <div class="text-body-2 text-medium-emphasis mt-1 mb-4">
                        {{ enemy.description }}
                    </div>
                    <div class="text-caption text-medium-emphasis mb-4">
                        Dungeon Floor {{ floorLevel }}
                    </div>

                    <div class="d-flex justify-space-between mb-1">
                        <span class="font-weight-bold">Enemy Health</span>
                        <span>{{ enemyHealth }} / {{ enemy.stats.MaxHealth }}</span>
                    </div>
                    <v-progress-linear
                        :model-value="enemy.stats.MaxHealth ? enemyHealth / enemy.stats.MaxHealth * 100 : 0"
                        color="red"
                        height="12"
                        rounded
                    />

                    <div class="d-flex justify-space-between mt-4 mb-1">
                        <span class="font-weight-bold">Your Health</span>
                        <span>{{ playerHealth }} / {{ playerMaxHealth }}</span>
                    </div>
                    <v-progress-linear
                        :model-value="playerMaxHealth ? playerHealth / playerMaxHealth * 100 : 0"
                        color="green"
                        height="12"
                        rounded
                    />

                    <v-alert
                        v-if="lastAction"
                        class="mt-4"
                        type="info"
                        variant="tonal"
                        density="compact"
                    >
                        {{ lastAction }}
                    </v-alert>
                </v-col>
            </v-row>
        </v-card-text>

        <v-card-actions class="px-6 pb-5">
            <v-btn
                color="red"
                size="large"
                prepend-icon="mdi-sword-cross"
                :disabled="enemyHealth <= 0 || playerHealth <= 0"
                @click="attackEnemy"
            >
                Attack
            </v-btn>
            <template v-if="learnedSpells.length">
                <v-select
                    v-model="selectedSpellId"
                    :items="learnedSpells"
                    item-title="name"
                    item-value="id"
                    label="Magic"
                    variant="outlined"
                    density="compact"
                    hide-details
                    class="spell-select"
                    :disabled="enemyHealth <= 0 || playerHealth <= 0"
                />
                <v-btn
                    color="deep-purple"
                    prepend-icon="mdi-auto-fix"
                    :disabled="enemyHealth <= 0 || playerHealth <= 0 || playerMagic < selectedSpellData.manaCost"
                    @click="castSpell"
                >
                    Cast ({{ selectedSpellData.manaCost }} mana)
                </v-btn>
            </template>
            <span v-else class="text-caption text-medium-emphasis">
                No magic learned
            </span>
            <span class="text-caption text-medium-emphasis">{{ playerMagic }} mana</span>
            <v-spacer />
            <v-btn
                variant="text"
                @click="emits('close', { name: `${enemy.name} - Flee` })"
            >
                Flee
            </v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>
.spell-select {
    max-width: 180px;
}
</style>
