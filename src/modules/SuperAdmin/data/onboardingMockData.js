export const ONBOARDING_STATUSES = [
  'Draft', 'Submitted', 'KYC Pending', 'KYC Verified',
  'Agreement Pending', 'Agreement Signed', 'Rate Card Pending',
  'Rate Card Approved', 'QR Generated', 'Under Review',
  'Approved', 'Rejected', 'Suspended',
];

export const ONBOARDING_STATUS_META = {
  'Draft':              { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' },
  'Submitted':          { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  'KYC Pending':        { bg: '#fef9c3', color: '#854d0e', border: '#fde047' },
  'KYC Verified':       { bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' },
  'Agreement Pending':  { bg: '#fff7ed', color: '#9a3412', border: '#fdba74' },
  'Agreement Signed':   { bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' },
  'Rate Card Pending':  { bg: '#fef9c3', color: '#854d0e', border: '#fde047' },
  'Rate Card Approved': { bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' },
  'QR Generated':       { bg: '#eef2ff', color: '#3730a3', border: '#c7d2fe' },
  'Under Review':       { bg: '#eff6ff', color: '#1e40af', border: '#bfdbfe' },
  'Approved':           { bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' },
  'Rejected':           { bg: '#fef2f2', color: '#991b1b', border: '#fca5a5' },
  'Suspended':          { bg: '#f5f3ff', color: '#5b21b6', border: '#c4b5fd' },
};

export const APPLICANT_TYPES = [
  'Agency', 'Individual', 'Bank', 'Branch', 'Agent',
  'Agency Manager', 'Bank Manager', 'Bank Admin',
];

export const onboardingList = [
  {
    id: 'OB-2026-001', applicantType: 'Agency', name: 'FastCheck Pvt Ltd',
    mobile: '9876543210', email: 'fastcheck@gmail.com', stakeholderType: 'Agency',
    bankMapping: 'SBI', kycStatus: 'KYC Verified', agreementStatus: 'Agreement Signed',
    rateCardStatus: 'Rate Card Approved', qrCodeStatus: 'QR Generated',
    currentStage: 'Under Review', status: 'Under Review',
    createdDate: '2026-05-01', submittedDate: '2026-05-05',
    agencyCode: 'AGN-FC-001', ownerName: 'Ramesh Joshi', pan: 'ABCDE1234F',
    gst: '27ABCDE1234F1Z5', address: '101, MG Road, Pune', state: 'Maharashtra',
    city: 'Pune', pincode: '411001', serviceModules: ['FI', 'FCU', 'PD'],
    agents: 12, managers: 2,
    kycDocuments: [
      { doc: 'PAN Card', status: 'Verified', uploadedOn: '2026-05-03' },
      { doc: 'GST Certificate', status: 'Verified', uploadedOn: '2026-05-03' },
      { doc: 'Office Address Proof', status: 'Verified', uploadedOn: '2026-05-04' },
    ],
    agreementDetails: { uploadedOn: '2026-05-05', signedOn: '2026-05-06', validTill: '2027-05-06', version: 'v2.1' },
    rateCard: { fi: 300, fcu: 500, pd: 400, legal: 700, valuation: 1000 },
    approvalHistory: [
      { action: 'Submitted', by: 'Ramesh Joshi', on: '2026-05-05', note: 'Initial submission' },
      { action: 'KYC Verified', by: 'System Auto-KYC', on: '2026-05-06', note: '' },
      { action: 'Agreement Signed', by: 'Ramesh Joshi', on: '2026-05-06', note: '' },
      { action: 'Rate Card Approved', by: 'Super Admin', on: '2026-05-08', note: 'Standard rate card applied' },
      { action: 'Under Review', by: 'Super Admin', on: '2026-05-09', note: 'Final review pending' },
    ],
  },
  {
    id: 'OB-2026-002', applicantType: 'Individual', name: 'Anjali Mehta',
    mobile: '8765432109', email: 'anjali.mehta@email.com', stakeholderType: 'Agent',
    bankMapping: 'HDFC', kycStatus: 'KYC Pending', agreementStatus: 'Agreement Pending',
    rateCardStatus: 'Rate Card Pending', qrCodeStatus: '—',
    currentStage: 'KYC Pending', status: 'KYC Pending',
    createdDate: '2026-05-10', submittedDate: '2026-05-11',
    ownerName: 'Anjali Mehta', pan: 'FGHIJ5678K', address: '22, Park Street, Mumbai',
    state: 'Maharashtra', city: 'Mumbai', pincode: '400001',
    agencyMapping: 'FastCheck Pvt Ltd', roleRequested: 'FI Agent',
    kycDocuments: [
      { doc: 'PAN Card', status: 'Pending', uploadedOn: '2026-05-10' },
      { doc: 'Aadhaar Card', status: 'Pending', uploadedOn: '2026-05-10' },
    ],
    approvalHistory: [
      { action: 'Submitted', by: 'Anjali Mehta', on: '2026-05-11', note: 'Individual agent onboarding' },
    ],
  },
  {
    id: 'OB-2026-003', applicantType: 'Agency', name: 'VeriPro Solutions',
    mobile: '7654321098', email: 'veripro@agency.com', stakeholderType: 'Agency',
    bankMapping: 'ICICI', kycStatus: 'KYC Verified', agreementStatus: 'Agreement Pending',
    rateCardStatus: '—', qrCodeStatus: '—',
    currentStage: 'Agreement Pending', status: 'Agreement Pending',
    createdDate: '2026-05-12', submittedDate: '2026-05-13',
    agencyCode: 'AGN-VP-002', ownerName: 'Vikram Patel', pan: 'KLMNO9012P',
    gst: '24KLMNO9012P1Z3', address: '45, Ring Road, Ahmedabad',
    state: 'Gujarat', city: 'Ahmedabad', pincode: '380001',
    serviceModules: ['FI', 'Legal', 'Valuation'],
    agents: 6, managers: 1,
    approvalHistory: [
      { action: 'Submitted', by: 'Vikram Patel', on: '2026-05-13', note: '' },
      { action: 'KYC Verified', by: 'System Auto-KYC', on: '2026-05-14', note: '' },
    ],
  },
];
