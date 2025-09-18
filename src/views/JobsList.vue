<script setup>
import axios from 'axios';
import { ref, onMounted } from 'vue';
import { useToast } from 'vue-toastification';
import { RouterLink } from 'vue-router';

const toast = useToast();
const jobsList = ref([]);
const newJob = ref({ title: '', code: '' });
const loading = ref(false);

onMounted(async () => {
  loading.value = true;
  jobsList.value = [];
  try {
    const resp = await axios.get('/api/jobs');
    jobsList.value = resp.data;
  } catch (err) {
    toast.error('Failed to load jobs');
    console.error(err);
  } finally {
    loading.value = false;
  }
});

async function AddJob() {
  if (newJob.value.title === '' || newJob.value.code === '') {
    toast.error('Insert valid job title & code');
    return;
  }

  try {
    const resp = await axios.post('/api/jobs', newJob.value);
    jobsList.value.push(resp.data);
    toast.success('Job added successfully');
    newJob.value = { title: '', code: '' };
  } catch (err) {
    toast.error('Failed to add job');
    console.error(err);
  }
}
</script>


<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-50">
    <div class="w-full max-w-lg bg-white shadow-md rounded-lg p-6 space-y-6">
      
      <RouterLink to="/" class="inline-block mb-4 text-blue-600 hover:underline">
        ← Back
      </RouterLink>

      <h2 class="text-2xl font-semibold text-gray-800 text-center">
        Jobs Managing
      </h2>

      <div v-if="loading" class="text-center text-gray-500">Loading jobs...</div>

      <div v-if="jobsList.length && !loading">
        <ul class="divide-y divide-gray-200">
          <li v-for="job in jobsList" :key="job.id" class="py-2 flex justify-between items-center">
            <span class="text-gray-800">{{ job.title }} - ({{ job.code }})</span>
          </li>
        </ul>
      </div>

      <div class="space-y-4">
        <div>
          <label for="jobTitle" class="block text-sm font-medium text-gray-700">
            Job Title
          </label>
          <input type="text" id="jobTitle" v-model="newJob.title" placeholder="Enter job title"
            class="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"/>
        </div>

        <div>
          <label for="jobCode" class="block text-sm font-medium text-gray-700">
            Job Code
          </label>
          <input type="text" id="jobCode" v-model="newJob.code" placeholder="Enter job code"
            class="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"/>
        </div> <br/>

        <button type="submit" @click="AddJob"
          class="w-full px-4 py-2 rounded-md font-medium text-white bg-blue-600 hover:bg-blue-700 transition disabled:bg-gray-300">
          Add Job
        </button>
      </div>
    </div>
  </div>
</template>
