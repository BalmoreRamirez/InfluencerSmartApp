import type { RouteRecordRaw } from "vue-router";
import CompanyDashboardView from "../views/CompanyDashboardView.vue";
import CompanyProfileSetupView from "../views/CompanyProfileSetupView.vue";
import CampaignListView from "../views/CampaignListView.vue";
import CampaignCreateView from "../views/CampaignCreateView.vue";
import CampaignDetailView from "../views/CampaignDetailView.vue";
import BriefEditorView from "../views/BriefEditorView.vue";
import CompanyConversationView from "../views/CompanyConversationView.vue";


export const companyRoutes: RouteRecordRaw[] = [
  {
    path: "/onboarding/company",
    name: "company-onboarding",
    component: CompanyProfileSetupView,
    meta: { requiresAuth: true, role: 'company' }
  },
  {
    path: "/company",
    name: "company-dashboard",
    component: CompanyDashboardView,
    meta: { requiresAuth: true, role: 'company' }
  }
  ,
  {
    path: "/company/campaigns",
    name: "company-campaigns",
    component: CampaignListView,
    meta: { requiresAuth: true, role: 'company' }
  },
  {
    path: "/company/campaigns/create",
    name: "company-campaign-create",
    component: CampaignCreateView,
    meta: { requiresAuth: true, role: 'company' }
  },
  {
    path: "/company/campaigns/:id",
    name: "company-campaign-detail",
    component: CampaignDetailView,
    props: true
  },
  {
    path: "/company/campaigns/:id/brief",
    name: "company-campaign-brief",
    component: BriefEditorView,
    props: true
  },
  {
    path: "/company/conversation/:ciId",
    name: "company-conversation",
    component: CompanyConversationView,
    props: true
  }
  ,
  {
    path: "/company/profile",
    name: "company-profile",
    component: () => import("../views/CompanyProfileView.vue"),
    meta: { requiresAuth: true, role: 'company' }
  },
  {
    path: "/company/conversations",
    name: "company-conversations",
    component: () => import("../views/CompanyConversationsListView.vue"),
    meta: { requiresAuth: true, role: 'company' }
  },
  {
    path: "/company/wallet",
    name: "company-wallet",
    component: () => import("../views/WalletView.vue"),
    meta: { requiresAuth: true, role: 'company' }
  },
  {
    path: "/company/wallet/transactions",
    name: "company-wallet-transactions",
    component: () => import("../views/TransactionsView.vue"),
    meta: { requiresAuth: true, role: 'company' }
  }
];

