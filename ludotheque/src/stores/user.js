import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '../services/api'
import { useAuthStore } from './auth'

export const useUserStore = defineStore('user', () => {
  const profil = ref(null)
  const chargement = ref(false)
  const erreur = ref(null)
  const succes = ref(null)
  const erreurs = ref({})

  const authStore = useAuthStore()

  async function chargerProfil() {
    chargement.value = true
    erreur.value = null
    try {
      const data = await apiFetch('/api/users/profile')
      profil.value = data
    } catch (e) {
      erreur.value = e.message
    } finally {
      chargement.value = false
    }
  }

  async function mettreAJour(donnees) {
    chargement.value = true
    erreur.value = null
    succes.value = null
    erreurs.value = {}
    try {
      const data = await apiFetch('/api/users/profile', {
        method: 'PUT',
        body: JSON.stringify(donnees)
      })
      profil.value = data
      
      authStore.user = { ...authStore.user, ...data }
      localStorage.setItem('user', JSON.stringify(authStore.user))
      
      succes.value = "Profil mis à jour avec succès !"
      return true
    } catch (e) {
      erreurs.value = e.errors || { global: e.message }
      return false
    } finally {
      chargement.value = false
    }
  }

  async function supprimerCompte() {
    chargement.value = true
    erreur.value = null
    try {
      await apiFetch('/api/users/profile', { method: 'DELETE' })
      authStore.logout()
      return true
    } catch (e) {
      erreur.value = e.message
      return false
    } finally {
      chargement.value = false
    }
  }

  return {
    profil, chargement, erreur, succes, erreurs,
    chargerProfil, mettreAJour, supprimerCompte
  }
})