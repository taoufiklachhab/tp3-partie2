import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '../services/api'

export const useAvisStore = defineStore('avis', () => {
  const avis = ref([])
  const noteMoyenne = ref(0)
  const nbAvis = ref(0)
  const chargement = ref(false)
  const erreur = ref(null)

  async function fetchAvisPourJeu(jeuId) {
    chargement.value = true
    erreur.value = null
    try {
      const data = await apiFetch(`/api/jeux/${jeuId}/avis`)
      avis.value = data.donnees
      noteMoyenne.value = data.note_moyenne
      nbAvis.value = data.nb_avis
    } catch (e) {
      erreur.value = e.message
    } finally {
      chargement.value = false
    }
  }

  return { avis, noteMoyenne, nbAvis, chargement, erreur, fetchAvisPourJeu }
})