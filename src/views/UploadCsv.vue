<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useToast } from 'vue-toastification';
import { useRouter, RouterLink } from 'vue-router';

const file = ref(null)
const toast = useToast();
const router = useRouter();

function fileChange(event) {
  file.value = event.target.files[0]
}
async function uploadFile() {
  if (!file.value) return

  const formData = new FormData()
  formData.append('file', file.value)

  try {
    const response = await axios.post('/api/questions/upload-csv', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    toast.success('File uploaded successfully');
  } catch (err) {
   toast.error('Failed to upload');
  }
  finally {
    router.push('/');
  }
}
</script> 

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-50">
    <div class="w-full max-w-md bg-white shadow-md rounded-lg p-6">
      
      <RouterLink to="/" 
        class="inline-block mb-4 text-blue-600 hover:underline">
        ← Back
      </RouterLink>

      <h2 class="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Upload CSV File
      </h2>

      <input type="file" accept=".csv" @change="fileChange"
        class="block w-full text-sm text-gray-700 border border-gray-300 rounded-md cursor-pointer
               file:mr-3 file:py-2 file:px-4
               file:rounded-md file:border-0
               file:bg-blue-600 file:text-white
               hover:file:bg-blue-700"/>

      <br/>
      <div class="mt-6">
        <button @click="uploadFile" :disabled="!file"
          class="w-full px-4 py-2 rounded-md font-medium text-white
                 bg-blue-600 hover:bg-blue-700
                 disabled:bg-gray-300 disabled:cursor-not-allowed transition">
          Upload
        </button>
      </div>
    </div>
  </div>
</template> 