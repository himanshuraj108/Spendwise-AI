// ─── Tool & Plan Types ────────────────────────────────────────────────────────

export type ToolId =
  | 'cursor'
  | 'github_copilot'
  | 'claude'
  | 'chatgpt'
  | 'anthropic_api'
  | 'openai_api'
  | 'gemini'
  | 'windsurf';

export type UseCase = 'coding' | 'writing' | 'data' | 'research' | 'mixed';

export type PlanId = string;

export interface Plan {
  id: PlanId;
  name: string;
  pricePerSeat: number; // USD/month
  minSeats?: number;
  maxSeats?: number;
  isEnterprise?: boolean; // contact for pricing
  isUsageBased?: boolean;
  features?: string[];
  bestFor?: UseCase[];
}

export interface ToolDefinition {
  id: ToolId;
  name: string;
  vendor: string;
  category: 'coding' | 'chat' | 'api';
  logoColor: string;
  plans: Plan[];
}

// ─── Form / Input Types ───────────────────────────────────────────────────────

export interface ToolEntry {
  toolId: ToolId;
  planId: PlanId;
  seats: number;
  monthlySpend: number; // what user is actually paying
}

export interface AuditInput {
  teamSize: number;
  useCase: UseCase;
  tools: ToolEntry[];
}

// ─── Audit Engine Output ──────────────────────────────────────────────────────

export type RecommendationType =
  | 'downgrade_plan'
  | 'upgrade_plan'
  | 'reduce_seats'
  | 'switch_tool'
  | 'use_credits'
  | 'already_optimal';

export interface Recommendation {
  type: RecommendationType;
  label: string;
  description: string; // 1-sentence defensible reason
  suggestedPlanId?: PlanId;
  suggestedToolId?: ToolId;
  monthlySavings: number; // positive = savings, 0 = no change
}

export interface ToolAuditResult {
  toolId: ToolId;
  toolName: string;
  currentPlanId: PlanId;
  currentPlanName: string;
  currentMonthlyCost: number;
  recommendations: Recommendation[];
  bestRecommendation: Recommendation;
  projectedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  isOptimal: boolean;
}

export interface AuditResult {
  input: AuditInput;
  toolResults: ToolAuditResult[];
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  totalCurrentSpend: number;
  totalProjectedSpend: number;
  savingsTier: 'none' | 'low' | 'medium' | 'high'; // <$0, <$100, <$500, >=$500
  credexRecommended: boolean; // true if savings >= $500/mo
  generatedAt: string; // ISO timestamp
}

// ─── Supabase DB Types ────────────────────────────────────────────────────────

export interface DbAudit {
  id: string;
  public_id: string;
  input_data: AuditInput;
  result_data: AuditResult;
  total_monthly_savings: number;
  total_annual_savings: number;
  created_at: string;
}

export interface DbLead {
  id: string;
  audit_id: string;
  email: string;
  company?: string;
  role?: string;
  team_size?: number;
  created_at: string;
}

// ─── API Types ────────────────────────────────────────────────────────────────

export interface CreateAuditRequest {
  input: AuditInput;
}

export interface CreateAuditResponse {
  publicId: string;
  result: AuditResult;
}

export interface CreateLeadRequest {
  auditPublicId: string;
  email: string;
  company?: string;
  role?: string;
  teamSize?: number;
  honeypot?: string; // must be empty
}

export interface SummaryRequest {
  auditResult: AuditResult;
}

export interface SummaryResponse {
  summary: string;
  isAiGenerated: boolean;
}

// ─── Public Shareable Audit (PII stripped) ────────────────────────────────────

export interface PublicAuditData {
  publicId: string;
  toolResults: ToolAuditResult[];
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  totalCurrentSpend: number;
  savingsTier: AuditResult['savingsTier'];
  credexRecommended: boolean;
  useCase: UseCase;
  teamSize: number;
  generatedAt: string;
}
