// Simplified Stakeholder System
export const Stakeholders = Object.freeze({
  SUPER_ADMIN: 'SUPER_ADMIN',
  AGENT: 'AGENT',
  AGENCY_MANAGER: 'AGENCY_MANAGER',
  BANK_MANAGER: 'BANK_MANAGER',
  BANK_ADMIN: 'BANK_ADMIN'
});

export const StakeholderLabels = Object.freeze({
  [Stakeholders.SUPER_ADMIN]: 'Super Admin',
  [Stakeholders.AGENT]: 'Agent',
  [Stakeholders.AGENCY_MANAGER]: 'Agency Manager',
  [Stakeholders.BANK_MANAGER]: 'Bank Manager',
  [Stakeholders.BANK_ADMIN]: 'Bank Admin'
});

// Agent specializations (sub-types under Agent stakeholder)
export const AgentTypes = Object.freeze({
  FI: 'FI',
  FCU: 'FCU',
  PD: 'PD',
  LEGAL: 'LEGAL',
  VALUATION: 'VALUATION'
});

export const AgentTypeLabels = Object.freeze({
  [AgentTypes.FI]: 'Field Investigation',
  [AgentTypes.FCU]: 'Financial Credit Unit',
  [AgentTypes.PD]: 'Personal Discussion',
  [AgentTypes.LEGAL]: 'Legal Opinion',
  [AgentTypes.VALUATION]: 'Property Valuation'
});

// Manager specializations (sub-types under Agency Manager stakeholder)
export const ManagerTypes = Object.freeze({
  FI_MANAGER: 'FI_MANAGER',
  FCU_MANAGER: 'FCU_MANAGER',
  PD_MANAGER: 'PD_MANAGER'
});

export const ManagerTypeLabels = Object.freeze({
  [ManagerTypes.FI_MANAGER]: 'FI Manager',
  [ManagerTypes.FCU_MANAGER]: 'FCU Manager',
  [ManagerTypes.PD_MANAGER]: 'PD Manager'
});

// Mapping old roles to new stakeholders
export const LegacyRoleMapping = Object.freeze({
  'SUPER_ADMIN': { stakeholder: Stakeholders.SUPER_ADMIN, type: null },
  'FI_AGENT': { stakeholder: Stakeholders.AGENT, type: AgentTypes.FI },
  'FCU_AGENT': { stakeholder: Stakeholders.AGENT, type: AgentTypes.FCU },
  'PD_USER': { stakeholder: Stakeholders.AGENT, type: AgentTypes.PD },
  'FI_MANAGER': { stakeholder: Stakeholders.AGENCY_MANAGER, type: ManagerTypes.FI_MANAGER },
  'FCU_MANAGER': { stakeholder: Stakeholders.AGENCY_MANAGER, type: ManagerTypes.FCU_MANAGER },
  'PD_MANAGER': { stakeholder: Stakeholders.AGENCY_MANAGER, type: ManagerTypes.PD_MANAGER },
  'CREDIT_MANAGER': { stakeholder: Stakeholders.BANK_MANAGER, type: null },
  'COE': { stakeholder: Stakeholders.BANK_ADMIN, type: null }
});

// Helper functions
export function getStakeholderFromRole(roleKey) {
  const mapping = LegacyRoleMapping[roleKey];
  return mapping ? mapping.stakeholder : null;
}

export function getTypeFromRole(roleKey) {
  const mapping = LegacyRoleMapping[roleKey];
  return mapping ? mapping.type : null;
}

export function isAgent(roleKey) {
  return getStakeholderFromRole(roleKey) === Stakeholders.AGENT;
}

export function isAgencyManager(roleKey) {
  return getStakeholderFromRole(roleKey) === Stakeholders.AGENCY_MANAGER;
}

export function isBankManager(roleKey) {
  return getStakeholderFromRole(roleKey) === Stakeholders.BANK_MANAGER;
}

export function isBankAdmin(roleKey) {
  return getStakeholderFromRole(roleKey) === Stakeholders.BANK_ADMIN;
}

export function isSuperAdmin(roleKey) {
  return getStakeholderFromRole(roleKey) === Stakeholders.SUPER_ADMIN;
}
