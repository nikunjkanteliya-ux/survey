export const cardCategoryMasterConfig = {
  entityName: 'Card Category',
  fields: [
    { name: 'code',         label: 'Category Code',     type: 'text',   required: true, disabledOnEdit: true },
    { name: 'name',         label: 'Category Name',     type: 'text',   required: true },
    { name: 'description',  label: 'Description',       type: 'textarea', required: false },
    { name: 'module',       label: 'Applicable Module', type: 'select', required: true,
      options: ['All','FI','FCU','PD','Legal','Valuation'] },
    { name: 'displayOrder', label: 'Display Order',     type: 'number', required: true, defaultValue: '1' },
    { name: 'icon',         label: 'Icon Name (MUI)',   type: 'text',   required: false },
    { name: 'status',       label: 'Status',            type: 'select', required: true,
      options: ['Active','Inactive'], defaultValue: 'Active' },
  ],
};
