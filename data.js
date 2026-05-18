// Datos de prueba que simulan la base de datos para desarrollo frontend
// Estructura basada en el DBML de claude.md

const db = {
  companies: [
    {
      id: 'company-1',
      name: 'Acme Corp',
      email: 'acme@example.com',
      industry: 'Retail',
      created_at: '2026-05-18T08:00:00Z'
    },
    // company-2: isolated seed for mutation tests (no campaigns, clean wallet)
    {
      id: 'company-2',
      name: 'Beta Industries',
      email: 'beta@example.com',
      industry: 'Tech',
      created_at: '2026-05-18T08:00:00Z'
    }
  ],

  company_wallets: [
    {
      id: 'wallet-1',
      company_id: 'company-1',
      balance: 100,
      updated_at: '2026-05-18T08:00:00Z'
    },
    {
      id: 'wallet-2',
      company_id: 'company-2',
      balance: 200,
      updated_at: '2026-05-18T08:00:00Z'
    }
  ],

  wallet_transactions: [
    {
      id: 'tx-1',
      wallet_id: 'wallet-1',
      amount: 100,
      transaction_type: 'purchase',
      created_at: '2026-05-18T08:00:00Z'
    },
    {
      id: 'tx-2',
      wallet_id: 'wallet-2',
      amount: 200,
      transaction_type: 'purchase',
      created_at: '2026-05-18T08:00:00Z'
    }
  ],

  influencers: [
    {
      id: 'influencer-1',
      full_name: 'Sofia Perez',
      email: 'sofia@example.com',
      followers: 25000,
      engagement_rate: 0.045,
      niche: 'Moda',
      media_kit_url: 'https://example.com/media/sofia-kit.pdf',
      created_at: '2026-05-10T10:00:00Z'
    },
    {
      id: 'influencer-2',
      full_name: 'Carlos Ruiz',
      email: 'carlos@example.com',
      followers: 8000,
      engagement_rate: 0.032,
      niche: 'Fitness',
      media_kit_url: '',
      created_at: '2026-04-20T09:00:00Z'
    },
    // influencer-3: expired subscription — to test subscription gating
    {
      id: 'influencer-3',
      full_name: 'Ana Garcia',
      email: 'ana@example.com',
      followers: 15000,
      engagement_rate: 0.038,
      niche: 'Belleza',
      media_kit_url: '',
      created_at: '2026-03-10T10:00:00Z'
    }
  ],

  influencer_subscriptions: [
    {
      id: 'sub-1',
      influencer_id: 'influencer-1',
      plan_name: 'Pro',
      price: 50,
      status: 'active',
      expires_at: '2026-06-10T00:00:00Z',
      created_at: '2026-05-10T10:00:00Z'
    },
    {
      id: 'sub-2',
      influencer_id: 'influencer-2',
      plan_name: 'Free',
      price: 0,
      status: 'expired',
      expires_at: '2026-05-01T00:00:00Z',
      created_at: '2026-04-20T09:00:00Z'
    },
    {
      id: 'sub-3',
      influencer_id: 'influencer-3',
      plan_name: 'Pro',
      price: 50,
      status: 'cancelled',
      expires_at: '2026-04-15T00:00:00Z',
      created_at: '2026-03-10T10:00:00Z'
    }
  ],

  campaigns: [
    {
      id: 'campaign-1',
      company_id: 'company-1',
      title: 'Spring Launch',
      objective: 'Brand awareness',
      budget: 1000,
      credits_used: 10,
      status: 'draft',
      created_at: '2026-05-18T09:00:00Z'
    },
    {
      id: 'campaign-2',
      company_id: 'company-1',
      title: 'Summer Sale',
      objective: 'Conversions',
      budget: 1800,
      credits_used: 15,
      status: 'active',
      created_at: '2026-05-15T11:00:00Z'
    },
    {
      id: 'campaign-3',
      company_id: 'company-1',
      title: 'Fitness Collab',
      objective: 'Engagement',
      budget: 800,
      credits_used: 8,
      status: 'active',
      created_at: '2026-05-14T16:30:00Z'
    }
  ],

  campaign_briefs: [
    {
      id: 'brief-1',
      campaign_id: 'campaign-1',
      target: 'Women 18-34, interesados en moda',
      key_message: 'Nueva colección primavera',
      call_to_action: 'Compra ahora en acme.example',
      hashtags: '#AcmeSpring #ModaAcme',
      deliverables_description: '1 post + 2 stories',
      restrictions: 'No mostrar competidoras'
    }
  ],

  campaign_influencers: [
    {
      id: 'ci-1',
      campaign_id: 'campaign-1',
      influencer_id: 'influencer-1',
      status: 'pending',
      created_at: '2026-05-18T09:10:00Z',
      updated_at: '2026-05-18T09:10:00Z'
    },
    {
      id: 'ci-2',
      campaign_id: 'campaign-2',
      influencer_id: 'influencer-1',
      status: 'accepted',
      created_at: '2026-05-16T12:10:00Z',
      updated_at: '2026-05-17T08:10:00Z'
    },
    {
      id: 'ci-3',
      campaign_id: 'campaign-3',
      influencer_id: 'influencer-1',
      status: 'negotiating',
      created_at: '2026-05-17T18:00:00Z',
      updated_at: '2026-05-18T07:00:00Z'
    }
  ],

  content_submissions: [
    {
      id: 'submission-1',
      campaign_influencer_id: 'ci-2',
      content_url: 'https://example.com/drafts/summer-sale-v1.mp4',
      status: 'approved',
      feedback: 'Aprobado sin cambios',
      created_at: '2026-05-17T10:00:00Z'
    },
    {
      id: 'submission-2',
      campaign_influencer_id: 'ci-3',
      content_url: 'https://example.com/drafts/fitness-collab-v1.mp4',
      status: 'changes_requested',
      feedback: 'Ajustar CTA y reducir duración del video',
      created_at: '2026-05-18T09:30:00Z'
    }
  ],

  performance_metrics: [
    {
      id: 'metrics-1',
      campaign_influencer_id: 'ci-1',
      clicks: 0,
      reach: 0,
      conversions: 0,
      updated_at: '2026-05-18T09:10:00Z'
    },
    {
      id: 'metrics-2',
      campaign_influencer_id: 'ci-2',
      clicks: 320,
      reach: 12500,
      conversions: 18,
      updated_at: '2026-05-17T20:00:00Z'
    },
    {
      id: 'metrics-3',
      campaign_influencer_id: 'ci-3',
      clicks: 145,
      reach: 7200,
      conversions: 7,
      updated_at: '2026-05-18T08:45:00Z'
    }
  ],

  conversations: [
    {
      id: 'conv-1',
      campaign_influencer_id: 'ci-1',
      created_at: '2026-05-18T09:10:00Z'
    },
    // conv-2/conv-3: were missing — every invite must create a conversation
    {
      id: 'conv-2',
      campaign_influencer_id: 'ci-2',
      created_at: '2026-05-16T12:10:00Z'
    },
    {
      id: 'conv-3',
      campaign_influencer_id: 'ci-3',
      created_at: '2026-05-17T18:00:00Z'
    }
  ],

  messages: [
    {
      id: 'msg-1',
      conversation_id: 'conv-1',
      sender_id: 'company-1',
      sender_type: 'company',
      message_type: 'system',
      content: 'Invitación enviada a Sofia Perez',
      created_at: '2026-05-18T09:10:05Z'
    },
    {
      id: 'msg-2',
      conversation_id: 'conv-1',
      sender_id: 'influencer-1',
      sender_type: 'influencer',
      message_type: 'text',
      content: 'Gracias, reviso el brief y te confirmo.',
      created_at: '2026-05-18T09:15:00Z'
    },
    {
      id: 'msg-3',
      conversation_id: 'conv-2',
      sender_id: 'company-1',
      sender_type: 'company',
      message_type: 'system',
      content: 'Invitación enviada a Sofia Perez',
      created_at: '2026-05-16T12:10:05Z'
    },
    {
      id: 'msg-4',
      conversation_id: 'conv-2',
      sender_id: 'influencer-1',
      sender_type: 'influencer',
      message_type: 'text',
      content: 'Acepto la colaboración. ¿Cuándo iniciamos?',
      created_at: '2026-05-16T13:00:00Z'
    },
    {
      id: 'msg-5',
      conversation_id: 'conv-3',
      sender_id: 'company-1',
      sender_type: 'company',
      message_type: 'system',
      content: 'Invitación enviada a Sofia Perez',
      created_at: '2026-05-17T18:00:05Z'
    },
    {
      id: 'msg-6',
      conversation_id: 'conv-3',
      sender_id: 'influencer-1',
      sender_type: 'influencer',
      message_type: 'text',
      content: 'Me interesa pero quisiera negociar el alcance.',
      created_at: '2026-05-17T19:30:00Z'
    }
  ],

  users: [
    // login quick-fill credentials (empresa@gmail.com, influencer@gmail.com, admin@gmail.com)
    {
      id: 'user-empresa-1',
      email: 'empresa@gmail.com',
      role: 'company',
      company_id: 'company-1'
    },
    {
      id: 'user-influencer-test',
      email: 'influencer@gmail.com',
      role: 'influencer',
      influencer_id: 'influencer-1'
    },
    {
      id: 'user-admin-1',
      email: 'admin@gmail.com',
      role: 'admin'
    },
    {
      id: 'user-company-1',
      email: 'acme-admin@example.com',
      role: 'company_admin',
      company_id: 'company-1'
    },
    {
      id: 'user-influencer-1',
      email: 'sofia@example.com',
      role: 'influencer',
      influencer_id: 'influencer-1'
    },
    {
      id: 'user-company-2',
      email: 'beta@example.com',
      role: 'company',
      company_id: 'company-2'
    }
  ]
};

export default db;
