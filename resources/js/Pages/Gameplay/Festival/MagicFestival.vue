
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const activities = {
    lottery: () => {
        const gold = Math.floor(Math.random() * 100) + 50;

        emits('complete', {
            name: 'Magic Festival - Magic Lottery',
            description: 'Try your luck in the magical lottery and win a random amount of gold between 50 and 149.',
            type: 'gold',
            amount: gold,
            additional: [],
        });
    },

    blessing: () => {
        emits('complete', {
            name: 'Magic Festival - Arcane Blessing',
            description: 'Receive an ancient arcane blessing that enhances your magical abilities.',
            type: 'buff',
            amount: 1,
            additional: ['magic'],
        });
    },

    fountain: () => {
        emits('complete', {
            name: 'Magic Festival - Arcane Fountain',
            description: 'Drink from the enchanted fountain to restore 30 HP and cleanse negative status effects.',
            type: 'heal',
            amount: 30,
            additional: ['cleanse'],
        });
    },
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/MagicFestival.png"
            height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Magic Festival
        </v-card-title>

        <v-card-text>
            You discovered a magical festival hidden deep
            within the dungeon!

            <p class="mt-3">
                Enchanted lanterns float through the air,
                mysterious merchants sell magical treasures,
                and spellcasters perform extraordinary tricks.
            </p>

            <p class="mt-3 font-weight-bold">
                What would you like to do?
            </p>

            <v-list>
                <v-list-item
                    title="Magic Lottery"
                    subtitle="Try your luck and win some gold."
                    prepend-icon="mdi-ticket-percent"
                    @click="activities.lottery"
                />

                <v-list-item
                    title="Arcane Blessing"
                    subtitle="Receive a blessing that enhances your magic."
                    prepend-icon="mdi-auto-fix"
                    @click="activities.blessing"
                />

                <v-list-item
                    title="Arcane Fountain"
                    subtitle="Drink magical water to restore your health."
                    prepend-icon="mdi-water"
                    @click="activities.fountain"
                />
            </v-list>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn @click="emits('close', { name: 'Magic Festival - Leave' })">
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>
