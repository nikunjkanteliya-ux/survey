// ─── COLOR TOKENS (shared) ───────────────────────────────────────────────────
export const P = '#0d4689';

// ─── Platform Summary ────────────────────────────────────────────────────────
export const platformSummary = {
  totalBanks: 12,
  totalBankAdmins: 18,
  totalBankManagers: 47,
  totalAgencies: 84,
  totalAgencyManagers: 112,
  totalAgents: 438,
  activeUsers: 520,
  inactiveUsers: 95,
  totalOnboardingRequests: 73,
  pendingApprovals: 21,
  approvedAgencies: 59,
  rejectedAgencies: 8,
  totalCases: 4821,
  casesByStatus: {
    Pending: 340,
    InProgress: 870,
    Completed: 3200,
    Rejected: 411,
  },
  payoutPending: 2100000,
  payoutApproved: 8700000,
  payoutRejected: 420000,
  tatBreachCount: 38,
};

// ─── Stakeholder Cards ───────────────────────────────────────────────────────
export const stakeholderCards = {
  agent: {
    total: 438, active: 402, assignedCases: 870, completedCases: 3200,
    pendingCases: 340, performanceScore: 87,
  },
  agencyManager: {
    total: 112, agenciesHandled: 84, teamSize: 438, qcPending: 54, escalatedCases: 12,
  },
  agency: {
    total: 84, active: 72, pendingOnboarding: 7, agreementSigned: 69, rateCardApproved: 65,
  },
  bankManager: {
    total: 47, casesAssigned: 870, casesApproved: 720, casesRejected: 90, pendingReview: 60,
  },
  bankAdmin: {
    total: 18, banksConfigured: 12, usersManaged: 580, businessSummary: 'Active',
  },
};

// ─── Recent Activities ───────────────────────────────────────────────────────
export const recentActivities = [
  { id: 1, type: 'onboarding', message: 'Agency "FastCheck Pvt Ltd" submitted onboarding request', time: '10 min ago', status: 'Pending' },
  { id: 2, type: 'payout', message: 'Payout batch #PB-2026-041 approved for ₹3.4L', time: '32 min ago', status: 'Approved' },
  { id: 3, type: 'case', message: 'Case #CS-4821 completed by agent Rajesh Kumar', time: '1 hr ago', status: 'Completed' },
  { id: 4, type: 'user', message: 'New Bank Admin "Priya Sharma" created under SBI', time: '2 hr ago', status: 'Created' },
  { id: 5, type: 'kyc', message: 'KYC verified for individual onboarding OB-2026-073', time: '3 hr ago', status: 'Verified' },
  { id: 6, type: 'form', message: 'Form "FI Site Visit v3" published by Super Admin', time: '5 hr ago', status: 'Published' },
];
