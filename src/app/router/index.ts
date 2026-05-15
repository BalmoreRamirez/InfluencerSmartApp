import { createRouter, createWebHistory } from "vue-router";
import LandingView from "../../modules/public/views/LandingView.vue";
import LoginView from "../../modules/auth/views/LoginView.vue";
import RegisterView from "../../modules/auth/views/RegisterView.vue";
import InfluencerProfileSetupView from "../../modules/auth/views/InfluencerProfileSetupView.vue";
import CompanyProfileSetupView from "../../modules/auth/views/CompanyProfileSetupView.vue";
import { influencerRoutes } from "../../modules/influencer/router";
import { companyRoutes } from "../../modules/company/router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "landing", component: LandingView },
    { path: "/login", name: "login", component: LoginView },
    { path: "/register", name: "register", component: RegisterView },
    { path: "/onboarding/influencer", name: "influencer-onboarding", component: InfluencerProfileSetupView },
    { path: "/onboarding/company", name: "company-onboarding", component: CompanyProfileSetupView },
    ...influencerRoutes,
    ...companyRoutes
  ]
});

export default router;
