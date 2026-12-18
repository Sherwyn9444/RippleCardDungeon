
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const activities = {
    drink: () => {
        emits('complete', {
            name: 'Magic Fountain - Drink',
            description: 'Drink the enchanted water of the Magic Fountain to restore 20 HP and cleanse negative status effects.',
            type: 'heal',
            amount: 20,
            additional: ['cleanse'],
        });
    },

    wish: () => {
        const wishes = [
            {
                type: 'gold',
                amount: 100,
                additional: [],
                description: 'Your wish is granted! Receive 100 gold as a gift from the fountain.',
            },
            {
                type: 'heal',
                amount: 50,
                additional: [],
                description: 'The fountain blesses you with renewed vitality, restoring 50 HP.',
            },
            {
                type: 'buff',
                amount: 1,
                additional: ['random_blessing'],
                description: 'A magical blessing is bestowed upon you. Receive one random beneficial buff.',
            },
            {
                type: 'item',
                amount: 1,
                additional: ['random_item'],
                description: 'Your wish manifests into reality! Receive one random item from the fountain.',
            },
        ];

        const reward = wishes[
            Math.floor(Math.random() * wishes.length)
        ];

        emits('complete', {
            name: 'Magic Fountain - Wish',
            ...reward,
        });
    },
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/Fountain.png"
            height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Magic Fountain
        </v-card-title>

        <v-card-text>
            You discovered a mysterious fountain!

            <p class="mt-3">
                Its crystal-clear water glows with magical
                energy. You feel a strange presence inviting
                you to make a wish.
            </p>

            <p class="mt-3">
                What would you like to do?
            </p>

            <v-list>
                <v-list-item
                    title="Drink"
                    subtitle="Restore 20 HP and cleanse negative effects."
                    prepend-icon="mdi-cup-water"
                    @click="activities.drink"
                />

                <v-list-item
                    title="Make a Wish"
                    subtitle="Receive a random blessing, treasure, or reward."
                    prepend-icon="mdi-star-shooting"
                    @click="activities.wish"
                />
            </v-list>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn
                @click="emits('close', {
                    name: 'Magic Fountain - Leave'
                })"
            >
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>
