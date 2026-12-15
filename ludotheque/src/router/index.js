import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from '../stores/auth'


import CatalogueView from "../views/CatalogueView.vue";
import ConnexionView from "../views/ConnexionView.vue";
import InscriptionView from "../views/InscriptionView.vue";
import JeuDetailView from '../views/JeuDetailView.vue'
import EmpruntsView from '../views/EmpruntsView.vue'
import ProfilView from '../views/ProfilView.vue'
import NotFoundView from '../views/NotFoundView.vue'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "catalogue",
      component: CatalogueView,
    },
    {
      path: "/connexion",
      name: "connexion",
      component: ConnexionView,
    },
    {
      path: "/inscription",
      name: "inscription",
      component: InscriptionView,
    },
    { path: "/jeux/:id",
      name: "jeu-detail", 
      component: JeuDetailView, 
    },
    {
      path: "/emprunts",
      name: "emprunts",
      component: EmpruntsView,
      meta: { requiresAuth: true },

    },
    {
      path: "/profil",
      name: "profil",
      component: ProfilView,
      meta: { requiresAuth: true },
    },
    { path: '/:pathMatch(.*)*', 
      name: 'not-found', 
      component: NotFoundView 
    }
  ]
});

router.beforeEach((to, from) => {

  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.estConnecte) {
    return { name: 'connexion' }
  }
  return true
})

export default router;
