import type { RouteRecordRaw } from "vue-router";
import CompanyDashboardView from "../views/CompanyDashboardView.vue";

export const companyRoutes: RouteRecordRaw[] = [
  {
    path: "/company",
    name: "company-dashboard",
    component: CompanyDashboardView
  }
];

