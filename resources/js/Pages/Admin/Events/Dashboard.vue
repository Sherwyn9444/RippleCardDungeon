
<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head } from '@inertiajs/vue3';
import { computed, ref } from 'vue';
import axios from 'axios';
import Dialog from './Dialog.vue';

const dialogShow = ref(false);

const dialogForm = ref({
    id: null,
    name: '',
    type: '',
    description: '',
});

const search = ref('');
const loading = ref(false);

const events = ref([]);

const dataHeaders = [
    {
        title: '#',
        key: 'id',
        width: '80px',
    },
    {
        title: 'Name',
        key: 'name',
        minWidth: '200px',
    },
    {
        title: 'Type',
        key: 'type',
        width: '180px',
    },
    {
        title: 'Description',
        key: 'description',
    },
    {
        title: 'Actions',
        key: 'actions',
        align: 'end',
        sortable: false,
        width: '120px',
    },
];

const fetchEvents = async () => {
    loading.value = true;

    try {
        const response = await axios.get('/events');
        events.value = response.data.data ?? response.data;
    } catch (err) {
        toast.fire({
            icon: 'error',
            title: 'Failed to fetch events',
            text: err.response?.data?.message ?? err.message,
        });
    } finally {
        loading.value = false;
    }
};

const newDialog = () => {
    dialogForm.value = {
        id: null,
        name: '',
        type: '',
        description: '',
    };

    dialogShow.value = true;
};

const openDialog = (data) => {
    dialogForm.value = { ...data };
    dialogShow.value = true;
};

const addData = async () => {
    try {
        loading.value = true;

        const isEdit = !!dialogForm.value.id;
        const id = dialogForm.value.id;

        let response;

        if (isEdit) {
            response = await axios.put(
                `/events/${id}`,
                dialogForm.value
            );

            const index = events.value.findIndex(
                item => item.id == id
            );

            if (index !== -1) {
                events.value[index] = response.data.data ?? response.data;
            }

            toast.fire({
                icon: 'success',
                title: 'Event updated successfully',
            });

        } else {
            response = await axios.post(
                '/events',
                dialogForm.value
            );

            events.value.push(
                response.data.data ?? response.data
            );

            toast.fire({
                icon: 'success',
                title: 'Event added successfully',
            });
        }

        dialogShow.value = false;

    } catch (err) {
        toast.fire({
            icon: 'error',
            title: 'Something went wrong',
            text: err.response?.data?.message ?? err.message,
        });

        console.error(err.response?.data ?? err);

    } finally {
        loading.value = false;
    }
};

const deleteData = async (id) => {
    const result = await Swal.fire({
        title: 'Are you sure?',
        text: 'You won\'t be able to revert this!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel',
    });

    if (!result.isConfirmed) return;

    try {
        loading.value = true;

        await axios.delete(`/events/${id}`);

        events.value = events.value.filter(
            item => item.id != id
        );

        toast.fire({
            icon: 'success',
            title: 'Event deleted successfully',
        });

    } catch (err) {
        toast.fire({
            icon: 'error',
            title: 'Something went wrong',
            text: err.response?.data?.message ?? err.message,
        });

        console.error(err);

    } finally {
        loading.value = false;
    }
};

const sortedData = computed(() => {
    return [...events.value].sort(
        (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
    );
});

fetchEvents();
</script>

<template>
    <Head title="Events" />

    <AuthenticatedLayout title="Events">
        <div class="mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div class="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900">

                    <div class="d-flex justify-space-between align-center ga-5 mb-3">
                        <v-text-field
                            v-model="search"
                            label="Search Events"
                            prepend-inner-icon="mdi-magnify"
                            variant="outlined"
                            density="compact"
                            hide-details
                        />

                        <v-btn
                            prepend-icon="mdi-plus"
                            color="primary"
                            @click="newDialog"
                        >
                            Add New
                        </v-btn>
                    </div>

                    <v-card rounded="lg" elevation="2" class="overflow-hidden">
                        <v-data-table
                            :headers="dataHeaders"
                            :items="sortedData"
                            :loading="loading"
                            :search="search"
                            hover
                            class="item-table"
                        >
                            <template #item.type="{ item }">
                                <v-chip
                                    size="small"
                                    color="primary"
                                    variant="tonal"
                                >
                                    {{ item.type }}
                                </v-chip>
                            </template>

                            <template #item.description="{ item }">
                                <div
                                    class="text-truncate"
                                    style="max-width: 350px"
                                >
                                    {{ item.description || '-' }}
                                </div>
                            </template>

                            <template #item.actions="{ item }">
                                <div class="d-flex justify-end ga-2">
                                    <v-btn
                                        icon
                                        size="small"
                                        color="primary"
                                        variant="tonal"
                                        @click="openDialog(item)"
                                    >
                                        <v-icon>mdi-pencil</v-icon>

                                        <v-tooltip activator="parent" location="top">
                                            Edit Event
                                        </v-tooltip>
                                    </v-btn>

                                    <v-btn
                                        icon
                                        size="small"
                                        color="error"
                                        variant="tonal"
                                        @click="deleteData(item.id)"
                                    >
                                        <v-icon>mdi-delete</v-icon>

                                        <v-tooltip activator="parent" location="top">
                                            Delete Event
                                        </v-tooltip>
                                    </v-btn>
                                </div>
                            </template>
                        </v-data-table>
                    </v-card>

                </div>
            </div>
        </div>
    </AuthenticatedLayout>

    <Dialog
        v-model:show="dialogShow"
        v-model:form="dialogForm"
        @add="addData"
        @close="dialogShow = false"
    />
</template>
