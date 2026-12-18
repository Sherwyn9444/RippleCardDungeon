
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const activities = {
    fortune: () => {
        const outcomes = [
            {
                type: 'gold',
                amount: 100,
                additional: [],
                description: 'Receive 100 gold coins as a lucky reward.',
            },
            {
                type: 'heal',
                amount: 40,
                additional: [],
                description: 'Restore 40 HP through a blessing of fortune.',
            },
            {
                type: 'damage',
                amount: 20,
                additional: [],
                description: 'Unlucky! Lose 20 HP due to a mysterious misfortune.',
            },
            {
                type: 'item',
                amount: 1,
                additional: ['random_item'],
                description: 'Receive one random item from the festival.',
            },
        ];

        const reward = outcomes[
            Math.floor(Math.random() * outcomes.length)
        ];

        emits('complete', {
            name: 'Fortune Festival - Fortune Draw',
            ...reward,
        });
    },

    wheel: () => {
        const roll = Math.random();

        let reward;

        if (roll < 0.10) {
            reward = {
                type: 'gold',
                amount: 500,
                description: 'Jackpot! Win a massive reward of 500 gold.',
            };
        } else if (roll < 0.35) {
            reward = {
                type: 'gold',
                amount: 150,
                description: 'A lucky spin rewards you with 150 gold.',
            };
        } else if (roll < 0.65) {
            reward = {
                type: 'gold',
                amount: 50,
                description: 'Your spin grants you 50 gold.',
            };
        } else {
            reward = {
                type: 'damage',
                amount: 30,
                description: 'Bad luck! The wheel deals 30 damage to you.',
            };
        }

        emits('complete', {
            name: 'Fortune Festival - Golden Wheel',
            ...reward,
            additional: [],
        });
    },

    charm: () => {
        emits('complete', {
            name: 'Fortune Festival - Lucky Charm',
            type: 'buff',
            amount: 1,
            additional: ['luck'],
            description: 'Receive a lucky charm that grants the Luck buff.',
        });
    },
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/FortuneFestival.png"
            height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Fortune Festival
        </v-card-title>

        <v-card-text>
            You discovered a magnificent festival filled
            with golden decorations and colorful lanterns!

            <p class="mt-3">
                Merchants offer mysterious charms, fortune
                tellers read the fate of visitors, and a giant
                golden wheel attracts a crowd of excited
                adventurers.
            </p>

            <p class="mt-3 font-italic">
                "Fortune favors the bold! Step forward and
                let destiny decide your fate!"
            </p>

            <p class="mt-4 font-weight-bold">
                How would you like to test your fortune?
            </p>

            <v-list>
                <v-list-item
                    title="Fortune Draw"
                    subtitle="Draw a random fortune. It could be a blessing or misfortune."
                    prepend-icon="mdi-cards"
                    @click="activities.fortune"
                />

                <v-list-item
                    title="Golden Wheel"
                    subtitle="Spin the wheel for a chance to win a fortune."
                    prepend-icon="mdi-wheel"
                    @click="activities.wheel"
                />

                <v-list-item
                    title="Lucky Charm"
                    subtitle="Receive a charm that increases your luck."
                    prepend-icon="mdi-clover"
                    @click="activities.charm"
                />
            </v-list>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn
                @click="emits('close', { name: 'Fortune Festival - Leave' })"
            >
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>
