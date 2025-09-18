<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router'; 
import { authStore } from '../store/auth';

const router = useRouter(); 

const isMobileMenuOpen = ref(false);
const isDropdownOpen = ref(false);
const dropdown = ref(null);

const logout = () => {
  authStore.logout();
  isDropdownOpen.value = false;
  router.push('/');
};

const handleClickOutside = (event) => {
  if (dropdown.value && !dropdown.value.contains(event.target)) {
    isDropdownOpen.value = false;
  }
};

onMounted(() => {
  authStore.checkAuth();
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<template>
  <header class="bg-white/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">

        <div class="flex-shrink-0">
          <router-link to="/" class="flex items-center space-x-2">
            <svg class="h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 22.5l-.648-1.938a3.375 3.375 0 00-2.694-2.694L11.25 18l1.938-.648a3.375 3.375 0 002.694-2.694L16.25 13.5l.648 1.938a3.375 3.375 0 002.694 2.694L21.75 18l-1.938.648a3.375 3.375 0 00-2.694 2.694z" />
            </svg>
            <span class="font-bold text-2xl text-slate-800">InterviewSpark</span>
          </router-link>
        </div>

        <div class="hidden sm:block">
          <div v-if="!authStore.isAuthenticated" class="flex items-center space-x-4">
            <router-link to="/login" class="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors duration-200">
              Log In
            </router-link>
            <router-link to="/signup" class="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
              Sign Up
            </router-link>
          </div>

          <div v-else class="relative" ref="dropdown">
            <button @click="isDropdownOpen = !isDropdownOpen" class="flex items-center space-x-2 text-sm font-medium text-slate-700 hover:text-indigo-600 focus:outline-none">
              <span class="font-semibold">Welcome, {{ authStore.user?.name }}</span>
              <svg class="h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
              </svg>
            </button>

            <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
              <div v-if="isDropdownOpen" class="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div class="py-1">
                  <!-- <router-link to="/profile" role="menuitem" class="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">My Profile</router-link> -->
                  <!-- <router-link to="/settings" role="menuitem" class="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">Settings</router-link> -->
                  <div class="border-t border-slate-100 my-1"></div>
                  <button @click="logout" role="menuitem" class="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                    Log Out
                  </button>
                </div>
              </div>
            </transition>
          </div>
        </div>
        
        <div class="sm:hidden">
          <div v-if="!authStore.isAuthenticated">
             <router-link to="/signup" class="px-3 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg shadow-sm hover:bg-indigo-700">
              Sign Up
            </router-link>
          </div>
          <div v-else>
             <button @click="logout" class="text-sm font-semibold text-slate-600 hover:text-indigo-600">
              Log Out
            </button>
          </div>
        </div>

      </div>
    </div>
  </header>
</template>