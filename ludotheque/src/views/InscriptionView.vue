<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  username: "",
  first_name: "",
  last_name: "",
  email: "",
  password: "",
  password_confirmation: "",
});

async function soumettre() {
  const succes = await authStore.inscription(form.value);
  if (succes) {
    router.push("/");
  }
}
</script>

<template>
  <div class="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
    <h1 class="text-2xl font-bold mb-6">Inscription</h1>

    <form @submit.prevent="soumettre" novalidate>
      <div
        v-if="authStore.erreurs.global"
        class="mb-4 text-red-600 bg-red-100 p-2 rounded"
      >
        {{ authStore.erreurs.global }}
      </div>

      <div class="mb-3">
        <label class="block mb-1">Pseudo</label>
        <input
          v-model="form.username"
          type="text"
          class="w-full border p-2 rounded"
          :class="{ 'border-red-500': authStore.erreurs.username }"
        />
        <p v-if="authStore.erreurs.username" class="text-red-500 text-sm">
          {{ authStore.erreurs.username }}
        </p>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label class="block mb-1">Prénom</label>
          <input
            v-model="form.first_name"
            type="text"
            class="w-full border p-2 rounded"
            :class="{ 'border-red-500': authStore.erreurs.first_name }"
          />
          <p v-if="authStore.erreurs.first_name" class="text-red-500 text-sm">
            {{ authStore.erreurs.first_name }}
          </p>
        </div>
        <div>
          <label class="block mb-1">Nom</label>
          <input
            v-model="form.last_name"
            type="text"
            class="w-full border p-2 rounded"
            :class="{ 'border-red-500': authStore.erreurs.last_name }"
          />
          <p v-if="authStore.erreurs.last_name" class="text-red-500 text-sm">
            {{ authStore.erreurs.last_name }}
          </p>
        </div>
      </div>

      <div class="mb-3">
        <label class="block mb-1">Email</label>
        <input
          v-model="form.email"
          type="email"
          class="w-full border p-2 rounded"
          :class="{ 'border-red-500': authStore.erreurs.email }"
        />
        <p v-if="authStore.erreurs.email" class="text-red-500 text-sm">
          {{ authStore.erreurs.email }}
        </p>
      </div>

      <div class="mb-3">
        <label class="block mb-1">Mot de passe</label>
        <input
          v-model="form.password"
          type="password"
          class="w-full border p-2 rounded"
          :class="{ 'border-red-500': authStore.erreurs.password }"
        />
        <p v-if="authStore.erreurs.password" class="text-red-500 text-sm">
          {{ authStore.erreurs.password }}
        </p>
      </div>

      <div class="mb-6">
        <label class="block mb-1">Confirmer le mot de passe</label>
        <input
          v-model="form.password_confirmation"
          type="password"
          class="w-full border p-2 rounded"
          :class="{ 'border-red-500': authStore.erreurs.password_confirmation }"
        />
        <p
          v-if="authStore.erreurs.password_confirmation"
          class="text-red-500 text-sm"
        >
          {{ authStore.erreurs.password_confirmation }}
        </p>
      </div>

      <button
        type="submit"
        :disabled="authStore.chargement"
        class="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:opacity-50"
      >
        {{ authStore.chargement ? "Inscription..." : "S'inscrire" }}
      </button>
    </form>
  </div>
</template>
