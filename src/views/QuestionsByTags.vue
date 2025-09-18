<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useToast } from 'vue-toastification';
import axios from 'axios';

const router = useRouter();
const jobId = ref(null);
const jobTitle = ref('');
const count = ref(0);
const questions = ref([]);
const toast = useToast();

async function getQuestions() {
    if(jobId.value <= 0) {
        toast.error('Please enter valid Job ID')
        return 
    }
    questions.value = [];
    count.value = 0;
    try {
    const [resp1, resp2] = await Promise.all([axios.get(`/api/questions?jobId=${jobId.value}`),
            axios.get(`/api/jobs/${jobId.value}`)
     ]);
    
    router.replace({name:'viewQbyJobid', params: { id: jobId.value }})
    questions.value = resp1.data;
    count.value = questions.value.length;
    jobTitle.value = resp2.data.title;

} catch (err) {
   toast.error('Failed to load questions');
   console.error(err)
   jobId.value = null;
   router.replace('/QuestionsByTags')
  }

};
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-50">
    <div class="w-full max-w-lg bg-white shadow-md rounded-lg p-6 text-center">
      
      <RouterLink to="/" class="text-blue-600 hover:underline block mb-4 text-left">
        ← Back
      </RouterLink>

      <div class="mb-4 text-lg font-medium text-gray-700">
        Questions matched: {{ count }}
      </div>

      <div class="flex items-center gap-2 mb-6">
        <label>Job ID:</label>
        <input type="number" v-model.number="jobId" 
          class="border border-gray-300 rounded px-3 py-2 w-full"
          placeholder="Enter job id"/>
        
          <button @click="getQuestions" :disabled="!jobId"
          class="bg-blue-600 text-white px-4 py-2 rounded 
                 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed">
          Submit
        </button>
      </div>

     <div v-if="count" class="space-y-6">

    <div v-for="q in questions" :key="q.id" class="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
      <p class="font-semibold text-gray-800 mb-2">{{ q.text }}</p>
      <p class="text-sm text-gray-500">Difficulty: {{ q.difficulty }}</p>
      <p class="text-sm text-gray-500 mb-4">Job Title: {{ jobTitle }}</p>

        <div class="grid grid-cols-2 gap-3">
          <div v-for="(choice, idx) in q.mcq" :key="idx" :class="['px-3 py-2 rounded border text-center',
          choice.correct? 'text-green-700 font-bold border-green-400 bg-green-50': 'text-gray-700 border-gray-300 bg-gray-50']">
            {{ choice.answer }}
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
</template>
