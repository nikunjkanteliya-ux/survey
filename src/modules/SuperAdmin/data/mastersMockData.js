export const bankMasterList = [
  { id: 'BNK-001', name: 'State Bank of India', code: 'SBI', ifsc: 'SBIN0000001', branches: 22, admins: 3, managers: 8, status: 'Active' },
  { id: 'BNK-002', name: 'HDFC Bank', code: 'HDFC', ifsc: 'HDFC0000001', branches: 18, admins: 2, managers: 6, status: 'Active' },
  { id: 'BNK-003', name: 'ICICI Bank', code: 'ICICI', ifsc: 'ICIC0000001', branches: 15, admins: 2, managers: 5, status: 'Active' },
  { id: 'BNK-004', name: 'Axis Bank', code: 'AXIS', ifsc: 'UTIB0000001', branches: 10, admins: 1, managers: 4, status: 'Inactive' },
];

export const agencyMasterList = [
  { id: 'AGN-001', name: 'FastCheck Pvt Ltd', code: 'AGN-FC-001', ownerName: 'Ramesh Joshi', city: 'Pune', state: 'Maharashtra', serviceModules: ['FI', 'FCU', 'PD'], agents: 12, managers: 2, status: 'Active' },
  { id: 'AGN-002', name: 'VeriPro Solutions', code: 'AGN-VP-002', ownerName: 'Vikram Patel', city: 'Ahmedabad', state: 'Gujarat', serviceModules: ['FI', 'Legal', 'Valuation'], agents: 6, managers: 1, status: 'Active' },
  { id: 'AGN-003', name: 'QuickVerify', code: 'AGN-QV-003', ownerName: 'Neeraj Sharma', city: 'Delhi', state: 'Delhi', serviceModules: ['Legal', 'FCU'], agents: 8, managers: 1, status: 'Inactive' },
];

export const productMasterList = [
  { id: 'PRD-001', name: 'Home Loan', code: 'HL', category: 'Secured', verificationTypes: ['FI', 'Legal', 'Valuation'], status: 'Active' },
  { id: 'PRD-002', name: 'LAP', code: 'LAP', category: 'Secured', verificationTypes: ['FI', 'FCU', 'Valuation'], status: 'Active' },
  { id: 'PRD-003', name: 'Business Loan', code: 'BL', category: 'Unsecured', verificationTypes: ['PD', 'FCU'], status: 'Active' },
  { id: 'PRD-004', name: 'Personal Loan', code: 'PL', category: 'Unsecured', verificationTypes: ['PD', 'Legal'], status: 'Active' },
];

export const verificationTypeList = [
  { id: 'VT-001', code: 'FI', name: 'Field Investigation', description: 'Physical site visit and verification', defaultTAT: 48, status: 'Active' },
  { id: 'VT-002', code: 'FCU', name: 'Financial Credit Unit', description: 'Financial document verification', defaultTAT: 72, status: 'Active' },
  { id: 'VT-003', code: 'PD', name: 'Personal Discussion', description: 'Borrower personal discussion', defaultTAT: 24, status: 'Active' },
  { id: 'VT-004', code: 'Legal', name: 'Legal Opinion', description: 'Legal document review and opinion', defaultTAT: 96, status: 'Active' },
  { id: 'VT-005', code: 'Valuation', name: 'Property Valuation', description: 'Property market value assessment', defaultTAT: 72, status: 'Active' },
];
