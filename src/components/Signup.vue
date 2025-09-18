<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authStore } from '../store/auth';

const router = useRouter();
const name = ref('');
const email = ref('');
const password = ref('');
const error = ref(null);
const isLoading = ref(false);

const handleSubmit = async () => {
    isLoading.value = true;
    error.value = null;
    try {
        await authStore.signup(name.value, email.value, password.value);
        router.push('/');
    } catch (err) {
        error.value = err.message;
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="auth-card">
        <h1>Create Account</h1>
        <p>Let's get you started on your journey.</p>
        <form @submit.prevent="handleSubmit">
            <div v-if="error" class="error-message">{{ error }}</div>
            <div class="form-group">
                <label for="signup-name">Full Name</label>
                <input type="text" id="signup-name" class="input-field" v-model="name" required placeholder="Jane Doe">
            </div>
            <div class="form-group">
                <label for="signup-email">Email</label>
                <input type="email" id="signup-email" class="input-field" v-model="email" required placeholder="you@example.com">
            </div>
            <div class="form-group">
                <label for="signup-password">Password</label>
                <input type="password" id="signup-password" class="input-field" v-model="password" required placeholder="••••••••">
            </div>
            <button type="submit" class="btn btn-primary" :disabled="isLoading">
                {{ isLoading ? 'Creating Account...' : 'Create Account' }}
            </button>
        </form>
        <router-link to="/login" class="text-link">Already have an account? Sign In</router-link>
    </div>
</template>