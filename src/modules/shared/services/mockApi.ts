import db from '../../../../data.js';

const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

const findWalletByCompany = (companyId: string) => db.company_wallets.find((w: any) => w.company_id === companyId);

const roleByEmail = (email: string) => {
  if (!email) return 'guest';
  email = email.toLowerCase();
  if (email.includes('influencer')) return 'influencer';
  if (email.includes('empresa') || email.includes('acme') || email.includes('company')) return 'company';
  if (email.includes('admin')) return 'admin';
  return 'guest';
};

const mockApi = {
  async login({ email, password }: { email: string; password: string }) {
    await delay(200);
    const role = roleByEmail(email);
    const user = db.users.find((u: any) => u.email === email) || null;
    return { success: true, role, user };
  },

  async register({ email, fullName, role }: { email: string; fullName: string; role: string }) {
    await delay(300);
    const id = `user-${Date.now()}`;
    const user: any = { id, email, role };
    if (role === 'company') {
      // create company stub
      const companyId = `company-${Date.now()}`;
      db.companies.push({ id: companyId, name: fullName, email, industry: '', created_at: new Date().toISOString() });
      db.company_wallets.push({ id: `wallet-${companyId}`, company_id: companyId, balance: 0, updated_at: new Date().toISOString() });
      user.company_id = companyId;
    }

    if (role === 'influencer') {
      const influencerId = `influencer-${Date.now()}`;
      db.influencers.push({ id: influencerId, full_name: fullName, email, followers: 0, engagement_rate: 0, niche: '', media_kit_url: '', created_at: new Date().toISOString() });
      db.influencer_subscriptions.push({ id: `sub-${influencerId}`, influencer_id: influencerId, plan_name: 'Free', price: 0, status: 'active', expires_at: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(), created_at: new Date().toISOString() });
      user.influencer_id = influencerId;
    }

    db.users.push(user);
    return { success: true, user };
  },

  async getWallet(companyId: string) {
    await delay(150);
    const wallet = findWalletByCompany(companyId);
    return wallet ? { success: true, wallet } : { success: false, error: 'wallet_not_found' };
  },

  async purchaseCredits(companyId: string, amount: number) {
    await delay(300);
    const wallet = findWalletByCompany(companyId);
    if (!wallet) return { success: false, error: 'wallet_not_found' };
    const tx = { id: `tx-${Date.now()}`, wallet_id: wallet.id, amount, transaction_type: 'purchase', created_at: new Date().toISOString() };
    db.wallet_transactions.push(tx);
    wallet.balance = (wallet.balance || 0) + amount;
    wallet.updated_at = new Date().toISOString();
    return { success: true, wallet, tx };
  },

  // DEV MODE: simulates credit card processing. Use 4000000000000002 to trigger decline.
  async processPayment(companyId: string, amount: number, card: { number: string; name: string; expiry: string; cvv: string }) {
    await delay(2200); // simulate gateway latency
    const digits = card.number.replace(/\s/g, '');
    if (digits === '4000000000000002') return { success: false, error: 'card_declined', message: 'Tarjeta rechazada. Usa otra tarjeta.' };
    if (digits.length < 13) return { success: false, error: 'invalid_card', message: 'Número de tarjeta inválido.' };
    const wallet = findWalletByCompany(companyId);
    if (!wallet) return { success: false, error: 'wallet_not_found', message: 'Wallet no encontrado.' };
    const tx = { id: `tx-${Date.now()}`, wallet_id: wallet.id, amount, transaction_type: 'purchase', created_at: new Date().toISOString() };
    db.wallet_transactions.push(tx);
    wallet.balance = (wallet.balance || 0) + amount;
    wallet.updated_at = new Date().toISOString();
    return { success: true, wallet, tx };
  },

  async listCampaigns(companyId?: string) {
    await delay(150);
    const items = companyId ? db.campaigns.filter((c: any) => c.company_id === companyId) : db.campaigns;
    return { success: true, campaigns: items };
  },

  async createCampaign(companyId: string, payload: any) {
    await delay(200);
    const CAMPAIGN_COST = 10;
    const wallet = findWalletByCompany(companyId);
    if (wallet) {
      if ((wallet.balance || 0) < CAMPAIGN_COST) return { success: false, error: 'insufficient_credits' };
      const tx = { id: `tx-${Date.now()}-campaign`, wallet_id: wallet.id, amount: -CAMPAIGN_COST, transaction_type: 'create_campaign', created_at: new Date().toISOString() };
      db.wallet_transactions.push(tx);
      wallet.balance = (wallet.balance || 0) - CAMPAIGN_COST;
      wallet.updated_at = new Date().toISOString();
    }
    const id = `campaign-${Date.now()}`;
    const campaign = { id, company_id: companyId, title: payload.title || 'Untitled', objective: payload.objective || '', budget: payload.budget || 0, credits_used: CAMPAIGN_COST, status: 'draft', created_at: new Date().toISOString() };
    db.campaigns.push(campaign);
    return { success: true, campaign };
  },

  async getCampaign(campaignId: string) {
    await delay(120);
    const campaign = db.campaigns.find((c: any) => c.id === campaignId) || null;
    const brief = db.campaign_briefs.find((b: any) => b.campaign_id === campaignId) || null;
    return { success: true, campaign, brief };
  },

  async upsertBrief(campaignId: string, payload: any) {
    await delay(200);
    let brief = db.campaign_briefs.find((b: any) => b.campaign_id === campaignId);
    if (brief) {
      Object.assign(brief, payload);
      brief.updated_at = new Date().toISOString();
    } else {
      brief = Object.assign({ id: `brief-${Date.now()}`, campaign_id: campaignId, created_at: new Date().toISOString() }, payload);
      db.campaign_briefs.push(brief);
    }
    return { success: true, brief };
  },

  async inviteInfluencer(campaignId: string, influencerId: string) {
    await delay(200);
    const campaign = db.campaigns.find((c: any) => c.id === campaignId);
    if (!campaign) return { success: false, error: 'campaign_not_found' };
    const id = `ci-${Date.now()}`;
    const ci = { id, campaign_id: campaignId, influencer_id: influencerId, status: 'pending', created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    db.campaign_influencers.push(ci);
    // create conversation
    const conv = { id: `conv-${Date.now()}`, campaign_influencer_id: id, created_at: new Date().toISOString() };
    db.conversations.push(conv);
    // deduct invitation cost (5 credits) if company wallet exists
    const wallet = findWalletByCompany(campaign.company_id);
    if (wallet) {
      const cost = 5;
      const tx = { id: `tx-${Date.now()}-invite`, wallet_id: wallet.id, amount: -cost, transaction_type: 'invite_influencer', created_at: new Date().toISOString() };
      db.wallet_transactions.push(tx);
      wallet.balance = (wallet.balance || 0) - cost;
      wallet.updated_at = new Date().toISOString();
    }

    // system message
    db.messages.push({ id: `msg-${Date.now()}`, conversation_id: conv.id, sender_id: campaign.company_id, sender_type: 'company', message_type: 'system', content: `Invitación enviada a ${influencerId}`, created_at: new Date().toISOString() });

    return { success: true, campaign_influencer: ci, conversation: conv };
  },

  async updateCampaignInfluencerStatus(campaignInfluencerId: string, status: 'pending' | 'negotiating' | 'accepted' | 'rejected' | 'draft_submitted' | 'changes_requested' | 'approved' | 'published' | 'completed') {
    await delay(160);
    const ci = db.campaign_influencers.find((item: any) => item.id === campaignInfluencerId);
    if (!ci) return { success: false, error: 'campaign_influencer_not_found' };
    ci.status = status;
    ci.updated_at = new Date().toISOString();
    const conversation = db.conversations.find((c: any) => c.campaign_influencer_id === campaignInfluencerId);
    if (conversation) {
      db.messages.push({
        id: `msg-${Date.now()}`,
        conversation_id: conversation.id,
        sender_id: ci.influencer_id,
        sender_type: 'influencer',
        message_type: 'system',
        content: `Estado actualizado a ${status}`,
        created_at: new Date().toISOString()
      });
    }
    return { success: true, campaign_influencer: ci };
  },

  async acceptInvitation(campaignInfluencerId: string) {
    return mockApi.updateCampaignInfluencerStatus(campaignInfluencerId, 'accepted');
  },

  async rejectInvitation(campaignInfluencerId: string) {
    return mockApi.updateCampaignInfluencerStatus(campaignInfluencerId, 'rejected');
  },

  async negotiateInvitation(campaignInfluencerId: string) {
    return mockApi.updateCampaignInfluencerStatus(campaignInfluencerId, 'negotiating');
  },

  async listInvitations(influencerId: string) {
    await delay(120);
    const items = db.campaign_influencers.filter((ci: any) => ci.influencer_id === influencerId);
    return { success: true, invitations: items };
  },

  async listCampaignInfluencers(influencerId: string) {
    await delay(120);
    const items = db.campaign_influencers
      .filter((ci: any) => ci.influencer_id === influencerId)
      .map((ci: any) => ({
        ...ci,
        campaign: db.campaigns.find((c: any) => c.id === ci.campaign_id) || null,
        company: db.companies.find((company: any) => company.id === (db.campaigns.find((c: any) => c.id === ci.campaign_id)?.company_id || '')) || null,
        brief: db.campaign_briefs.find((b: any) => b.campaign_id === ci.campaign_id) || null,
        conversation: db.conversations.find((c: any) => c.campaign_influencer_id === ci.id) || null,
        submissions: db.content_submissions.filter((s: any) => s.campaign_influencer_id === ci.id),
        metrics: db.performance_metrics.find((m: any) => m.campaign_influencer_id === ci.id) || null
      }));
    return { success: true, items };
  },

  async getInfluencer(influencerId: string) {
    await delay(120);
    const influencer = db.influencers.find((i: any) => i.id === influencerId) || null;
    return { success: !!influencer, influencer };
  },

  async getInfluencerSubscription(influencerId: string) {
    await delay(120);
    const subscription = db.influencer_subscriptions.find((s: any) => s.influencer_id === influencerId) || null;
    return { success: !!subscription, subscription };
  },

  async listContentSubmissions(influencerId: string) {
    await delay(120);
    const inviteIds = db.campaign_influencers.filter((ci: any) => ci.influencer_id === influencerId).map((ci: any) => ci.id);
    const items = db.content_submissions.filter((s: any) => inviteIds.includes(s.campaign_influencer_id));
    return { success: true, submissions: items };
  },

  async listInfluencerMetrics(influencerId: string) {
    await delay(120);
    const inviteIds = db.campaign_influencers.filter((ci: any) => ci.influencer_id === influencerId).map((ci: any) => ci.id);
    const items = db.performance_metrics.filter((m: any) => inviteIds.includes(m.campaign_influencer_id));
    return { success: true, metrics: items };
  },

  async listInfluencers() {
    await delay(120);
    return { success: true, influencers: db.influencers || [] };
  },

  async getConversationByCampaignInfluencer(campaignInfluencerId: string) {
    await delay(120);
    const conv = db.conversations.find((c: any) => c.campaign_influencer_id === campaignInfluencerId) || null;
    if (!conv) return { success: false, error: 'conversation_not_found' };
    const messages = db.messages.filter((m: any) => m.conversation_id === conv.id);
    return { success: true, conversation: conv, messages };
  },

  async listTransactions(walletId: string) {
    await delay(120);
    const items = db.wallet_transactions.filter((t: any) => t.wallet_id === walletId).sort((a: any, b: any) => (a.created_at < b.created_at ? 1 : -1));
    return { success: true, transactions: items };
  },

  async listCompanyConversations(companyId: string) {
    await delay(150);
    const campaigns = db.campaigns.filter((c: any) => c.company_id === companyId);
    const campaignIds = campaigns.map((c: any) => c.id);
    const cis = db.campaign_influencers.filter((ci: any) => campaignIds.includes(ci.campaign_id));
    const items = cis.map((ci: any) => {
      const campaign    = campaigns.find((c: any) => c.id === ci.campaign_id) || null;
      const influencer  = db.influencers.find((i: any) => i.id === ci.influencer_id) || null;
      const conversation = db.conversations.find((c: any) => c.campaign_influencer_id === ci.id) || null;
      const messages    = conversation
        ? db.messages
            .filter((m: any) => m.conversation_id === conversation.id)
            .sort((a: any, b: any) => (a.created_at > b.created_at ? -1 : 1))
        : [];
      return { ci, campaign, influencer, conversation, lastMessage: messages[0] || null };
    }).filter((item: any) => item.conversation !== null);
    return { success: true, items };
  },

  async getCompany(companyId: string) {
    await delay(120);
    const company = db.companies.find((c: any) => c.id === companyId) || null;
    return { success: !!company, company };
  },

  async updateCompany(companyId: string, payload: any) {
    await delay(200);
    const company = db.companies.find((c: any) => c.id === companyId);
    if (!company) return { success: false, error: 'company_not_found' };
    Object.assign(company, payload);
    company.updated_at = new Date().toISOString();
    return { success: true, company };
  },

  async postMessage(conversationId: string, senderId: string, senderType: string, content: string) {
    await delay(80);
    const id = `msg-${Date.now()}`;
    const msg = { id, conversation_id: conversationId, sender_id: senderId, sender_type: senderType, message_type: 'text', content, created_at: new Date().toISOString() };
    db.messages.push(msg);
    return { success: true, message: msg };
  },

  async submitContent(campaignInfluencerId: string, contentUrl: string) {
    await delay(200);
    const id = `submission-${Date.now()}`;
    const sub = { id, campaign_influencer_id: campaignInfluencerId, content_url: contentUrl, status: 'pending_review', feedback: '', created_at: new Date().toISOString() };
    db.content_submissions.push(sub);
    return { success: true, submission: sub };
  }
};

export default mockApi;
