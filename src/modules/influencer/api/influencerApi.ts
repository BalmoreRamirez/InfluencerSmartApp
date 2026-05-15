import { http } from "../../../services/http";

export const influencerApi = {
  getSummary() {
    return http.get("/influencer/summary");
  }
};

