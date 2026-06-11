export const branchMasterConfig = {
  entityName: 'Branch',
  fields: [
    { name: 'code',    label: 'Branch Code',    type: 'text', required: true, disabledOnEdit: true },
    { name: 'name',    label: 'Branch Name',    type: 'text', required: true },
    { name: 'bank',    label: 'Bank',           type: 'select', required: true,
      options: ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Bank'] },
    { name: 'region',  label: 'Region',         type: 'select', required: true,
      options: ['North', 'South', 'East', 'West', 'Central'] },
    { name: 'zone',    label: 'Zone / HO',      type: 'text', required: true },
    { name: 'city',    label: 'City',           type: 'text', required: true },
    { name: 'state',   label: 'State',          type: 'text', required: true },
    { name: 'pincode', label: 'Pincode',        type: 'text', required: true },
    { name: 'manager', label: 'Branch Manager', type: 'text', required: false },
    { name: 'contact', label: 'Contact Number', type: 'text', required: false },
    { name: 'status',  label: 'Status',         type: 'select', required: true,
      options: ['Active', 'Inactive'], defaultValue: 'Active' },
  ],
};
