import { defineStore } from "pinia";
import { ref } from "vue";
import { apiFetch } from "../services/api";

export const useJeuxStore = defineStore("jeux", () => {
  const jeux = ref([]);
  const chargement = ref(false);
  const erreur = ref(null);

  const page = ref(1);
  const limite = ref(6);
  const total = ref(0);
  const totalPages = ref(1);

  const recherche = ref("");
  const categorie = ref("");
  const joueurs = ref("");
  const filtreActif = ref(false);

  async function chargerJeux() {
    chargement.value = true;
    erreur.value = null;

    let url = `/api/jeux?page=${page.value}&limite=${limite.value}`;

    if (filtreActif.value) {
      url += `&limite=100`;
    }

    if (recherche.value) url += `&recherche=${recherche.value}`;
    if (categorie.value) url += `&categorie=${categorie.value}`;
    if (joueurs.value) url += `&joueurs=${joueurs.value}`;

    try {
      const data = await apiFetch(url);
      jeux.value = data.donnees;
      total.value = data.pagination.total;
      totalPages.value = data.pagination.pages;
    } catch (e) {
      erreur.value = e.message;
    } finally {
      chargement.value = false;
    }
  }

  function changerPage(nouvellePage) {
    page.value = nouvellePage;
    chargerJeux();
  }

  function appliquerFiltres() {
    filtreActif.value = !!(recherche.value || categorie.value || joueurs.value);
    page.value = 1;
    chargerJeux();
  }

  function reinitialiserRecherche() {
    recherche.value = "";
    filtreActif.value = false;
    page.value = 1;
    chargerJeux();
  }

  return {
    jeux,
    chargement,
    erreur,
    page,
    limite,
    total,
    totalPages,
    recherche,
    categorie,
    joueurs,
    filtreActif,
    chargerJeux,
    changerPage,
    appliquerFiltres,
    reinitialiserRecherche,
  };
});
