export const templateMasterConfig = {
  entityName: 'Template',
  fields: [
    { name: 'code', label: 'Template Code', type: 'text', required: true, disabledOnEdit: true },
    { name: 'name', label: 'Template Name', type: 'text', required: true },
    { name: 'module', label: 'Module', type: 'select', required: true,
      options: ['FI', 'FCU', 'PD', 'Legal', 'Valuation'] },
    { name: 'type', label: 'Template Type', type: 'select', required: true,
      options: ['Survey Form', 'Report Template', 'Receipt Template', 'Checklist', 'Questionnaire'] },
    { name: 'version', label: 'Version', type: 'text', required: true, defaultValue: '1.0' },
    { name: 'effectiveFrom', label: 'Effective From (YYYY-MM-DD)', type: 'text', required: true },
    { name: 'effectiveTo',   label: 'Effective To (YYYY-MM-DD)',   type: 'text', required: true, defaultValue: '2099-12-31' },
    { name: 'status', label: 'Status', type: 'select', required: true,
      options: ['Active', 'Inactive'], defaultValue: 'Active' },
  ],
};
