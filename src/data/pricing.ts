import type { ToolDefinition, ToolId } from '@/types';

/**
 * PRICING DATA — Verified May 2026
 * All prices in USD/month per seat unless noted.
 * See PRICING_DATA.md for full source citations.
 */
export const TOOLS: ToolDefinition[] = [
  // ─── Cursor ─────────────────────────────────────────────────────────────────
  {
    id: 'cursor',
    name: 'Cursor',
    vendor: 'Anysphere',
    category: 'coding',
    logoColor: '#000000',
    plans: [
      {
        id: 'cursor_hobby',
        name: 'Hobby',
        pricePerSeat: 0,
        features: ['2000 completions/month', '50 slow premium requests'],
        bestFor: ['coding'],
      },
      {
        id: 'cursor_pro',
        name: 'Pro',
        pricePerSeat: 20,
        features: ['Unlimited completions', '500 fast premium requests/month', 'Unlimited slow requests'],
        bestFor: ['coding'],
      },
      {
        id: 'cursor_business',
        name: 'Business',
        pricePerSeat: 40,
        minSeats: 1,
        features: ['Everything in Pro', 'SSO', 'Admin dashboard', 'Usage analytics', 'Zero data retention'],
        bestFor: ['coding'],
      },
      {
        id: 'cursor_enterprise',
        name: 'Enterprise',
        pricePerSeat: 0,
        isEnterprise: true,
        features: ['Custom contracts', 'SLA', 'Dedicated support'],
        bestFor: ['coding'],
      },
    ],
  },

  // ─── GitHub Copilot ───────────────────────────────────────────────────────
  {
    id: 'github_copilot',
    name: 'GitHub Copilot',
    vendor: 'GitHub (Microsoft)',
    category: 'coding',
    logoColor: '#24292F',
    plans: [
      {
        id: 'copilot_individual',
        name: 'Individual',
        pricePerSeat: 10,
        features: ['Code completions', 'Chat in IDE', 'CLI assistance'],
        bestFor: ['coding'],
      },
      {
        id: 'copilot_business',
        name: 'Business',
        pricePerSeat: 19,
        minSeats: 1,
        features: ['Everything in Individual', 'Organization management', 'Audit logs', 'Policy controls'],
        bestFor: ['coding'],
      },
      {
        id: 'copilot_enterprise',
        name: 'Enterprise',
        pricePerSeat: 39,
        minSeats: 1,
        features: ['Everything in Business', 'Customized AI based on your codebase', 'Fine-tuned models', 'Pull request summaries'],
        bestFor: ['coding'],
      },
    ],
  },

  // ─── Claude ───────────────────────────────────────────────────────────────
  {
    id: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    category: 'chat',
    logoColor: '#D4A882',
    plans: [
      {
        id: 'claude_free',
        name: 'Free',
        pricePerSeat: 0,
        features: ['Limited Claude access', 'Slower response times'],
        bestFor: ['writing', 'research', 'mixed'],
      },
      {
        id: 'claude_pro',
        name: 'Pro',
        pricePerSeat: 20,
        features: ['5x more usage than Free', 'Priority bandwidth', 'Early access to features'],
        bestFor: ['writing', 'research', 'mixed', 'coding'],
      },
      {
        id: 'claude_max_5x',
        name: 'Max (5x)',
        pricePerSeat: 100,
        features: ['5x usage vs Pro', 'Priority access', 'Extended thinking'],
        bestFor: ['research', 'data', 'mixed'],
      },
      {
        id: 'claude_max_20x',
        name: 'Max (20x)',
        pricePerSeat: 200,
        features: ['20x usage vs Pro', 'Priority access', 'Extended thinking'],
        bestFor: ['research', 'data'],
      },
      {
        id: 'claude_team',
        name: 'Team',
        pricePerSeat: 30,
        minSeats: 2,
        features: ['Higher rate limits than Pro', 'Central billing', 'Admin console'],
        bestFor: ['writing', 'research', 'mixed', 'coding'],
      },
      {
        id: 'claude_enterprise',
        name: 'Enterprise',
        pricePerSeat: 0,
        isEnterprise: true,
        features: ['Custom usage limits', 'SSO', 'Audit logs', 'Custom models'],
        bestFor: ['writing', 'research', 'mixed', 'coding', 'data'],
      },
      {
        id: 'claude_api',
        name: 'API Direct',
        pricePerSeat: 0,
        isUsageBased: true,
        features: ['Pay per token', 'Full API access', 'No seat limits'],
        bestFor: ['coding', 'data'],
      },
    ],
  },

  // ─── ChatGPT ─────────────────────────────────────────────────────────────
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    category: 'chat',
    logoColor: '#10A37F',
    plans: [
      {
        id: 'chatgpt_free',
        name: 'Free',
        pricePerSeat: 0,
        features: ['GPT-4o mini', 'Limited GPT-4o', 'Basic tools'],
        bestFor: ['writing', 'research', 'mixed'],
      },
      {
        id: 'chatgpt_plus',
        name: 'Plus',
        pricePerSeat: 20,
        features: ['GPT-4o', 'Advanced data analysis', 'DALL-E', 'Custom GPTs'],
        bestFor: ['writing', 'research', 'mixed', 'data'],
      },
      {
        id: 'chatgpt_team',
        name: 'Team',
        pricePerSeat: 30,
        minSeats: 2,
        features: ['Everything in Plus', 'Workspace admin', 'Team data excluded from training', 'GPTs for team'],
        bestFor: ['writing', 'research', 'mixed', 'data'],
      },
      {
        id: 'chatgpt_enterprise',
        name: 'Enterprise',
        pricePerSeat: 0,
        isEnterprise: true,
        features: ['Unlimited GPT-4o', 'SSO', 'Advanced security', 'Admin controls'],
        bestFor: ['writing', 'research', 'mixed', 'data', 'coding'],
      },
      {
        id: 'chatgpt_api',
        name: 'API Direct',
        pricePerSeat: 0,
        isUsageBased: true,
        features: ['Pay per token', 'Full API access', 'All models'],
        bestFor: ['coding', 'data'],
      },
    ],
  },

  // ─── Anthropic API Direct ────────────────────────────────────────────────
  {
    id: 'anthropic_api',
    name: 'Anthropic API',
    vendor: 'Anthropic',
    category: 'api',
    logoColor: '#D4A882',
    plans: [
      {
        id: 'anthropic_api_direct',
        name: 'API (Pay-as-you-go)',
        pricePerSeat: 0,
        isUsageBased: true,
        features: ['claude-3-5-sonnet: $3/MTok in, $15/MTok out', 'claude-3-haiku: $0.25/MTok in, $1.25/MTok out', 'Batches API for 50% discount'],
        bestFor: ['coding', 'data', 'research'],
      },
    ],
  },

  // ─── OpenAI API Direct ───────────────────────────────────────────────────
  {
    id: 'openai_api',
    name: 'OpenAI API',
    vendor: 'OpenAI',
    category: 'api',
    logoColor: '#10A37F',
    plans: [
      {
        id: 'openai_api_direct',
        name: 'API (Pay-as-you-go)',
        pricePerSeat: 0,
        isUsageBased: true,
        features: ['gpt-4o: $2.50/MTok in, $10/MTok out', 'gpt-4o-mini: $0.15/MTok in, $0.60/MTok out', 'o1: $15/MTok in, $60/MTok out'],
        bestFor: ['coding', 'data', 'research'],
      },
    ],
  },

  // ─── Gemini ──────────────────────────────────────────────────────────────
  {
    id: 'gemini',
    name: 'Gemini',
    vendor: 'Google',
    category: 'chat',
    logoColor: '#4285F4',
    plans: [
      {
        id: 'gemini_free',
        name: 'Free (Gemini.google.com)',
        pricePerSeat: 0,
        features: ['Gemini 1.5 Flash', 'Limited Gemini 1.5 Pro access', '1M token context'],
        bestFor: ['writing', 'research', 'mixed'],
      },
      {
        id: 'gemini_advanced',
        name: 'Advanced (Google One AI Premium)',
        pricePerSeat: 21.99,
        features: ['Gemini 1.5 Ultra', '2TB Google One storage', 'Integration with Google apps', 'Deep Research'],
        bestFor: ['writing', 'research', 'mixed', 'data'],
      },
      {
        id: 'gemini_business',
        name: 'Gemini for Google Workspace Business',
        pricePerSeat: 20,
        minSeats: 1,
        features: ['Gemini in Gmail, Docs, Sheets', 'Enterprise security', 'Admin controls'],
        bestFor: ['writing', 'mixed'],
      },
      {
        id: 'gemini_api',
        name: 'API (Google AI Studio)',
        pricePerSeat: 0,
        isUsageBased: true,
        features: ['Gemini 1.5 Flash free tier: 15 req/min', 'Pay-as-you-go after free tier', '1M context window'],
        bestFor: ['coding', 'data'],
      },
    ],
  },

  // ─── Windsurf ─────────────────────────────────────────────────────────────
  {
    id: 'windsurf',
    name: 'Windsurf',
    vendor: 'Codeium',
    category: 'coding',
    logoColor: '#5B8AF5',
    plans: [
      {
        id: 'windsurf_free',
        name: 'Free',
        pricePerSeat: 0,
        features: ['Cascade (limited)', 'Basic code completions', '2 week trial of Pro features'],
        bestFor: ['coding'],
      },
      {
        id: 'windsurf_pro',
        name: 'Pro',
        pricePerSeat: 15,
        features: ['Unlimited Cascade base model', '500 monthly premium model credits', 'Priority support'],
        bestFor: ['coding'],
      },
      {
        id: 'windsurf_team',
        name: 'Teams',
        pricePerSeat: 35,
        minSeats: 2,
        features: ['Everything in Pro', 'Team management', 'SSO', 'Priority support', 'Analytics'],
        bestFor: ['coding'],
      },
    ],
  },
];

// Helper map for fast lookup
export const TOOL_MAP = new Map<ToolId, ToolDefinition>(
  TOOLS.map((t) => [t.id, t])
);

export function getToolById(id: ToolId): ToolDefinition | undefined {
  return TOOL_MAP.get(id);
}

export function getPlanById(toolId: ToolId, planId: string) {
  return getToolById(toolId)?.plans.find((p) => p.id === planId);
}
