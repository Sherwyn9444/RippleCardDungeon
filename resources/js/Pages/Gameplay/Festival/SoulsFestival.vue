
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const activities = {
    offering: () => {
        emits('complete', {
            name: 'Souls Festival - Soul Offering',
            description: 'Offer a portion of your life force to the wandering souls. Sacrifice 20 HP in exchange for a mysterious gold reward.',
            type: 'damage',
            amount: 20,
            additional: ['gold_reward'],
        });
    },

    spirits: () => {
        const outcomes = [
            {
                type: 'heal',
                amount: 30,
                additional: [],
                description: 'The spirits grant you a healing blessing, restoring 30 HP.',
            },
            {
                type: 'damage',
                amount: 40,
                additional: ['curse'],
                description: 'A vengeful spirit attacks you, dealing 40 damage and inflicting a curse.',
            },
            {
                type: 'gold',
                amount: 100,
                additional: [],
                description: 'A friendly spirit rewards you with 100 gold.',
            },
            {
                type: 'buff',
                buff: ['soul_power'],
                amount: 5,
                description: 'A benevolent spirit shares its power, granting you Soul Power.',
            },
        ];

        const reward = outcomes[
            Math.floor(Math.random() * outcomes.length)
        ];

        emits('complete', {
            name: 'Souls Festival - Whispering Spirits',
            ...reward,
        });
    },

    lantern: () => {
        emits('complete', {
            name: 'Souls Festival - Cursed Lantern',
            description: 'Light an ancient lantern to awaken forbidden spiritual energy. Gain Soul Power, but become afflicted with a curse.',
            type: 'buff',
            buff: ['soul_power'],
            amount: 6,
            additional: ['curse'],
        });
    },
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/SoulsFestival.png"
            height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Souls Festival
        </v-card-title>

        <v-card-text>
            You discovered a strange festival hidden in the
            darkest corner of the dungeon.

            <p class="mt-3">
                Pale lanterns illuminate the abandoned streets.
                Ghostly figures wander between the stalls,
                whispering in forgotten languages.
            </p>

            <p class="mt-3">
                A hooded figure approaches you and offers a
                mysterious invitation.
            </p>

            <p class="mt-3 font-italic">
                "Come, living one. The dead have prepared
                something special for you..."
            </p>

            <p class="mt-4 font-weight-bold">
                What would you like to do?
            </p>

            <v-list>
                <v-list-item
                    title="Soul Offering"
                    subtitle="Sacrifice 20 HP in exchange for gold."
                    prepend-icon="mdi-heart-broken"
                    @click="activities.offering"
                />

                <v-list-item
                    title="Whispering Spirits"
                    subtitle="Listen to the spirits. Their gifts are unpredictable."
                    prepend-icon="mdi-ghost"
                    @click="activities.spirits"
                />

                <v-list-item
                    title="Cursed Lantern"
                    subtitle="Accept forbidden power, but risk receiving a curse."
                    prepend-icon="mdi-lantern"
                    @click="activities.lantern"
                />
            </v-list>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn
                @click="emits('close', { name: 'Souls Festival - Leave' })"
            >
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>
