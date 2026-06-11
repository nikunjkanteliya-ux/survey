export const SUPER_ADMIN_ROUTES = {
  dashboard: '/super-admin/dashboard',
  onboarding: '/super-admin/onboarding',
  onboardingDetails: (id) => `/super-admin/onboarding/${id}`,
  mastersConfiguration: '/super-admin/masters-configuration',
  payoutManagement: '/super-admin/payout-management',
  payoutDetails: (id) => `/super-admin/payout-management/${id}`,
  userManagement: '/super-admin/user-management',
  userDetails: (id) => `/super-admin/user-management/${id}`,
  formBuilder: '/super-admin/form-builder',
  formEditor: (id) => `/super-admin/form-builder/editor/${id}`,
  formPreview: (id) => `/super-admin/form-builder/preview/${id}`,
  analytics: '/super-admin/analytics',
};
