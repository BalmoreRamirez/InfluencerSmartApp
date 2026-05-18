import { createRouter, createWebHistory } from "vue-router";
import LandingView from "../../modules/public/views/LandingView.vue";
import LoginView from "../../modules/auth/views/LoginView.vue";
import { influencerRoutes } from "../../modules/influencer/router";
import { companyRoutes } from "../../modules/company/router";
import { usersRoutes } from "../../modules/users/router";
import useAuth from '../../modules/shared/composables/useAuth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "landing", component: LandingView },
    { path: "/login", name: "login", component: LoginView },
    ...usersRoutes,
    ...influencerRoutes,
    ...companyRoutes
  ]
});

// Global guard: check meta.requiresAuth and meta.role
router.beforeEach((to, from, next) => {
  const auth = useAuth();
  const requires = (to.meta as any)?.requiresAuth;
  const role = (to.meta as any)?.role;
  if (requires) {
    const userRole = auth.getRole();
    if (!userRole || userRole === 'guest') {
      return next({ name: 'login' });
    }
    if (role && userRole !== role) {
      // redirect to home
      return next({ name: 'landing' });
    }
  }
  return next();
});

export default router;
