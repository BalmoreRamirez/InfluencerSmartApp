import type { RouteRecordRaw } from "vue-router";
import InfluencerDashboardView from "../views/InfluencerDashboardView.vue";
import InfluencerProfileView from "../views/InfluencerProfileView.vue";
import InfluencerProposalsView from "../views/InfluencerProposalsView.vue";
import InfluencerProfileSetupView from "../views/InfluencerProfileSetupView.vue";
import InfluencerOffersView from "../views/InfluencerOffersView.vue";
import InfluencerChatView from "../views/InfluencerChatView.vue";

export const influencerRoutes: RouteRecordRaw[] = [
  {
    path: "/onboarding/influencer",
    name: "influencer-onboarding",
    component: InfluencerProfileSetupView,
    meta: { requiresAuth: true, role: 'influencer' }
  },
  {
    path: "/influencer",
    name: "influencer-dashboard",
    component: InfluencerDashboardView,
    meta: { requiresAuth: true, role: 'influencer' }
  },
  {
    path: "/influencer/profile",
    name: "influencer-profile",
    component: InfluencerProfileView,
    meta: { requiresAuth: true, role: 'influencer' }
  },
  {
    path: "/influencer/proposals",
    name: "influencer-proposals",
    component: InfluencerProposalsView,
    meta: { requiresAuth: true, role: 'influencer' }
  },
  {
    path: "/influencer/offers",
    name: "influencer-offers",
    component: InfluencerOffersView,
    meta: { requiresAuth: true, role: 'influencer' }
  },
  {
    path: "/influencer/chat/:ciId",
    name: "influencer-chat",
    component: InfluencerChatView,
    props: true,
    meta: { requiresAuth: true, role: 'influencer' }
  },
];
