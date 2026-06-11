export const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export const applicationsList = [
    { id: 'APP-101', mobile: '9876543210', city: 'Mumbai', cibil: 780, customer: 'John Doe', submittedOn: '2026-03-15T10:00:00Z', stage: 'Disbursed', loanType: 'New', product: 'Home Loan', amount: 5000000, partner: 'Partner A', branch: 'Mumbai Main', rm: 'RM-01' },
    { id: 'APP-102', mobile: '8765432109', city: 'Delhi', cibil: 720, customer: 'Jane Smith', submittedOn: '2026-03-20T11:30:00Z', stage: 'Sanctioned', loanType: 'Balance Transfer', product: 'LAP', amount: 2000000, partner: 'Partner B', branch: 'Delhi South', rm: 'RM-02' },
];
