/** DreamCo 65-division fleet registry.
 * Every division can route through Buddy, train in Bootcamp, and own tasks.
 */

export type DivisionStatus = 'Active' | 'Bootcamp' | 'Scaffold' | 'Online';

export type Division = {
  id: string;
  name: string;
  group: string;
  status: DivisionStatus;
  mission: string;
  helps: string[];
  specialistBotIds: string[];
  bootcampTracks: Array<'token' | 'tokenizer' | 'weights' | 'benchmark'>;
  priority: 'High' | 'Medium' | 'Low';
};

/** Canonical 65 divisions — one empire, no second OS */
export const divisions: Division[] = [
  // Core orchestration (1-8)
  { id: 'masterbot', name: 'MasterBot', group: 'Core', status: 'Online', mission: 'Fleet command and division orchestration.', helps: ['Route missions', 'Prioritize divisions', 'Escalate blockers'], specialistBotIds: ['buddyai', 'buildbot'], bootcampTracks: ['token', 'tokenizer', 'weights', 'benchmark'], priority: 'High' },
  { id: 'buddyai-div', name: 'BuddyAI Division', group: 'Core', status: 'Online', mission: 'Central routing, memory, and workflow handoff.', helps: ['Intent routing', 'Multi-bot workflows', 'Context retention'], specialistBotIds: ['buddyai'], bootcampTracks: ['token', 'tokenizer', 'benchmark'], priority: 'High' },
  { id: 'empire-hq', name: 'Empire HQ', group: 'Core', status: 'Online', mission: 'Operator dashboard, stages, and system map.', helps: ['Visibility', 'Actions board', 'Plugin registry'], specialistBotIds: ['buddyai', 'buildbot'], bootcampTracks: ['benchmark'], priority: 'High' },
  { id: 'command-center-div', name: 'Command Center', group: 'Core', status: 'Active', mission: 'Live control surface for fleet status.', helps: ['Status boards', 'Go-live checks', 'Pages backend'], specialistBotIds: ['buildbot'], bootcampTracks: ['benchmark'], priority: 'High' },
  { id: 'safety-gate', name: 'Safety Gate', group: 'Core', status: 'Active', mission: 'Block unsafe merges and critical failures.', helps: ['Pre-merge gates', 'Hard rejection rules', 'Audit trails'], specialistBotIds: ['buildbot'], bootcampTracks: ['benchmark', 'weights'], priority: 'High' },
  { id: 'fleet-debugger', name: 'Fleet Debugger', group: 'Core', status: 'Active', mission: 'Diagnose broken bots and pipelines.', helps: ['Root-cause logs', 'CI failure triage', 'Hotfix plans'], specialistBotIds: ['buildbot', 'buddyai'], bootcampTracks: ['token', 'benchmark'], priority: 'High' },
  { id: 'repo-scanner', name: 'Repo Scanner', group: 'Core', status: 'Active', mission: 'Scan repositories for structure and debt.', helps: ['Inventory code', 'Flag placeholders', 'Map divisions'], specialistBotIds: ['buildbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'systems-builder', name: 'Systems Builder', group: 'Core', status: 'Active', mission: 'Assemble systems from existing pieces.', helps: ['Compose pipelines', 'Reuse modules', 'Avoid forked OS'], specialistBotIds: ['buddyai', 'buildbot'], bootcampTracks: ['tokenizer', 'weights'], priority: 'High' },

  // Real estate (9-14)
  { id: 'real-estate', name: 'Real Estate Bots', group: 'Real Estate', status: 'Bootcamp', mission: 'Property analysis, listings, and investor ops.', helps: ['Deal screens', 'Comps', 'Lead capture'], specialistBotIds: ['dealanalyzer', 'buddyai'], bootcampTracks: ['token', 'tokenizer', 'benchmark'], priority: 'High' },
  { id: 'property-analyzer', name: 'Property Analyzer', group: 'Real Estate', status: 'Bootcamp', mission: 'Score properties on cash flow and risk.', helps: ['Cap rate models', 'Rehab estimates', 'Market comps'], specialistBotIds: ['dealanalyzer'], bootcampTracks: ['token', 'benchmark'], priority: 'High' },
  { id: 'listing-ops', name: 'Listing Ops', group: 'Real Estate', status: 'Scaffold', mission: 'Generate and refresh listing copy.', helps: ['MLS-style blurbs', 'Photo captions', 'CTA variants'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'tokenizer'], priority: 'Medium' },
  { id: 'investor-crm', name: 'Investor CRM', group: 'Real Estate', status: 'Scaffold', mission: 'Track investor relationships and follow-ups.', helps: ['Pipeline stages', 'Touch reminders', 'Deal matching'], specialistBotIds: ['dealanalyzer', 'buddyai'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'title-checklist', name: 'Title & Closing Checklist', group: 'Real Estate', status: 'Scaffold', mission: 'Closing readiness checklists.', helps: ['Doc lists', 'Risk flags', 'Timeline alerts'], specialistBotIds: ['dealanalyzer'], bootcampTracks: ['benchmark'], priority: 'Low' },
  { id: 'rental-ops', name: 'Rental Ops', group: 'Real Estate', status: 'Scaffold', mission: 'Tenant and maintenance workflows.', helps: ['Lease summaries', 'Work orders', 'Rent reminders'], specialistBotIds: ['buddyai', 'contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },

  // Side hustle / Fiverr (15-22)
  { id: 'fiverr-bots', name: 'Fiverr / Side Hustle Bots', group: 'Side Hustle', status: 'Bootcamp', mission: 'Gig discovery, proposals, and delivery templates.', helps: ['Gig research', 'Proposal drafts', 'Delivery checklists'], specialistBotIds: ['contentbot', 'dealanalyzer'], bootcampTracks: ['token', 'tokenizer', 'benchmark'], priority: 'High' },
  { id: 'gig-scorer', name: 'Gig Scorer', group: 'Side Hustle', status: 'Bootcamp', mission: 'Rank gigs by effort vs payout.', helps: ['ROI scoring', 'Time estimates', 'Competition notes'], specialistBotIds: ['dealanalyzer'], bootcampTracks: ['token', 'benchmark'], priority: 'High' },
  { id: 'proposal-writer', name: 'Proposal Writer', group: 'Side Hustle', status: 'Active', mission: 'Fast, on-brand proposals.', helps: ['Templates', 'Personalization', 'Follow-up lines'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'tokenizer'], priority: 'High' },
  { id: 'delivery-pack', name: 'Delivery Pack', group: 'Side Hustle', status: 'Scaffold', mission: 'Standardize client deliverables.', helps: ['File structure', 'QA checklist', 'Handoff notes'], specialistBotIds: ['buildbot', 'contentbot'], bootcampTracks: ['benchmark'], priority: 'Medium' },
  { id: 'upwork-ops', name: 'Upwork Ops', group: 'Side Hustle', status: 'Scaffold', mission: 'Upwork-specific bid and contract flows.', helps: ['Job filters', 'Bid variants', 'Contract terms'], specialistBotIds: ['dealanalyzer', 'contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'productized-service', name: 'Productized Service', group: 'Side Hustle', status: 'Scaffold', mission: 'Turn skills into fixed-scope offers.', helps: ['Scope boxes', 'Pricing tiers', 'Onboarding'], specialistBotIds: ['contentbot', 'dealanalyzer'], bootcampTracks: ['token', 'weights'], priority: 'Medium' },
  { id: 'affiliate-ops', name: 'Affiliate Ops', group: 'Side Hustle', status: 'Scaffold', mission: 'Track and optimize affiliate funnels.', helps: ['Link maps', 'Creative tests', 'Payout notes'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Low' },
  { id: 'micro-saas', name: 'Micro-SaaS Launch', group: 'Side Hustle', status: 'Bootcamp', mission: 'Ship small paid tools fast.', helps: ['MVP scope', 'Landing copy', 'Billing checklist'], specialistBotIds: ['buildbot', 'contentbot', 'dealanalyzer'], bootcampTracks: ['token', 'tokenizer', 'weights', 'benchmark'], priority: 'High' },

  // Marketing (23-30)
  { id: 'marketing-bots', name: 'Marketing Bots', group: 'Marketing', status: 'Bootcamp', mission: 'Campaigns, funnels, and conversion assets.', helps: ['Campaign plans', 'Creative briefs', 'Channel mix'], specialistBotIds: ['contentbot', 'dealanalyzer'], bootcampTracks: ['token', 'tokenizer', 'benchmark'], priority: 'High' },
  { id: 'content-calendar', name: 'Content Calendar', group: 'Marketing', status: 'Active', mission: 'Plan and sequence content.', helps: ['2-week plans', 'Theme batches', 'Approval gates'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'High' },
  { id: 'social-ops', name: 'Social Ops', group: 'Marketing', status: 'Bootcamp', mission: 'Platform-native posts and threads.', helps: ['Post variants', 'Hook tests', 'CTA library'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'tokenizer'], priority: 'High' },
  { id: 'email-sequences', name: 'Email Sequences', group: 'Marketing', status: 'Scaffold', mission: 'Nurture and launch sequences.', helps: ['Welcome series', 'Launch drip', 'Re-engage'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'seo-ops', name: 'SEO Ops', group: 'Marketing', status: 'Scaffold', mission: 'On-page and topic clusters.', helps: ['Keyword maps', 'Outline briefs', 'Meta drafts'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'tokenizer'], priority: 'Medium' },
  { id: 'ads-ops', name: 'Ads Ops', group: 'Marketing', status: 'Scaffold', mission: 'Paid creative and angle tests.', helps: ['Ad angles', 'Audience notes', 'Budget sanity'], specialistBotIds: ['contentbot', 'dealanalyzer'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'brand-voice', name: 'Brand Voice', group: 'Marketing', status: 'Active', mission: 'Keep DreamCo voice consistent.', helps: ['Voice guide', 'Tone checks', 'Banned phrases'], specialistBotIds: ['contentbot', 'buddyai'], bootcampTracks: ['token', 'tokenizer'], priority: 'High' },
  { id: 'launch-assets', name: 'Launch Assets', group: 'Marketing', status: 'Bootcamp', mission: 'Full launch packs from one idea.', helps: ['Post + email + script', 'Offer page', 'FAQ'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'tokenizer', 'benchmark'], priority: 'High' },

  // Occupational / careers (31-36)
  { id: 'occupational-bots', name: 'Occupational Bots', group: 'Careers', status: 'Bootcamp', mission: 'Job search, resumes, and interview prep.', helps: ['Role matching', 'Resume bullets', 'Mock interviews'], specialistBotIds: ['contentbot', 'buddyai'], bootcampTracks: ['token', 'tokenizer', 'benchmark'], priority: 'High' },
  { id: 'resume-ops', name: 'Resume Ops', group: 'Careers', status: 'Active', mission: 'Tailored resume and cover letters.', helps: ['ATS-friendly lines', 'Impact metrics', 'Role variants'], specialistBotIds: ['contentbot'], bootcampTracks: ['token', 'tokenizer'], priority: 'High' },
  { id: 'interview-coach', name: 'Interview Coach', group: 'Careers', status: 'Scaffold', mission: 'Practice answers and stories.', helps: ['STAR stories', 'Hard questions', 'Follow-ups'], specialistBotIds: ['buddyai', 'contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'career-pathways', name: 'Career Pathways', group: 'Careers', status: 'Scaffold', mission: 'Map skills to roles and learning.', helps: ['Skill gaps', 'Course picks', 'Milestone plans'], specialistBotIds: ['buddyai'], bootcampTracks: ['token', 'weights'], priority: 'Medium' },
  { id: 'freelance-ops', name: 'Freelance Ops', group: 'Careers', status: 'Scaffold', mission: 'Client ops for independent work.', helps: ['SOW drafts', 'Rate cards', 'Invoicing notes'], specialistBotIds: ['dealanalyzer', 'contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'parenting-sim', name: 'Parenting & Life Sim', group: 'Careers', status: 'Scaffold', mission: 'Training scenarios for family systems.', helps: ['Scenario scripts', 'Decision trees', 'Reflection prompts'], specialistBotIds: ['buddyai'], bootcampTracks: ['token', 'benchmark'], priority: 'Low' },

  // Finance (37-42)
  { id: 'dream-finance', name: 'DreamFinance', group: 'Finance', status: 'Bootcamp', mission: 'Cash flow, budgets, and opportunity cost.', helps: ['Budget frames', 'Runway math', 'Spend flags'], specialistBotIds: ['dealanalyzer', 'buddyai'], bootcampTracks: ['token', 'benchmark', 'weights'], priority: 'High' },
  { id: 'revenue-sim', name: 'Revenue Simulator', group: 'Finance', status: 'Bootcamp', mission: 'Model revenue paths for bots and offers.', helps: ['Scenario tables', 'Sensitivity', 'Break-even'], specialistBotIds: ['dealanalyzer'], bootcampTracks: ['token', 'weights', 'benchmark'], priority: 'High' },
  { id: 'pricing-ops', name: 'Pricing Ops', group: 'Finance', status: 'Scaffold', mission: 'Price products and services.', helps: ['Tier design', 'Value metrics', 'Discount rules'], specialistBotIds: ['dealanalyzer', 'contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'invoice-ops', name: 'Invoice Ops', group: 'Finance', status: 'Scaffold', mission: 'Invoices and payment follow-up.', helps: ['Invoice copy', 'Reminder cadence', 'Terms'], specialistBotIds: ['contentbot'], bootcampTracks: ['benchmark'], priority: 'Low' },
  { id: 'tax-checklist', name: 'Tax Checklist', group: 'Finance', status: 'Scaffold', mission: 'Seasonal tax readiness (non-advice).', helps: ['Doc lists', 'Category maps', 'Deadline reminders'], specialistBotIds: ['buddyai'], bootcampTracks: ['benchmark'], priority: 'Low' },
  { id: 'credit-housing', name: 'Credit & Housing Pathways', group: 'Finance', status: 'Scaffold', mission: 'Educational pathways on credit and housing access.', helps: ['Checklist education', 'Resource maps', 'Goal plans'], specialistBotIds: ['buddyai', 'dealanalyzer'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },

  // Global AI / marketplace (43-50)
  { id: 'global-ai', name: 'GlobalAI', group: 'AI Platform', status: 'Bootcamp', mission: 'Cross-model orchestration and evaluation.', helps: ['Model routing', 'Eval harness', 'Cost/latency'], specialistBotIds: ['buddyai', 'buildbot'], bootcampTracks: ['token', 'tokenizer', 'weights', 'benchmark'], priority: 'High' },
  { id: 'ai-marketplace', name: 'AIMarketplace', group: 'AI Platform', status: 'Bootcamp', mission: 'List and sell bot capabilities.', helps: ['Listing specs', 'Pricing packs', 'Demo scripts'], specialistBotIds: ['contentbot', 'dealanalyzer', 'buildbot'], bootcampTracks: ['token', 'benchmark'], priority: 'High' },
  { id: 'auto-bot-factory', name: 'AutoBotFactory', group: 'AI Platform', status: 'Bootcamp', mission: 'Generate specialist bots from templates.', helps: ['Bot scaffolds', 'Prompt packs', 'CI hooks'], specialistBotIds: ['buildbot', 'buddyai'], bootcampTracks: ['token', 'tokenizer', 'weights', 'benchmark'], priority: 'High' },
  { id: 'app-bots', name: 'App Bots', group: 'AI Platform', status: 'Scaffold', mission: 'In-app assistant patterns.', helps: ['UI copy', 'Tool schemas', 'Safety rails'], specialistBotIds: ['buildbot', 'contentbot'], bootcampTracks: ['token', 'tokenizer'], priority: 'Medium' },
  { id: 'business-launchpad', name: 'Business LaunchPad', group: 'AI Platform', status: 'Bootcamp', mission: 'Idea → MVP → launch checklist.', helps: ['Validation steps', 'MVP scope', 'Go-live gate'], specialistBotIds: ['dealanalyzer', 'contentbot', 'buildbot'], bootcampTracks: ['token', 'benchmark'], priority: 'High' },
  { id: 'media-cloning', name: 'Media Cloning', group: 'AI Platform', status: 'Scaffold', mission: 'Voice/image style adaptation (policy-safe).', helps: ['Style guides', 'Consent checks', 'Sample pipelines'], specialistBotIds: ['contentbot', 'buddyai'], bootcampTracks: ['token', 'weights'], priority: 'Medium' },
  { id: 'personality-learning', name: 'Personality Learning', group: 'AI Platform', status: 'Scaffold', mission: 'Learn tone and slang from interactions.', helps: ['Trait logs', 'Style transfer prompts', 'Guardrails'], specialistBotIds: ['buddyai', 'contentbot'], bootcampTracks: ['token', 'tokenizer', 'weights'], priority: 'Medium' },
  { id: 'vector-rag', name: 'Vector / RAG Memory', group: 'AI Platform', status: 'Bootcamp', mission: 'Trusted knowledge search for bots.', helps: ['Chunking rules', 'Index layout', 'Citation format'], specialistBotIds: ['buddyai', 'buildbot'], bootcampTracks: ['token', 'tokenizer', 'benchmark'], priority: 'High' },

  // Engineering / DevOps (51-58)
  { id: 'github-devops', name: 'GitHub DevOps', group: 'Engineering', status: 'Online', mission: 'Actions, Pages, PRs, and repo hygiene.', helps: ['CI green', 'PR merge policy', 'Pages deploy'], specialistBotIds: ['buildbot'], bootcampTracks: ['benchmark', 'weights'], priority: 'High' },
  { id: 'ci-cd', name: 'CI/CD Pipeline', group: 'Engineering', status: 'Online', mission: 'Typecheck, test, deploy automation.', helps: ['Workflow templates', 'Cache strategy', 'Failure alerts'], specialistBotIds: ['buildbot'], bootcampTracks: ['benchmark'], priority: 'High' },
  { id: 'pages-ops', name: 'GitHub Pages Ops', group: 'Engineering', status: 'Active', mission: 'Keep static HQ published.', helps: ['Source=Actions setup', 'HashRouter', 'Smoke URLs'], specialistBotIds: ['buildbot'], bootcampTracks: ['benchmark'], priority: 'High' },
  { id: 'type-safety', name: 'Type Safety', group: 'Engineering', status: 'Online', mission: 'Strict TypeScript and clean builds.', helps: ['tsc gates', 'Strict configs', 'Error budgets'], specialistBotIds: ['buildbot'], bootcampTracks: ['benchmark'], priority: 'High' },
  { id: 'security-ops', name: 'Security Ops', group: 'Engineering', status: 'Active', mission: 'Secrets, deps, and safe defaults.', helps: ['Dependabot', 'Secret scanning', 'Least privilege'], specialistBotIds: ['buildbot'], bootcampTracks: ['benchmark', 'weights'], priority: 'High' },
  { id: 'plugin-registry', name: 'Plugin Registry', group: 'Engineering', status: 'Online', mission: 'One registry for Grok, GitHub, ChatGPT.', helps: ['Shared names', 'Handoff fields', 'No second OS'], specialistBotIds: ['buddyai', 'buildbot'], bootcampTracks: ['token', 'benchmark'], priority: 'High' },
  { id: 'agent-pack', name: 'Grok Agent Pack', group: 'Engineering', status: 'Active', mission: 'Repo agents for scan, PR, safety, actions.', helps: ['Agent prompts', 'Trigger rules', 'Review loops'], specialistBotIds: ['buildbot', 'buddyai'], bootcampTracks: ['token', 'tokenizer'], priority: 'Medium' },
  { id: 'competition-engine', name: 'C Competition Engine', group: 'Engineering', status: 'Online', mission: 'Safe candidate scoring and winner selection.', helps: ['Fairness checks', 'Hard safety reject', 'CTest CI'], specialistBotIds: ['buildbot'], bootcampTracks: ['benchmark', 'weights'], priority: 'High' },

  // Training / sim / education (59-65)
  { id: 'bootcamp-hq', name: 'Bootcamp HQ', group: 'Training', status: 'Online', mission: 'Token, tokenizer, weights, and benchmark training for all divisions.', helps: ['Curriculum', 'Matrix runs', 'Progress ledger'], specialistBotIds: ['buddyai', 'buildbot'], bootcampTracks: ['token', 'tokenizer', 'weights', 'benchmark'], priority: 'High' },
  { id: 'token-training', name: 'Token Training', group: 'Training', status: 'Bootcamp', mission: 'Token-level objectives and loss drills.', helps: ['Token budgets', 'Loss curves', 'Curriculum packs'], specialistBotIds: ['buddyai', 'buildbot'], bootcampTracks: ['token'], priority: 'High' },
  { id: 'tokenizer-training', name: 'Tokenizer Training', group: 'Training', status: 'Bootcamp', mission: 'Tokenizer design, vocab, and encode/decode drills.', helps: ['Vocab builds', 'Special tokens', 'Round-trip tests'], specialistBotIds: ['buildbot'], bootcampTracks: ['tokenizer'], priority: 'High' },
  { id: 'weight-training', name: 'Model Weight Training', group: 'Training', status: 'Bootcamp', mission: 'Weight update protocols and checkpoint discipline.', helps: ['Checkpoint policy', 'Safety freeze', 'Eval before promote'], specialistBotIds: ['buildbot', 'buddyai'], bootcampTracks: ['weights'], priority: 'High' },
  { id: 'benchmark-training', name: 'Benchmark Training', group: 'Training', status: 'Bootcamp', mission: 'Division benchmarks and regression gates.', helps: ['Golden sets', 'Pass/fail bars', 'Leaderboards'], specialistBotIds: ['buildbot', 'dealanalyzer'], bootcampTracks: ['benchmark'], priority: 'High' },
  { id: 'dreamcity-sim', name: 'DreamCity Simulator', group: 'Training', status: 'Scaffold', mission: 'Sims-style training world for bots and humans.', helps: ['Scenario packs', 'Career paths', 'Parenting drills'], specialistBotIds: ['buddyai', 'contentbot'], bootcampTracks: ['token', 'benchmark'], priority: 'Medium' },
  { id: 'game-builder', name: 'Game Builder Bots', group: 'Training', status: 'Scaffold', mission: 'Build training games and quests.', helps: ['Quest templates', 'Reward rules', 'Difficulty curves'], specialistBotIds: ['contentbot', 'buildbot'], bootcampTracks: ['token', 'weights', 'benchmark'], priority: 'Medium' },
];

export function getDivisionById(id: string): Division | undefined {
  return divisions.find((d) => d.id === id);
}

export function divisionsByGroup(): Record<string, Division[]> {
  return divisions.reduce<Record<string, Division[]>>((acc, d) => {
    (acc[d.group] ??= []).push(d);
    return acc;
  }, {});
}

export function countByDivisionStatus(status: DivisionStatus): number {
  return divisions.filter((d) => d.status === status).length;
}

export const DIVISION_COUNT = divisions.length;
