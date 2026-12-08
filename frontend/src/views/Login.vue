<template>
  <div class="page surface-dark flex items-center justify-center px-4">
    <div class="login-card">
      <div class="hazard"></div>
      <div class="p-8">
      <h2 class="title-lg mb-6">
        Admin Login
      </h2>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label for="username" class="field-label"
            >Korisničko ime</label
          >
          <input
            id="username"
            v-model="form.username"
            type="text"
            class="field"
            required
          />
        </div>

        <div>
          <label for="password" class="field-label">Lozinka</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            class="field"
            required
          />
        </div>

        <button
          type="submit"
          :disabled="authStore.loading"
          class="btn w-full"
        >
          {{ authStore.loading ? "Prijavljivanje..." : "Prijavi se" }}
        </button>

        <div v-if="error" class="text-red-500 text-center mt-2">
          {{ error }}
        </div>
      </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const form = reactive({
  username: "",
  password: "",
});

const error = ref("");

async function handleLogin() {
  error.value = "";

  const result = await authStore.login(form);

  if (result.success) {
    router.push("/admin/dashboard");
  } else {
    error.value = result.error;
  }
}
</script>

<style scoped>
.login-card {
  width: 100%;
  max-width: 24rem;
  background: var(--graphite-2);
  border: 1px solid var(--graphite-3);
  box-shadow: 14px 14px 0 rgba(0, 0, 0, 0.35);
  animation: drop 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
@keyframes drop {
  from {
    opacity: 0;
    transform: translateY(-24px);
  }
}
</style>
