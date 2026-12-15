import { defineStore } from "pinia";
import { ref } from "vue";
import { apiFetch } from "../services/api";

export const useAvisStore = defineStore("avis", () => {
  const avis = ref(null);
  const chargement = ref(false);
  const erreur = ref(null);
  const succes = ref(null);
  const erreurs = ref({});

  async function chargerAvis() {
    chargement.value = true;
    erreur.value = null;
    try {
      const data = await apiFetch("/api/jeux/:jeuId/avis");
      avis.value = data;
    } catch (e) {
      erreur.value = e.message;
    } finally {
      chargement.value = false;
    }
  }

  return {
    avis,
    chargement,
    erreur,
    succes,
    erreurs,
    chargerAvis,
  };
});
