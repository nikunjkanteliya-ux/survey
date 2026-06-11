export const PAYOUT_STATUS_META = {
  'Pending':           { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' },
  'Calculated':        { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  'Under Review':      { bg: '#fef9c3', color: '#854d0e', border: '#fde047' },
  'Approved':          { bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' },
  'Rejected':          { bg: '#fef2f2', color: '#991b1b', border: '#fca5a5' },
  'On Hold':           { bg: '#fff7ed', color: '#9a3412', border: '#fdba74' },
  'Invoice Generated': { bg: '#eef2ff', color: '#3730a3', border: '#c7d2fe' },
  'Paid':              { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0' },
  'Disputed':          { bg: '#fdf4ff', color: '#6b21a8', border: '#e9d5ff' },
};

export const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export const payoutSummary = {
  totalPayout: 11220000,
  pending: 2100000,
  approved: 8700000,
  rejected: 420000,
  paid: 7200000,
};

export const payoutList = [
  { id: 'PAY-2026-001', appId: 'APP-4801', partner: 'FastCheck Pvt Ltd', bank: 'SBI', product: 'Home Loan', disbursedAmt: 5000000, payoutRule: '0.5%', commissionAmt: 25000, clawbackAdj: 0, payableAmt: 25000, status: 'Approved', calculatedOn: '2026-05-10', approvedOn: '2026-05-12' },
  { id: 'PAY-2026-002', appId: 'APP-4802', partner: 'FastCheck Pvt Ltd', bank: 'HDFC', product: 'LAP', disbursedAmt: 7500000, payoutRule: '0.4%', commissionAmt: 30000, clawbackAdj: -5000, payableAmt: 25000, status: 'Under Review', calculatedOn: '2026-05-11', approvedOn: null },
  { id: 'PAY-2026-003', appId: 'APP-4803', partner: 'VeriPro Solutions', bank: 'ICICI', product: 'Business Loan', disbursedAmt: 2000000, payoutRule: '1.0%', commissionAmt: 20000, clawbackAdj: 0, payableAmt: 20000, status: 'Pending', calculatedOn: '2026-05-12', approvedOn: null },
  { id: 'PAY-2026-004', appId: 'APP-4804', partner: 'QuickVerify', bank: 'Axis', product: 'Personal Loan', disbursedAmt: 1000000, payoutRule: '1.5%', commissionAmt: 15000, clawbackAdj: -15000, payableAmt: 0, status: 'On Hold', calculatedOn: '2026-05-13', approvedOn: null },
  { id: 'PAY-2026-005', appId: 'APP-4805', partner: 'FastCheck Pvt Ltd', bank: 'SBI', product: 'Home Loan', disbursedAmt: 6000000, payoutRule: '0.5%', commissionAmt: 30000, clawbackAdj: 0, payableAmt: 30000, status: 'Paid', calculatedOn: '2026-05-08', approvedOn: '2026-05-09' },
  { id: 'PAY-2026-006', appId: 'APP-4806', partner: 'VeriPro Solutions', bank: 'ICICI', product: 'Home Loan', disbursedAmt: 4500000, payoutRule: '0.5%', commissionAmt: 22500, clawbackAdj: 0, payableAmt: 22500, status: 'Disputed', calculatedOn: '2026-05-14', approvedOn: null },
];
