export const SUPER_ADMIN_PERMISSIONS = {
  canViewAll: true,
  canApproveOnboarding: true,
  canRejectOnboarding: true,
  canConfigurePayout: true,
  canPublishForms: true,
  canManageUsers: true,
  canViewMasters: true,
  canEditMasters: true,
  canDownloadReports: true,
  canGenerateQR: true,
};

export function hasPermission(key) {
  return !!SUPER_ADMIN_PERMISSIONS[key];
}
