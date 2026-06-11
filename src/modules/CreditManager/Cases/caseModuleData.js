// Shared mock data & helpers for all CreditManager case modules
export const MODULE_META = {
  FI: { label: 'Field Investigation', color: '#3B82F6', bg: '#EFF6FF', short: 'FI' },
  FCU: { label: 'Fraud Control Unit', color: '#8B5CF6', bg: '#F5F3FF', short: 'FCU' },
  PD: { label: 'Personal Discussion', color: '#10B981', bg: '#ECFDF5', short: 'PD' },
  Legal: { label: 'Legal Opinion', color: '#EC4899', bg: '#FDF2F8', short: 'Legal' },
  Valuation: { label: 'Property Valuation', color: '#F59E0B', bg: '#FFFBEB', short: 'Val' },
};

export const STATUS_META = {
  Pending: { bg: '#FEF3C7', color: '#D97706' },
  WIP: { bg: '#DBEAFE', color: '#2563EB' },
  'Pending QC': { bg: '#E0E7FF', color: '#5B21B6' },
  Completed: { bg: '#D1FAE5', color: '#059669' },
  Overdue: { bg: '#FEE2E2', color: '#DC2626' },
  Rework: { bg: '#FED7AA', color: '#EA580C' },
  Submitted: { bg: '#D1FAE5', color: '#10B981' },
};

export const PRIORITY_META = {
  High: { bg: '#FEE2E2', color: '#DC2626' },
  Escalated: { bg: '#FEE2E2', color: '#991B1B' },
  Medium: { bg: '#FEF3C7', color: '#D97706' },
  Low: { bg: '#E0F2FE', color: '#0369A1' },
};

export const mockQueriesData = [
  { id: 'Q-1001', caseId: 'FI-9821', raisedBy: 'Agency', type: 'Clarification', priority: 'High', status: 'Open', created: '2026-06-01', due: '2026-06-03' },
  { id: 'Q-1002', caseId: 'FCU-1123', raisedBy: 'Bank Manager', type: 'Document Request', priority: 'High', status: 'Overdue', created: '2026-05-28', due: '2026-05-30' },
  { id: 'Q-1003', caseId: 'PD-4412', raisedBy: 'Credit Manager', type: 'Approval Request', priority: 'Medium', status: 'Responded', created: '2026-06-02', due: '2026-06-04' },
  { id: 'Q-1004', caseId: 'FI-8822', raisedBy: 'Agency', type: 'Clarification', priority: 'Low', status: 'Resolved', created: '2026-05-20', due: '2026-05-22' },
  { id: 'Q-1005', caseId: 'Legal-9900', raisedBy: 'Bank Admin', type: 'Rejection Appeal', priority: 'High', status: 'Escalated', created: '2026-05-25', due: '2026-05-27' },
  { id: 'Q-1006', caseId: 'Valuation-1010', raisedBy: 'Agency', type: 'Clarification', priority: 'Medium', status: 'Open', created: '2026-06-03', due: '2026-06-05' },
];

// Generate mock cases for a module
export function generateMockCases(module, count = 8) {
  const statuses = ['Pending', 'WIP', 'Pending QC', 'Completed', 'Rework', 'Submitted'];
  const priorities = ['High', 'Medium', 'Low', 'Escalated'];
  const loanTypes = ['Home Loan', 'LAP', 'Auto Loan', 'Personal Loan', 'Education Loan'];
  const borrowers = ['Rajesh Kumar', 'Sneha Patil', 'Amit Sharma', 'Neha Gupta', 'Ravi Mehta', 'Priya Singh', 'Karan Malhotra', 'Anita Desai'];
  const agencies = ['Legal Verify Pro', 'Field Verify Solutions', 'Rapid FI Agency', 'Urban Investigators', 'Metro Field Agency'];

  return Array.from({ length: count }, (_, i) => ({
    id: `${module}-${9800 + i * 13}`,
    borrowerName: borrowers[i % borrowers.length],
    module,
    loanType: loanTypes[i % loanTypes.length],
    amount: 1500000 + i * 250000,
    agencyName: agencies[i % agencies.length],
    assignedTo: `Agent ${i + 1}`,
    priority: priorities[i % priorities.length],
    status: statuses[i % statuses.length],
    tatDueAt: new Date(Date.now() + (i - 3) * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - i * 3600000).toISOString(),
    completedAt: statuses[i % statuses.length] === 'Completed' ? new Date().toISOString() : null,
    bank: ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank'][i % 4],
    customerMobile: `98${String(10000000 + i).slice(1)}`,
    address: `${i + 1}, MG Road, Mumbai - 40000${i % 9}`,
  }));
}

export function getTATRemaining(tatDueAt) {
  const now = new Date();
  const due = new Date(tatDueAt);
  const diffDays = Math.ceil((due - now) / 86400000);
  if (diffDays < 0) return { text: `${Math.abs(diffDays)}d overdue`, color: '#DC2626' };
  if (diffDays === 0) return { text: 'Due today', color: '#EA580C' };
  if (diffDays === 1) return { text: '1d left', color: '#F59E0B' };
  return { text: `${diffDays}d left`, color: '#10B981' };
}
