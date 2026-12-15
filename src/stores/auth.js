import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { apiFetch } from "../services/api";

export const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem("token") || null);
  const user = ref(JSON.parse(localStorage.getItem("user")) || null);
  const erreurs = ref({});
  const chargement = ref(false);

  const estConnecte = computed(() => !!token.value);
  const estAdmin = computed(() => user.value?.is_admin || false);

  async function login(email, password) {
    chargement.value = true;
    erreurs.value = {};
    try {
      const data = await apiFetch("/auth/connexion", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      token.value = data.token;
      user.value = data.user;
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      return true;
    } catch (e) {
      erreurs.value = e.errors || { global: e.message };
      return false;
    } finally {
      chargement.value = false;
    }
  }

  async function inscription(donnees) {
    chargement.value = true;
    erreurs.value = {};
    try {
      const data = await apiFetch("/auth/inscription", {
        method: "POST",
        body: JSON.stringify(donnees),
      });

      token.value = data.token;
      user.value = data.user;
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      return true;
    } catch (e) {
      erreurs.value = e.errors || { global: e.message };
      return false;
    } finally {
      chargement.value = false;
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  return {
    token,
    user,
    erreurs,
    chargement,
    estConnecte,
    estAdmin,
    login,
    inscription,
    logout,
  };
});
