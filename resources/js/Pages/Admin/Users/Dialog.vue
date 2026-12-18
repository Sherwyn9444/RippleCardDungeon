
<script setup>
import { computed } from 'vue';

const props = defineProps({
    show: Boolean,
    form: Object,
});

const emit = defineEmits(['add', 'close']);

const isEdit = computed(() => !!props.form.id);
</script>

<template>
    <v-dialog
        :model-value="show"
        max-width="500"
        persistent
        @update:model-value="!$event && emit('close')"
    >
        <v-card rounded="lg">

            <v-card-title class="d-flex justify-space-between align-center pa-5">
                <div>
                    <div class="text-h6 font-weight-bold">
                        {{ isEdit ? 'Edit User' : 'Create User' }}
                    </div>

                    <div class="text-caption text-grey">
                        {{ isEdit ? 'Update user information' : 'Add a new system user' }}
                    </div>
                </div>

                <v-btn
                    icon="mdi-close"
                    variant="text"
                    @click="emit('close')"
                />
            </v-card-title>

            <v-divider />

            <v-card-text class="pa-5">

                <v-text-field
                    v-model="form.name"
                    label="Full Name"
                    placeholder="Enter full name"
                    prepend-inner-icon="mdi-account"
                    variant="outlined"
                    density="comfortable"
                    required
                />

                <v-text-field
                    v-model="form.email"
                    label="Email Address"
                    placeholder="Enter email address"
                    prepend-inner-icon="mdi-email"
                    variant="outlined"
                    density="comfortable"
                    type="email"
                    required
                />

                <v-text-field
                    v-model="form.password"
                    label="Password"
                    placeholder="Enter password"
                    prepend-inner-icon="mdi-lock"
                    variant="outlined"
                    density="comfortable"
                    type="password"
                    :hint="isEdit ? 'Leave blank to keep the current password.' : 'Minimum 8 characters.'"
                    persistent-hint
                    :required="!isEdit"
                />

                <!-- Admin Access -->
                <v-card
                    variant="tonal"
                    color="primary"
                    rounded="lg"
                    class="pa-3 mb-4"
                >
                    <div class="d-flex justify-space-between align-center">

                        <div>
                            <div class="font-weight-bold">
                                Administrator Access
                            </div>

                            <div class="text-caption text-grey">
                                Grant this user administrator privileges.
                            </div>
                        </div>

                        <v-switch
                            v-model="form.is_admin"
                            color="primary"
                            hide-details
                            inset
                        />

                    </div>
                </v-card>

            </v-card-text>

            <v-divider />

            <v-card-actions class="pa-5">
                <v-spacer />

                <v-btn
                    variant="text"
                    @click="emit('close')"
                >
                    Cancel
                </v-btn>

                <v-btn
                    color="primary"
                    prepend-icon="mdi-content-save"
                    @click="emit('add')"
                >
                    {{ isEdit ? 'Update User' : 'Create User' }}
                </v-btn>
            </v-card-actions>

        </v-card>
    </v-dialog>
</template>
