<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authStore } from '../store/auth';

const router = useRouter();
const email = ref('user@example.com');
const password = ref('password123');
const error = ref(null);
const isLoading = ref(false);

const handleSubmit = async () => {
    isLoading.value = true;
    error.value = null;
    try {
        await authStore.login(email.value, password.value);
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
        <h1>Welcome Back</h1>
        <p>Please enter your details to sign in.</p>
        <form @submit.prevent="handleSubmit">
            <div v-if="error" class="error-message">{{ error }}</div>
            <div class="form-group">
                <label for="login-email">Email</label>
                <input type="email" id="login-email" class="input-field" v-model="email" required>
            </div>
            <div class="form-group">
                <label for="login-password">Password</label>
                <input type="password" id="login-password" class="input-field" v-model="password" required>
            </div>
            <button type="submit" class="btn btn-primary" :disabled="isLoading">
                {{ isLoading ? 'Signing In...' : 'Sign In' }}
            </button>
        </form>
        <router-link to="/signup" class="text-link">Don't have an account? Sign Up</router-link>
    </div>
</template>