<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const email = ref("");
const password = ref("");

async function soumettre() {
  const succes = await authStore.login(email.value, password.value);
  if (succes) {
    router.push("/");
  }
}
</script>

<template>
  <div class="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
    <h1 class="text-2xl font-bold mb-6">Connexion</h1>

    <form @submit.prevent="soumettre" novalidate>
      <div
        v-if="authStore.erreurs.global"
        class="mb-4 text-red-600 bg-red-100 p-2 rounded"
      >
        {{ authStore.erreurs.global }}
      </div>

      <div class="mb-4">
        <label class="block mb-1">Email</label>
        <input
          v-model="email"
          type="email"
          class="w-full border p-2 rounded focus:outline-none focus:ring"
          :class="{ 'border-red-500': authStore.erreurs.email }"
        />
        <p v-if="authStore.erreurs.email" class="text-red-500 text-sm mt-1">
          {{ authStore.erreurs.email }}
        </p>
      </div>

      <div class="mb-6">
        <label class="block mb-1">Mot de passe</label>
        <input
          v-model="password"
          type="password"
          class="w-full border p-2 rounded focus:outline-none focus:ring"
          :class="{ 'border-red-500': authStore.erreurs.password }"
        />
        <p v-if="authStore.erreurs.password" class="text-red-500 text-sm mt-1">
          {{ authStore.erreurs.password }}
        </p>
      </div>

      <button
        type="submit"
        :disabled="authStore.chargement"
        class="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {{ authStore.chargement ? "Connexion..." : "Se connecter" }}
      </button>
    </form>
  </div>
</template>
