<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head } from '@inertiajs/vue3';
import { computed, onMounted, ref } from 'vue';
import axios from 'axios';
import moment from 'moment';
import Dialog from './Dialog.vue';

const users = ref([]);
const loading = ref(false);
const search = ref('');

const dialogShow = ref(false);

const dialogForm = ref({
    id: null,
    name: '',
    email: '',
    password: '',
});

const dataHeaders = [
    {
        title: '#',
        key: 'id',
        width: '70px',
    },
    {
        title: 'Name',
        key: 'name',
        minWidth: '200px',
    },
    {
        title: 'Email',
        key: 'email',
        minWidth: '220px',
    },
    {
        title: 'Role',
        key: 'is_admin',
        width: '130px',
    },
    {
        title: 'Email Status',
        key: 'email_verified_at',
        width: '150px',
    },
    {
        title: 'Date Created',
        key: 'created_at',
        width: '160px',
    },
    {
        title: 'Actions',
        key: 'actions',
        align: 'end',
        sortable: false,
        width: '120px',
    },
];

// Dashboard statistics
const totalUsers = computed(() => users.value.length);

const verifiedUsers = computed(() =>
    users.value.filter(user => user.email_verified_at).length
);

const unverifiedUsers = computed(() =>
    users.value.filter(user => !user.email_verified_at).length
);

// Sort users
const sortedData = computed(() => {
    return [...users.value].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
});

// Fetch users
const fetchUsers = async () => {
    loading.value = true;

    try {
        const response = await axios.get('/users');
        users.value = response.data;
    } catch (err) {
        toast.fire({
            icon: 'error',
            title: 'Failed to fetch users',
            text: err.response?.data?.message ?? err.message,
        });
    } finally {
        loading.value = false;
    }
};

// New user
const newDialog = () => {
    dialogForm.value = {
        id: null,
        name: '',
        email: '',
        password: '',
        is_admin: false,
    };

    dialogShow.value = true;
};

// Edit user
const openDialog = (data) => {
    dialogForm.value = {
        id: data.id,
        name: data.name,
        email: data.email,
        is_admin: Boolean(data.is_admin),
        password: '',
    };

    dialogShow.value = true;
};

// Add / Update user
const addData = async () => {
    try {
        const isEdit = !!dialogForm.value.id;
        const id = dialogForm.value.id;

        const payload = {
            name: dialogForm.value.name,
            email: dialogForm.value.email,
            is_admin: dialogForm.value.is_admin ? 1 : 0,
        };

        if (dialogForm.value.password) {
            payload.password = dialogForm.value.password;
        }

        let response;

        if (isEdit) {
            response = await axios.put(`/users/${id}`, payload);

            const index = users.value.findIndex(
                item => item.id == id
            );

            if (index !== -1) {
                users.value[index] = response.data.data;
            }

            toast.fire({
                icon: 'success',
                title: 'User updated successfully',
            });

        } else {
            response = await axios.post('/users', {
                ...payload,
                password: dialogForm.value.password,
            });

            users.value = [
                ...users.value,
                response.data.data,
            ];

            toast.fire({
                icon: 'success',
                title: 'User added successfully',
            });
        }

        dialogShow.value = false;

    } catch (err) {
        toast.fire({
            icon: 'error',
            title: 'Something went wrong',
            text: err.response?.data?.message ?? err.message,
        });
    }
};

// Delete user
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
        await axios.delete(`/users/${id}`);

        users.value = users.value.filter(
            user => user.id !== id
        );

        toast.fire({
            icon: 'success',
            title: 'User deleted successfully',
        });

    } catch (err) {
        toast.fire({
            icon: 'error',
            title: 'Failed to delete user',
            text: err.response?.data?.message ?? err.message,
        });
    }
};

onMounted(fetchUsers);
</script>

<template>
    <Head title="Users" />

    <AuthenticatedLayout title="Users">

        <div class="mx-auto max-w-7xl sm:px-6 lg:px-8">

            <!-- Dashboard Statistics -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">

                <v-card rounded="lg" elevation="2" class="pa-4">
                    <div class="d-flex align-center justify-space-between">
                        <div>
                            <div class="text-grey text-caption">
                                Total Users
                            </div>

                            <div class="text-h4 font-weight-bold mt-2">
                                {{ totalUsers }}
                            </div>
                        </div>

                        <v-avatar color="primary" size="48">
                            <v-icon color="white">mdi-account-group</v-icon>
                        </v-avatar>
                    </div>
                </v-card>

                <v-card rounded="lg" elevation="2" class="pa-4">
                    <div class="d-flex align-center justify-space-between">
                        <div>
                            <div class="text-grey text-caption">
                                Verified Users
                            </div>

                            <div class="text-h4 font-weight-bold mt-2">
                                {{ verifiedUsers }}
                            </div>
                        </div>

                        <v-avatar color="success" size="48">
                            <v-icon color="white">mdi-account-check</v-icon>
                        </v-avatar>
                    </div>
                </v-card>

                <v-card rounded="lg" elevation="2" class="pa-4">
                    <div class="d-flex align-center justify-space-between">
                        <div>
                            <div class="text-grey text-caption">
                                Unverified Users
                            </div>

                            <div class="text-h4 font-weight-bold mt-2">
                                {{ unverifiedUsers }}
                            </div>
                        </div>

                        <v-avatar color="warning" size="48">
                            <v-icon color="white">mdi-account-clock</v-icon>
                        </v-avatar>
                    </div>
                </v-card>

            </div>

            <!-- User Table -->
            <div class="overflow-hidden bg-white shadow-sm sm:rounded-lg">

                <div class="p-6 text-gray-900">

                    <div class="flex justify-between items-center gap-5 mb-4">

                        <v-text-field
                            v-model="search"
                            variant="outlined"
                            label="Search users"
                            prepend-inner-icon="mdi-magnify"
                            density="compact"
                            hide-details
                            clearable
                        />

                        <v-btn
                            prepend-icon="mdi-plus"
                            color="primary"
                            @click="newDialog"
                        >
                            Add User
                        </v-btn>

                    </div>

                    <v-card rounded="lg" elevation="2" class="overflow-hidden">

                        <v-data-table
                            :headers="dataHeaders"
                            :items="sortedData"
                            :loading="loading"
                            :search="search"
                            class="item-table"
                            hover
                        >

                            <!-- Name -->
                            <template #item.name="{ item }">
                                <div class="d-flex align-center ga-3">
                                    <v-avatar
                                        color="primary"
                                        variant="tonal"
                                        size="36"
                                    >
                                        {{ item.name?.charAt(0).toUpperCase() }}
                                    </v-avatar>

                                    <span class="font-weight-medium">
                                        {{ item.name }}
                                    </span>
                                </div>
                            </template>

                            <template #item.is_admin="{ item }">
                                <v-chip
                                    :color="item.is_admin ? 'purple' : 'grey'"
                                    size="small"
                                    variant="tonal"
                                >
                                    <v-icon start size="small">
                                        {{ item.is_admin ? 'mdi-shield-crown' : 'mdi-account' }}
                                    </v-icon>

                                    {{ item.is_admin ? 'Administrator' : 'Regular User' }}
                                </v-chip>
                            </template>

                            <!-- Email Status -->
                            <template #item.email_verified_at="{ item }">
                                <v-chip
                                    :color="item.email_verified_at ? 'success' : 'warning'"
                                    size="small"
                                    variant="tonal"
                                >
                                    {{ item.email_verified_at ? 'Verified' : 'Unverified' }}
                                </v-chip>
                            </template>

                            <!-- Created Date -->
                            <template #item.created_at="{ item }">
                                {{ moment(item.created_at).format('MMM DD, YYYY') }}
                            </template>

                            <!-- Actions -->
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
                                            Edit User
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
                                            Delete User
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

    <!-- User Dialog -->
    <Dialog
        :show="dialogShow"
        :form="dialogForm"
        @add="addData"
        @close="dialogShow = false"
    />

</template>