import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '../services/api'

export const useEmpruntsStore = defineStore('emprunts', () => {
  const emprunts = ref([])
  const chargement = ref(false)
  const erreur = ref(null)
  const succes = ref(null)

  async function chargerEmprunts() {
    chargement.value = true
    erreur.value = null
    try {
      const data = await apiFetch('/api/emprunts')
      emprunts.value = data
    } catch (e) {
      erreur.value = e.message
    } finally {
      chargement.value = false
    }
  }

  async function emprunter(jeuId) {
    erreur.value = null
    succes.value = null
    try {
      const data = await apiFetch('/api/emprunts', {
        method: 'POST',
        body: JSON.stringify({ jeuId })
      })
      succes.value = "Emprunt réussi !"
      return data
    } catch (e) {
      erreur.value = e.errors?.global || e.message
      throw e 
    }
  }

  async function prolonger(empruntId) {
    erreur.value = null
    try {
      await apiFetch(`/api/emprunts/${empruntId}/prolongation`, { method: 'POST' })
      succes.value = "Emprunt prolongé de 7 jours !"
      await chargerEmprunts() 
    } catch (e) {
      erreur.value = e.message
    }
  }

  
  async function retourner(empruntId) {
    erreur.value = null
    try {
      await apiFetch(`/api/emprunts/${empruntId}/retour`, { method: 'POST' })
      succes.value = "Jeu retourné !"
      await chargerEmprunts() 
    } catch (e) {
      erreur.value = e.message
    }
  }

  return {
    emprunts, chargement, erreur, succes,
    chargerEmprunts, emprunter, prolonger, retourner
  }
})