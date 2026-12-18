
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const activities = {
    prayer: () => {
        emits('complete', {
            name: 'Goddess Festival - Divine Prayer',
            description: 'Offer a prayer to the goddess and receive her divine blessing. Restore 50 HP and cleanse negative effects.',
            type: 'heal',
            amount: 50,
            additional: ['cleanse'],
        });
    },

    protection: () => {
        emits('complete', {
            name: 'Goddess Festival - Divine Protection',
            description: 'Seek the goddess’s protection and receive a divine defensive blessing that strengthens your defenses.',
            type: 'buff',
            amount: 1,
            additional: ['defense'],
        });
    },

    offering: () => {
        emits('complete', {
            name: 'Goddess Festival - Sacred Offering',
            description: 'Present a sacred offering to the goddess in hopes of receiving her favor. Gain one random divine blessing.',
            type: 'buff',
            amount: 1,
            additional: ['random_blessing'],
        });
    },
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/GoddessFestival.png"
            height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Goddess Festival
        </v-card-title>

        <v-card-text>
            You discovered a sacred festival dedicated to
            the Goddess!

            <p class="mt-3">
                Beautiful white flowers decorate the temple.
                Golden lights illuminate the sacred grounds,
                while devotees offer prayers and gifts to
                their beloved Goddess.
            </p>

            <p class="mt-3 font-weight-bold">
                What blessing do you seek?
            </p>

            <v-list>
                <v-list-item
                    title="Divine Prayer"
                    subtitle="Pray to the Goddess and restore your health."
                    prepend-icon="mdi-hands-pray"
                    @click="activities.prayer"
                />

                <v-list-item
                    title="Divine Protection"
                    subtitle="Receive a blessing that strengthens your defense."
                    prepend-icon="mdi-shield-star"
                    @click="activities.protection"
                />

                <v-list-item
                    title="Sacred Offering"
                    subtitle="Offer a prayer and receive a mysterious blessing."
                    prepend-icon="mdi-candle"
                    @click="activities.offering"
                />
            </v-list>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn @click="emits('close', { name: 'Goddess Festival - Leave' })">
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>
