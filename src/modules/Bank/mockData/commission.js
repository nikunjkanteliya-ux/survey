export const commissionList = [
    { id: 'COMM-001', appId: 'APP-101', partner: 'Partner A', product: 'Home Loan', disbursedAmt: 5000000, payoutRule: '1.0%', commissionAmt: 50000, clawbackAdj: 0, payableAmt: 50000, status: 'Calculated' },
    { id: 'COMM-002', appId: 'APP-102', partner: 'Partner B', product: 'LAP', disbursedAmt: 2000000, payoutRule: '1.5%', commissionAmt: 30000, clawbackAdj: 5000, payableAmt: 25000, status: 'On Hold' },
];

export const COMM_STATUS_META = {
    'Calculated': { bg: '#eef2ff', color: '#4f46e5', border: '#c7d2fe' },
    'On Hold': { bg: '#fef3c7', color: '#d97706', border: '#fde68a' },
    'Approved': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },
    'Paid': { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' }
};
