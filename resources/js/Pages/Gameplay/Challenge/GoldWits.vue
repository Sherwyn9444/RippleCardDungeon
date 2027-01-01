<script setup>
import { ref } from 'vue';
import questions from '@/Library/Questions.js';

const emits = defineEmits(['close', 'complete']);
const question = questions[Math.floor(Math.random() * questions.length)];
const selectedAnswer = ref(null);

const shuffle = (values) => {
    const shuffled = [...values];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }

    return shuffled;
};

const answers = shuffle(question.answers);

const submitAnswer = () => {
    if (!selectedAnswer.value) return;

    const isCorrect = selectedAnswer.value === question.correct_answer;

    emits('complete', {
        name: `Gold Wits - ${question.name}`,
        description: isCorrect
            ? `Correct! You earned 10 gold. ${question.explanation}`
            : 'That answer was incorrect. No gold was awarded.',
        ...(isCorrect ? { type: 'gold', amount: 10 } : {}),
    });
};
</script>

<template>
    <v-card>
        <v-card-title class="text-h5 d-flex align-center justify-space-between px-6 pt-5">
            <span><b>{{ question.name }}</b> (Gold Wits)</span>
            <v-chip size="small" color="primary" class="text-capitalize">
                {{ question.difficulty }}
            </v-chip>
        </v-card-title>

        <v-card-text>
            <div class="text-h6 mb-4">{{ question.question }}</div>
            <v-radio-group v-model="selectedAnswer">
                <v-radio
                    v-for="answer in answers"
                    :key="answer"
                    :label="answer"
                    :value="answer"
                />
            </v-radio-group>
        </v-card-text>

        <v-card-actions class="px-6 pb-5">
            <v-btn
                variant="text"
                @click="emits('close', { name: 'Gold Wits - Leave' })"
            >
                Leave
            </v-btn>
            <v-spacer />
            <v-btn
                color="primary"
                :disabled="!selectedAnswer"
                @click="submitAnswer"
            >
                Submit Answer
            </v-btn>
        </v-card-actions>
    </v-card>
</template>