// composables/useFetch.js
import { ref } from "vue";
import axios from "axios";

export function useFetch(url) {
    const data = ref([]);
    const datum = ref([]);
    const error = ref(null);
    const loading = ref(false);
    const result = ref([]);

    const fetchData = async () => {
        loading.value = true;
        try {
            const res = await axios.get(url);
            data.value = res.data;
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    const fetchDatum = async (id) => {
        loading.value = true;
        try {
            const res = await axios.get(`${url}/${id}`);
            datum.value = res.data;
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    const storeData = async (baseData) => {
        loading.value = true;
        try {
            const res = await axios.post(url, baseData);
            result.value = res.data;
            this.fetchData();
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    const updateDatum = async (id, baseData) => {
        loading.value = true;
        try {
            const res = await axios.put(`${url}/${id}`, baseData);
            result.value = res.data;
            this.fetchData();
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    const deleteDatum = async (id) => {
        loading.value = true;
        try {
            const res = await axios.delete(`${url}/${id}`);
            result.value = res.data;
            this.fetchData();
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    return { data, datum, error, result, loading, fetchData, fetchDatum, storeData, storeData, updateDatum, deleteDatum };
}