/**
 * Calculate payout for a completed case.
 *
 * Rules:
 *  - Case must be Completed + QC Approved + no active dispute
 *  - Rejected case → 0 payout
 *  - Rework case → payout held
 *  - SLA breach → deduction (if configured in rate card)
 *  - Urgent case → extra bonus (if configured in rate card)
 */
export function calculatePayout({ caseStatus, qcApproved, disputed, rework, urgent, rateCard }) {
  if (caseStatus === 'Rejected' || !qcApproved) return { eligible: false, amount: 0, reason: 'Not eligible' };
  if (disputed) return { eligible: false, amount: 0, reason: 'Disputed — payout held' };
  if (rework) return { eligible: false, amount: 0, reason: 'Rework — payout held' };

  let amount = rateCard?.amount ?? 0;
  const urgentBonus = urgent ? (rateCard?.urgentExtra ?? 0) : 0;
  const slaDeduction = rateCard?.slaBreached ? (rateCard?.slaBreach ?? 0) : 0;
  amount = amount + urgentBonus + slaDeduction; // slaDeduction is negative

  return { eligible: true, amount: Math.max(amount, 0), urgentBonus, slaDeduction };
}
