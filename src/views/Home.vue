<script setup>
import { RouterLink } from 'vue-router';

 // "dev": "vite", from package json
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-50">
    <div class="bg-white shadow-md rounded-lg p-8 w-full max-w-md text-center space-y-4">
      <RouterLink to="/Upload">
        <button
          class="w-full px-6 py-3 rounded-md bg-blue-500 text-white font-medium 
                 hover:bg-blue-800 transition disabled:bg-gray-300">
          Click to upload bunch of questions
        </button>
      </RouterLink> <br/> <br/>

      <RouterLink to="/QuestionsByTags"> 
        <button
          class="w-full px-6 py-3 rounded-md bg-blue-500 text-white font-medium 
                 hover:bg-blue-800 transition disabled:bg-gray-300">
          View Questions by Tags
        </button>
      </RouterLink> <br/> <br/>

      <RouterLink to="/JobsList">
        <button
          class="w-full px-6 py-3 rounded-md bg-blue-500 text-white font-medium 
                 hover:bg-blue-800 transition disabled:bg-gray-300">
          Jobs List
        </button>
      </RouterLink>
    </div>
  </div>
</template>