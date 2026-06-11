export const riskClassMasterConfig = {
  entityName: 'Risk Class',
  fields: [
    { name: 'code',       label: 'Risk Code',         type: 'text',   required: true, disabledOnEdit: true },
    { name: 'name',       label: 'Risk Name',         type: 'text',   required: true },
    { name: 'level',      label: 'Risk Level',        type: 'select', required: true,
      options: ['Low','Medium','High','Critical'] },
    { name: 'scoreFrom',  label: 'Score Range From',  type: 'number', required: true },
    { name: 'scoreTo',    label: 'Score Range To',    type: 'number', required: true },
    { name: 'module',     label: 'Applicable Module', type: 'select', required: true,
      options: ['All','FI','FCU','PD','Legal','Valuation'] },
    { name: 'action',     label: 'Action Required',   type: 'select', required: true,
      options: ['Auto Approve','Manual Review','Manager Approval','Reject & Escalate'] },
    { name: 'description',label: 'Description',       type: 'textarea', required: false },
    { name: 'status',     label: 'Status',            type: 'select', required: true,
      options: ['Active','Inactive'], defaultValue: 'Active' },
  ],
};
