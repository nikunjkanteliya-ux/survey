export const ONBOARDING_STATUS_FLOW = [
  'Draft', 'Submitted', 'KYC Pending', 'KYC Verified',
  'Agreement Pending', 'Agreement Signed', 'Rate Card Pending',
  'Rate Card Approved', 'QR Generated', 'Under Review', 'Approved',
];

export function getNextStatus(current) {
  const idx = ONBOARDING_STATUS_FLOW.indexOf(current);
  return idx >= 0 && idx < ONBOARDING_STATUS_FLOW.length - 1
    ? ONBOARDING_STATUS_FLOW[idx + 1]
    : null;
}

export function getStatusProgress(status) {
  const idx = ONBOARDING_STATUS_FLOW.indexOf(status);
  return idx >= 0 ? Math.round((idx / (ONBOARDING_STATUS_FLOW.length - 1)) * 100) : 0;
}

export function isTerminal(status) {
  return ['Approved', 'Rejected', 'Suspended'].includes(status);
}
