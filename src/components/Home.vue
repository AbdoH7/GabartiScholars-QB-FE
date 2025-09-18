<script setup>
import { ref } from 'vue';

const questionSetName = ref('');
const selectedFile = ref(null);
const fileName = ref('');
const isLoading = ref(false);
const uploadStatus = ref(null);
const statusMessage = ref('');
const fileInput = ref(null); 

// to stimulate the api 
const mockApi = {
  uploadQuestionSet(name, file) {
    console.log('Uploading:', { name, fileName: file.name, size: file.size });
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.2) {
          const questionCount = Math.floor(Math.random() * 100) + 10; 
          resolve({
            message: `Successfully imported ${questionCount} questions.`,
            questionSet: { id: Date.now(), name, questionCount },
          });
        } else {
          reject({
            message: 'Invalid CSV format. Please check the file and try again.',
          });
        }
      }, 1500); 
    });
  },
};

const handleFileChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    selectedFile.value = file;
    fileName.value = file.name;
    uploadStatus.value = null;
  }
};

const resetForm = () => {
    questionSetName.value = '';
    selectedFile.value = null;
    fileName.value = '';
    if(fileInput.value) {
      fileInput.value.value = null; 
    }
};

const handleSubmit = async () => {
  // Basic validation
  if (!questionSetName.value || !selectedFile.value) {
    uploadStatus.value = 'error';
    statusMessage.value = 'Please provide a name and select a file.';
    return;
  }

  isLoading.value = true;
  uploadStatus.value = null;
  statusMessage.value = '';

  try {
    const response = await mockApi.uploadQuestionSet(questionSetName.value, selectedFile.value);
    uploadStatus.value = 'success';
    statusMessage.value = response.message;
    resetForm();
  } catch (error) {
    uploadStatus.value = 'error';
    statusMessage.value = error.message || 'An unknown error occurred.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
    <div class="bg-white rounded-xl shadow-lg overflow-hidden">
      <div class="p-8">
        <h1 class="text-2xl font-bold text-slate-800">Bulk Import Questions</h1>
        <p class="mt-2 text-sm text-slate-600">
          Create a new question set by providing a name and uploading a CSV file.
          The first column should contain the questions.
        </p>

        <form @submit.prevent="handleSubmit" class="mt-8 space-y-6">
          <div>
            <label for="questionSetName" class="block text-sm font-medium text-slate-700">
              Question Set Name
            </label>
            <div class="mt-1">
              <input
                v-model="questionSetName"
                type="text"
                name="questionSetName"
                id="questionSetName"
                class="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="e.g., Senior Frontend Developer Questions"
                :disabled="isLoading"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700">
              CSV File
            </label>
            <div class="mt-1 flex items-center space-x-4">
              <label for="file-upload" class="cursor-pointer bg-white py-2 px-4 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                <span>Choose File</span>
                <input id="file-upload" name="file-upload" type="file" class="sr-only" @change="handleFileChange" accept=".csv" :disabled="isLoading" ref="fileInput" />
              </label>
              <span v-if="fileName" class="text-sm text-slate-500 truncate">
                {{ fileName }}
              </span>
               <span v-else class="text-sm text-slate-500">
                No file selected
              </span>
            </div>
          </div>
          
          <div v-if="uploadStatus === 'success'" class="p-4 rounded-md bg-green-50 border border-green-200">
             <p class="text-sm font-medium text-green-800">{{ statusMessage }}</p>
          </div>
           <div v-if="uploadStatus === 'error'" class="p-4 rounded-md bg-red-50 border border-red-200">
             <p class="text-sm font-medium text-red-800">{{ statusMessage }}</p>
          </div>

          <div class="pt-2">
            <button
              type="submit"
              :disabled="isLoading"
              class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <svg v-if="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ isLoading ? 'Importing...' : 'Import Questions' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>