/**
 * mockApi tests — validates the business logic layer against the claude.md spec.
 *
 * Isolation strategy:
 *   - READ tests use company-1 / influencer-1 (stable seed data)
 *   - WRITE tests use company-2 (fresh, balance 200, no campaigns)
 *     and clean up their own mutations via afterEach restore helpers.
 */
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import mockApi from '../modules/shared/services/mockApi';
// @ts-ignore – data.js has no declaration file
import db from '../../data.js';

// ─── Helpers ────────────────────────────────────────────────────────────────

const wallet2 = () => db.company_wallets.find((w: any) => w.company_id === 'company-2');

// Saves an array length; after test, truncates the array to that length.
const arrayGuard = (arr: any[]) => {
  const len = arr.length;
  return () => { arr.length = len; };
};

// ─── Auth ───────────────────────────────────────────────────────────────────

describe('Auth', () => {
  describe('login()', () => {
    it('returns company role for empresa@gmail.com', async () => {
      const res = await mockApi.login({ email: 'empresa@gmail.com', password: '1234' });
      expect(res.success).toBe(true);
      expect(res.role).toBe('company');
    });

    it('returns influencer role for influencer@gmail.com', async () => {
      const res = await mockApi.login({ email: 'influencer@gmail.com', password: '1234' });
      expect(res.success).toBe(true);
      expect(res.role).toBe('influencer');
    });

    it('returns admin role for admin@gmail.com', async () => {
      const res = await mockApi.login({ email: 'admin@gmail.com', password: '1234' });
      expect(res.success).toBe(true);
      expect(res.role).toBe('admin');
    });

    it('returns user object with company_id for empresa@gmail.com', async () => {
      const res = await mockApi.login({ email: 'empresa@gmail.com', password: '1234' });
      expect(res.user).toBeTruthy();
      expect(res.user.company_id).toBe('company-1');
    });

    it('returns user object with influencer_id for influencer@gmail.com', async () => {
      const res = await mockApi.login({ email: 'influencer@gmail.com', password: '1234' });
      expect(res.user).toBeTruthy();
      expect(res.user.influencer_id).toBe('influencer-1');
    });

    it('accepts any password (mock auth — no real validation)', async () => {
      const res = await mockApi.login({ email: 'empresa@gmail.com', password: 'wrong' });
      expect(res.success).toBe(true);
    });
  });

  describe('register()', () => {
    let restoreCompanies: () => void;
    let restoreWallets: () => void;
    let restoreInfluencers: () => void;
    let restoreSubs: () => void;
    let restoreUsers: () => void;

    beforeEach(() => {
      restoreCompanies   = arrayGuard(db.companies);
      restoreWallets     = arrayGuard(db.company_wallets);
      restoreInfluencers = arrayGuard(db.influencers);
      restoreSubs        = arrayGuard(db.influencer_subscriptions);
      restoreUsers       = arrayGuard(db.users);
    });

    afterEach(() => {
      restoreCompanies();
      restoreWallets();
      restoreInfluencers();
      restoreSubs();
      restoreUsers();
    });

    it('creates company + wallet (balance 0) and returns user with company_id', async () => {
      const res = await mockApi.register({
        email: 'newco@test.com',
        fullName: 'New Company SL',
        role: 'company',
      });

      expect(res.success).toBe(true);
      expect(res.user.company_id).toMatch(/^company-/);

      const company = db.companies.find((c: any) => c.id === res.user.company_id);
      expect(company).toBeTruthy();
      expect(company.name).toBe('New Company SL');

      const wallet = db.company_wallets.find((w: any) => w.company_id === res.user.company_id);
      expect(wallet).toBeTruthy();
      expect(wallet.balance).toBe(0);
    });

    it('creates influencer + Free subscription and returns user with influencer_id', async () => {
      const res = await mockApi.register({
        email: 'newinf@test.com',
        fullName: 'New Influencer',
        role: 'influencer',
      });

      expect(res.success).toBe(true);
      expect(res.user.influencer_id).toMatch(/^influencer-/);

      const influencer = db.influencers.find((i: any) => i.id === res.user.influencer_id);
      expect(influencer).toBeTruthy();
      expect(influencer.full_name).toBe('New Influencer');

      const sub = db.influencer_subscriptions.find(
        (s: any) => s.influencer_id === res.user.influencer_id
      );
      expect(sub).toBeTruthy();
      expect(sub.plan_name).toBe('Free');
      expect(sub.status).toBe('active');
    });
  });
});

// ─── Company module ──────────────────────────────────────────────────────────

describe('Company module', () => {
  describe('getWallet()', () => {
    it('returns wallet for company-1', async () => {
      const res = await mockApi.getWallet('company-1');
      expect(res.success).toBe(true);
      expect(res.wallet.company_id).toBe('company-1');
    });

    it('returns wallet_not_found for unknown company', async () => {
      const res = await mockApi.getWallet('nonexistent');
      expect(res.success).toBe(false);
      expect(res.error).toBe('wallet_not_found');
    });
  });

  describe('purchaseCredits()', () => {
    let initialBalance: number;

    beforeEach(() => { initialBalance = wallet2().balance; });
    afterEach(() => { wallet2().balance = initialBalance; arrayGuard(db.wallet_transactions)(); });

    it('increases wallet balance by the purchased amount', async () => {
      const res = await mockApi.purchaseCredits('company-2', 50);
      expect(res.success).toBe(true);
      expect(res.wallet.balance).toBe(initialBalance + 50);
    });

    it('adds a purchase transaction record', async () => {
      const txCountBefore = db.wallet_transactions.filter(
        (t: any) => t.wallet_id === 'wallet-2'
      ).length;
      await mockApi.purchaseCredits('company-2', 100);
      const txCountAfter = db.wallet_transactions.filter(
        (t: any) => t.wallet_id === 'wallet-2'
      ).length;
      expect(txCountAfter).toBe(txCountBefore + 1);
    });
  });

  describe('processPayment()', () => {
    const validCard = { number: '4111111111111111', name: 'Test User', expiry: '12/28', cvv: '123' };
    const declineCard = { number: '4000000000000002', name: 'Test User', expiry: '12/28', cvv: '123' };
    let initialBalance: number;

    beforeEach(() => { initialBalance = wallet2().balance; });
    afterEach(() => { wallet2().balance = initialBalance; arrayGuard(db.wallet_transactions)(); });

    it('adds credits on successful payment', async () => {
      const res = await mockApi.processPayment('company-2', 100, validCard);
      expect(res.success).toBe(true);
      expect(res.wallet.balance).toBe(initialBalance + 100);
    });

    it('declines card 4000000000000002', async () => {
      const res = await mockApi.processPayment('company-2', 100, declineCard);
      expect(res.success).toBe(false);
      expect(res.error).toBe('card_declined');
    });

    it('rejects card numbers shorter than 13 digits', async () => {
      const res = await mockApi.processPayment('company-2', 100, {
        ...validCard,
        number: '411111111',
      });
      expect(res.success).toBe(false);
      expect(res.error).toBe('invalid_card');
    });
  });

  describe('listCampaigns()', () => {
    it('returns all campaigns for company-1', async () => {
      const res = await mockApi.listCampaigns('company-1');
      expect(res.success).toBe(true);
      expect(res.campaigns.length).toBeGreaterThanOrEqual(3);
      expect(res.campaigns.every((c: any) => c.company_id === 'company-1')).toBe(true);
    });

    it('returns empty list for company with no campaigns (company-2)', async () => {
      const res = await mockApi.listCampaigns('company-2');
      expect(res.success).toBe(true);
      expect(res.campaigns.length).toBe(0);
    });
  });

  describe('createCampaign()', () => {
    let restoreCampaigns: () => void;
    let restoreTx: () => void;
    let initialBalance: number;

    beforeEach(() => {
      restoreCampaigns = arrayGuard(db.campaigns);
      restoreTx        = arrayGuard(db.wallet_transactions);
      initialBalance   = wallet2().balance;
    });

    afterEach(() => {
      restoreCampaigns();
      restoreTx();
      wallet2().balance = initialBalance;
    });

    it('creates a campaign and deducts 10 credits', async () => {
      const res = await mockApi.createCampaign('company-2', {
        title: 'Test Campaign',
        objective: 'Awareness',
        budget: 500,
      });

      expect(res.success).toBe(true);
      expect(res.campaign.company_id).toBe('company-2');
      expect(res.campaign.title).toBe('Test Campaign');
      expect(wallet2().balance).toBe(initialBalance - 10);
    });

    it('returns insufficient_credits when balance < 10', async () => {
      wallet2().balance = 5;
      const res = await mockApi.createCampaign('company-2', { title: 'Too Expensive' });
      expect(res.success).toBe(false);
      expect(res.error).toBe('insufficient_credits');
    });
  });

  describe('inviteInfluencer()', () => {
    let restoreCi: () => void;
    let restoreConv: () => void;
    let restoreMsg: () => void;
    let restoreTx: () => void;
    let initialBalance: number;
    let createdCampaignId: string;

    beforeEach(async () => {
      // Create a fresh campaign on company-2 to invite against
      const res = await mockApi.createCampaign('company-2', { title: 'Invite Test', budget: 0 });
      createdCampaignId = res.campaign.id;

      restoreCi  = arrayGuard(db.campaign_influencers);
      restoreConv = arrayGuard(db.conversations);
      restoreMsg  = arrayGuard(db.messages);
      restoreTx   = arrayGuard(db.wallet_transactions);
      initialBalance = wallet2().balance;
    });

    afterEach(() => {
      restoreCi();
      restoreConv();
      restoreMsg();
      restoreTx();
      wallet2().balance = initialBalance;
      // remove the campaign created in beforeEach
      const idx = db.campaigns.findIndex((c: any) => c.id === createdCampaignId);
      if (idx > -1) db.campaigns.splice(idx, 1);
    });

    it('creates campaign_influencer + conversation and deducts 5 credits', async () => {
      const before = wallet2().balance;
      const res = await mockApi.inviteInfluencer(createdCampaignId, 'influencer-1');

      expect(res.success).toBe(true);
      expect(res.campaign_influencer.status).toBe('pending');
      expect(res.conversation).toBeTruthy();
      expect(wallet2().balance).toBe(before - 5);
    });

    it('creates a system message in the new conversation', async () => {
      const res = await mockApi.inviteInfluencer(createdCampaignId, 'influencer-2');
      const msgs = db.messages.filter(
        (m: any) => m.conversation_id === res.conversation.id && m.message_type === 'system'
      );
      expect(msgs.length).toBeGreaterThanOrEqual(1);
    });

    it('returns campaign_not_found for unknown campaign', async () => {
      const res = await mockApi.inviteInfluencer('nonexistent', 'influencer-1');
      expect(res.success).toBe(false);
      expect(res.error).toBe('campaign_not_found');
    });
  });

  describe('listCompanyConversations()', () => {
    it('returns conversations for all campaigns of company-1', async () => {
      const res = await mockApi.listCompanyConversations('company-1');
      expect(res.success).toBe(true);
      expect(res.items.length).toBeGreaterThanOrEqual(3); // conv-1, conv-2, conv-3
    });

    it('each item has ci, campaign, influencer, and lastMessage', async () => {
      const res = await mockApi.listCompanyConversations('company-1');
      for (const item of res.items) {
        expect(item.ci).toBeTruthy();
        expect(item.campaign).toBeTruthy();
        expect(item.influencer).toBeTruthy();
        // lastMessage may be null only if conversation has zero messages
        expect('lastMessage' in item).toBe(true);
      }
    });

    it('lastMessage is the most recent message by created_at', async () => {
      const res = await mockApi.listCompanyConversations('company-1');
      const conv1Item = res.items.find((i: any) => i.ci.id === 'ci-1');
      expect(conv1Item).toBeTruthy();
      // conv-1 messages: msg-1 (09:10:05) and msg-2 (09:15:00) — msg-2 is latest
      expect(conv1Item.lastMessage.id).toBe('msg-2');
    });

    it('returns empty list for company with no campaigns', async () => {
      const res = await mockApi.listCompanyConversations('company-2');
      expect(res.success).toBe(true);
      expect(res.items.length).toBe(0);
    });
  });

  describe('getCompany() / updateCompany()', () => {
    it('getCompany returns company data', async () => {
      const res = await mockApi.getCompany('company-1');
      expect(res.success).toBe(true);
      expect(res.company.name).toBe('Acme Corp');
    });

    it('updateCompany patches company fields', async () => {
      const original = { ...db.companies.find((c: any) => c.id === 'company-2') };
      const res = await mockApi.updateCompany('company-2', { name: 'Updated Beta', industry: 'SaaS' });
      expect(res.success).toBe(true);
      expect(res.company.name).toBe('Updated Beta');
      // restore
      Object.assign(db.companies.find((c: any) => c.id === 'company-2'), original);
    });
  });
});

// ─── Influencer module ───────────────────────────────────────────────────────

describe('Influencer module', () => {
  describe('getInfluencer()', () => {
    it('returns influencer-1 data', async () => {
      const res = await mockApi.getInfluencer('influencer-1');
      expect(res.success).toBe(true);
      expect(res.influencer.full_name).toBe('Sofia Perez');
      expect(res.influencer.niche).toBe('Moda');
    });

    it('returns success false for unknown influencer', async () => {
      const res = await mockApi.getInfluencer('nonexistent');
      expect(res.success).toBe(false);
    });
  });

  describe('getInfluencerSubscription()', () => {
    it('returns active Pro subscription for influencer-1', async () => {
      const res = await mockApi.getInfluencerSubscription('influencer-1');
      expect(res.success).toBe(true);
      expect(res.subscription.status).toBe('active');
      expect(res.subscription.plan_name).toBe('Pro');
    });

    it('returns expired subscription for influencer-2 (Carlos)', async () => {
      const res = await mockApi.getInfluencerSubscription('influencer-2');
      expect(res.success).toBe(true);
      expect(res.subscription.status).toBe('expired');
    });

    it('returns cancelled subscription for influencer-3 (Ana)', async () => {
      const res = await mockApi.getInfluencerSubscription('influencer-3');
      expect(res.success).toBe(true);
      expect(res.subscription.status).toBe('cancelled');
    });
  });

  describe('listCampaignInfluencers()', () => {
    it('returns all campaign-influencer records for influencer-1', async () => {
      const res = await mockApi.listCampaignInfluencers('influencer-1');
      expect(res.success).toBe(true);
      expect(res.items.length).toBeGreaterThanOrEqual(3); // ci-1, ci-2, ci-3
    });

    it('enriches each item with campaign, company, brief, conversation, submissions, metrics', async () => {
      const res = await mockApi.listCampaignInfluencers('influencer-1');
      for (const item of res.items) {
        expect(item.campaign).toBeTruthy();
        expect(item.company).toBeTruthy();
        expect('brief' in item).toBe(true);
        expect('conversation' in item).toBe(true);
        expect(Array.isArray(item.submissions)).toBe(true);
        expect('metrics' in item).toBe(true);
      }
    });

    it('ci-2 (accepted) has a linked conversation', async () => {
      const res = await mockApi.listCampaignInfluencers('influencer-1');
      const ci2 = res.items.find((i: any) => i.id === 'ci-2');
      expect(ci2?.conversation).toBeTruthy();
    });
  });

  describe('acceptInvitation() / rejectInvitation() / negotiateInvitation()', () => {
    let originalStatus: string;

    beforeEach(() => {
      originalStatus = db.campaign_influencers.find((ci: any) => ci.id === 'ci-1').status;
    });

    afterEach(() => {
      const ci = db.campaign_influencers.find((c: any) => c.id === 'ci-1');
      if (ci) ci.status = originalStatus;
      // remove system message added by status change
      arrayGuard(db.messages)();
    });

    it('acceptInvitation changes status to accepted', async () => {
      const res = await mockApi.acceptInvitation('ci-1');
      expect(res.success).toBe(true);
      expect(res.campaign_influencer.status).toBe('accepted');
    });

    it('rejectInvitation changes status to rejected', async () => {
      const res = await mockApi.rejectInvitation('ci-1');
      expect(res.success).toBe(true);
      expect(res.campaign_influencer.status).toBe('rejected');
    });

    it('negotiateInvitation changes status to negotiating', async () => {
      const res = await mockApi.negotiateInvitation('ci-1');
      expect(res.success).toBe(true);
      expect(res.campaign_influencer.status).toBe('negotiating');
    });

    it('updateCampaignInfluencerStatus returns error for unknown ci', async () => {
      const res = await mockApi.updateCampaignInfluencerStatus('nonexistent', 'accepted');
      expect(res.success).toBe(false);
      expect(res.error).toBe('campaign_influencer_not_found');
    });
  });

  describe('getConversationByCampaignInfluencer()', () => {
    it('returns conversation + messages for ci-1', async () => {
      const res = await mockApi.getConversationByCampaignInfluencer('ci-1');
      expect(res.success).toBe(true);
      expect(res.conversation.id).toBe('conv-1');
      expect(Array.isArray(res.messages)).toBe(true);
      expect(res.messages.length).toBeGreaterThanOrEqual(2);
    });

    it('returns conversation for ci-2 (previously missing)', async () => {
      const res = await mockApi.getConversationByCampaignInfluencer('ci-2');
      expect(res.success).toBe(true);
      expect(res.conversation.id).toBe('conv-2');
    });

    it('returns error for unknown ci', async () => {
      const res = await mockApi.getConversationByCampaignInfluencer('nonexistent');
      expect(res.success).toBe(false);
      expect(res.error).toBe('conversation_not_found');
    });
  });

  describe('postMessage()', () => {
    let restoreMsg: () => void;

    beforeEach(() => { restoreMsg = arrayGuard(db.messages); });
    afterEach(() => restoreMsg());

    it('adds a text message to conv-1', async () => {
      const countBefore = db.messages.filter((m: any) => m.conversation_id === 'conv-1').length;
      const res = await mockApi.postMessage('conv-1', 'influencer-1', 'influencer', 'Hola equipo!');
      expect(res.success).toBe(true);
      expect(res.message.content).toBe('Hola equipo!');
      const countAfter = db.messages.filter((m: any) => m.conversation_id === 'conv-1').length;
      expect(countAfter).toBe(countBefore + 1);
    });
  });

  describe('submitContent()', () => {
    let restoreSubs: () => void;

    beforeEach(() => { restoreSubs = arrayGuard(db.content_submissions); });
    afterEach(() => restoreSubs());

    it('creates a submission with status pending_review', async () => {
      const res = await mockApi.submitContent('ci-1', 'https://example.com/draft.mp4');
      expect(res.success).toBe(true);
      expect(res.submission.status).toBe('pending_review');
      expect(res.submission.content_url).toBe('https://example.com/draft.mp4');
    });
  });

  describe('listInfluencers()', () => {
    it('returns all influencers including influencer-3 (Ana)', async () => {
      const res = await mockApi.listInfluencers();
      expect(res.success).toBe(true);
      expect(res.influencers.length).toBeGreaterThanOrEqual(3);
      const names = res.influencers.map((i: any) => i.full_name);
      expect(names).toContain('Sofia Perez');
      expect(names).toContain('Ana Garcia');
    });
  });
});
