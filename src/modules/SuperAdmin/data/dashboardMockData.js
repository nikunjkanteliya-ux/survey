export const KPI_DATA = {
  stakeholders: { total: '12,450', trend: '+8.4%', trendLabel: 'this month', agents: 8200, agencyManagers: 450, bankManagers: 120, bankAdmins: 40, agencies: 210, banks: 15 },
  onboarding: { total: '248', pending: 82, urgent: 32, approvedMonth: 145, rejectedMonth: 12 },
  cases: { total: '18,920', open: 4120, completed: 14500, rejected: 300, slaBreaches: 94 },
  payouts: { pendingAmount: '₹42.8L', paidMonth: '₹1.2Cr', approved: '₹18.5L', onHold: '₹4.2L', disputed: '₹1.1L' }
};

export const STAKEHOLDER_DISTRIBUTION = [
  { name: 'Agents', value: 8200 },
  { name: 'Agency Managers', value: 450 },
  { name: 'Bank Managers', value: 120 },
  { name: 'Bank Admins', value: 40 },
  { name: 'Agencies', value: 210 },
  { name: 'Banks', value: 15 }
];

export const ONBOARDING_STATUS_DATA = [
  { group: 'Bank A', Draft: 12, Submitted: 25, KYCPending: 15, AgreementPending: 10, Approved: 85, Rejected: 4 },
  { group: 'Bank B', Draft: 8, Submitted: 18, KYCPending: 22, AgreementPending: 5, Approved: 60, Rejected: 2 },
  { group: 'Agency X', Draft: 45, Submitted: 30, KYCPending: 40, AgreementPending: 25, Approved: 120, Rejected: 15 },
  { group: 'Agency Y', Draft: 20, Submitted: 15, KYCPending: 10, AgreementPending: 8, Approved: 90, Rejected: 5 }
];

export const CASE_TREND_DATA = [
  { date: '01 May', created: 450, completed: 380, rejected: 15, slaBreached: 5 },
  { date: '05 May', created: 520, completed: 410, rejected: 20, slaBreached: 8 },
  { date: '10 May', created: 480, completed: 460, rejected: 18, slaBreached: 4 },
  { date: '15 May', created: 610, completed: 520, rejected: 25, slaBreached: 12 },
  { date: '20 May', created: 590, completed: 580, rejected: 22, slaBreached: 6 },
  { date: '25 May', created: 650, completed: 610, rejected: 30, slaBreached: 15 },
  { date: '30 May', created: 720, completed: 680, rejected: 28, slaBreached: 9 }
];

export const PAYOUT_SUMMARY_DATA = [
  { month: 'Jan', paid: 8500000, pending: 1200000, onHold: 200000, disputed: 50000 },
  { month: 'Feb', paid: 9200000, pending: 1500000, onHold: 180000, disputed: 60000 },
  { month: 'Mar', paid: 10500000, pending: 1800000, onHold: 250000, disputed: 80000 },
  { month: 'Apr', paid: 11200000, pending: 2200000, onHold: 300000, disputed: 90000 },
  { month: 'May', paid: 12000000, pending: 4280000, onHold: 420000, disputed: 110000 }
];

export const RECENT_ACTIVITIES = [
  { id: 1, type: 'Success', message: 'New agency FastCheck Pvt Ltd onboarded successfully.', time: '10 mins ago' },
  { id: 2, type: 'Critical', message: 'SLA breach detected for 15 FI cases under HDFC Bank.', time: '45 mins ago' },
  { id: 3, type: 'Info', message: 'Rate card updated for Valuation services across all agencies.', time: '2 hours ago' },
  { id: 4, type: 'Success', message: 'Payout of ₹1.2Cr generated and sent to bank for settlement.', time: '4 hours ago' },
  { id: 5, type: 'Warning', message: 'Agent Vikram Patel suspended due to compliance failure.', time: '1 day ago' },
  { id: 6, type: 'Info', message: 'New form "PD Site Inspection v2.0" published.', time: '1 day ago' }
];

export const PENDING_APPROVALS = [
  { id: 'REQ-1001', type: 'Onboarding', name: 'Ramesh Tiwari', entity: 'SBI', stage: 'KYC Pending', aging: '2 Days', status: 'Under Review' },
  { id: 'REQ-1002', type: 'Onboarding', name: 'FastCheck Pvt Ltd', entity: 'Agency', stage: 'Agreement Pending', aging: '4 Days', status: 'Pending' },
  { id: 'REQ-1003', type: 'Rate Card', name: 'Valuation Standard', entity: 'HDFC', stage: 'Approval Pending', aging: '1 Day', status: 'Pending' },
  { id: 'REQ-1004', type: 'Payout', name: 'Monthly Settlement', entity: 'FastCheck Pvt Ltd', stage: 'Finance Review', aging: '3 Days', status: 'Disputed' },
  { id: 'REQ-1005', type: 'Onboarding', name: 'Sunita Rao', entity: 'ICICI', stage: 'Bank Approval', aging: '1 Day', status: 'Pending' }
];
