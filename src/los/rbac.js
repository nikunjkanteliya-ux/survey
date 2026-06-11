import { LosRoles } from './roles';

export const LosPermissions = Object.freeze({
  CASE_VIEW: 'case.view',
  CASE_ASSIGN: 'case.assign',
  CASE_APPROVE_REJECT: 'case.approve_reject',

  QUERY_RAISE: 'query.raise',
  QUERY_RESPOND: 'query.respond',
  QUERY_RESOLVE: 'query.resolve',

  FI_EXECUTE: 'fi.execute',
  FI_SUBMIT: 'fi.submit',

  FCU_CLAIM: 'fcu.claim',
  FCU_SCREEN: 'fcu.screen',
  FCU_SAMPLE: 'fcu.sample',
  FCU_SUBMIT: 'fcu.submit',

  PD_EXECUTE: 'pd.execute',
  PD_SUBMIT: 'pd.submit',

  AUDIT_VIEW: 'audit.view',
  REPORT_EXPORT: 'report.export',
  
  // New Permissions for required sidebar items
  USER_MANAGEMENT: 'user.management',
  FORM_BUILDER: 'form.builder',
  ONBOARDING: 'onboarding.view',

  // Manager Views
  FCU_MANAGER_VIEW: 'fcu.manager.view',
  PD_MANAGER_VIEW: 'pd.manager.view',
});

const ROLE_PERMISSIONS = Object.freeze({
  [LosRoles.FI_AGENT]: [
    LosPermissions.CASE_VIEW,
    LosPermissions.QUERY_RAISE,
    LosPermissions.QUERY_RESPOND,
    LosPermissions.FI_EXECUTE,
    LosPermissions.FI_SUBMIT,
    LosPermissions.AUDIT_VIEW,
  ],
  [LosRoles.FI_MANAGER]: [
    LosPermissions.CASE_VIEW,
    LosPermissions.CASE_ASSIGN,
    LosPermissions.QUERY_RAISE,
    LosPermissions.QUERY_RESPOND,
    LosPermissions.QUERY_RESOLVE,
    LosPermissions.AUDIT_VIEW,
    LosPermissions.REPORT_EXPORT,
    LosPermissions.ONBOARDING,
    LosPermissions.FORM_BUILDER,
  ],
  [LosRoles.FCU_AGENT]: [
    LosPermissions.CASE_VIEW,
    LosPermissions.QUERY_RAISE,
    LosPermissions.QUERY_RESPOND,
    LosPermissions.FCU_CLAIM,
    LosPermissions.FCU_SCREEN,
    LosPermissions.FCU_SAMPLE,
    LosPermissions.FCU_SUBMIT,
    LosPermissions.AUDIT_VIEW,
  ],
  [LosRoles.FCU_MANAGER]: [
    LosPermissions.CASE_VIEW,
    LosPermissions.CASE_ASSIGN,
    LosPermissions.QUERY_RAISE,
    LosPermissions.QUERY_RESOLVE,
    LosPermissions.AUDIT_VIEW,
    LosPermissions.REPORT_EXPORT,
    LosPermissions.FCU_MANAGER_VIEW,
    LosPermissions.ONBOARDING,
  ],
  [LosRoles.PD_USER]: [
    LosPermissions.CASE_VIEW,
    LosPermissions.QUERY_RAISE,
    LosPermissions.QUERY_RESPOND,
    LosPermissions.PD_EXECUTE,
    LosPermissions.PD_SUBMIT,
    LosPermissions.AUDIT_VIEW,
  ],
  [LosRoles.PD_MANAGER]: [ // Assuming PD_MANAGER role exists or using Credit Manager
    LosPermissions.CASE_VIEW,
    LosPermissions.CASE_ASSIGN,
    LosPermissions.PD_MANAGER_VIEW,
    LosPermissions.AUDIT_VIEW,
    LosPermissions.QUERY_RESOLVE,
    LosPermissions.ONBOARDING,
  ],
  [LosRoles.CREDIT_MANAGER]: [
    LosPermissions.CASE_VIEW,
    LosPermissions.CASE_APPROVE_REJECT,
    LosPermissions.QUERY_RAISE,
    LosPermissions.QUERY_RESOLVE,
    LosPermissions.AUDIT_VIEW,
    LosPermissions.PD_MANAGER_VIEW, // Give Credit Mgr PD view too
    LosPermissions.ONBOARDING,
  ],
  [LosRoles.COE]: [
    LosPermissions.CASE_VIEW,
    LosPermissions.CASE_ASSIGN,
    LosPermissions.QUERY_RAISE,
    LosPermissions.QUERY_RESOLVE,
    LosPermissions.AUDIT_VIEW,
    LosPermissions.REPORT_EXPORT,
    LosPermissions.USER_MANAGEMENT,
    LosPermissions.FORM_BUILDER,
    LosPermissions.ONBOARDING,
  ],
});

export function getUser() {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    return null;
  }
}

export function getUserRole() {
  const user = getUser();
  // Return stakeholder if available, otherwise fall back to roleKey
  return user?.stakeholder || user?.roleKey || null;
}

export function getUserPermissions(roleKey) {
  // Support both stakeholder and legacy role keys
  return new Set(ROLE_PERMISSIONS[roleKey] || []);
}

export function can(permission, roleKey = getUserRole()) {
  if (!roleKey) return false;
  
  // Check if permission exists for the given role/stakeholder
  const permissions = getUserPermissions(roleKey);
  if (permissions.has(permission)) return true;
  
  // For stakeholders, check all associated legacy roles
  if (roleKey === 'AGENT') {
    return can(permission, LosRoles.FI_AGENT) || 
           can(permission, LosRoles.FCU_AGENT) || 
           can(permission, LosRoles.PD_USER);
  }
  
  if (roleKey === 'AGENCY_MANAGER') {
    return can(permission, LosRoles.FI_MANAGER) || 
           can(permission, LosRoles.FCU_MANAGER) || 
           can(permission, 'PD_MANAGER');
  }
  
  if (roleKey === 'BANK_MANAGER') {
    return can(permission, LosRoles.CREDIT_MANAGER);
  }
  
  if (roleKey === 'BANK_ADMIN') {
    return can(permission, LosRoles.COE);
  }
  
  return false;
}
