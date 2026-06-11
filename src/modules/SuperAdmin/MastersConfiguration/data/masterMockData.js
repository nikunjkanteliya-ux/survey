// Central mock data for all 5 masters

// ── Template Master ─────────────────────────────────────────────────────────
export const templateMasterData = [
  { id:'TM001', code:'TPL-FI-001', name:'Standard FI Survey Form', module:'FI', type:'Survey Form', version:'1.0', effectiveFrom:'2025-01-01', effectiveTo:'2099-12-31', status:'Active', usageCount:45, createdBy:'Admin', createdDate:'2025-01-01', updatedBy:'Admin', updatedDate:'2026-01-15' },
  { id:'TM002', code:'TPL-VAL-001', name:'Valuation Report V2', module:'Valuation', type:'Report Template', version:'2.1', effectiveFrom:'2025-02-15', effectiveTo:'2099-12-31', status:'Active', usageCount:120, createdBy:'Admin', createdDate:'2025-02-15', updatedBy:'Admin', updatedDate:'2026-03-01' },
  { id:'TM003', code:'TPL-LEG-001', name:'Legal Checklist v1', module:'Legal', type:'Checklist', version:'1.2', effectiveFrom:'2024-11-01', effectiveTo:'2025-06-30', status:'Inactive', usageCount:10, createdBy:'System', createdDate:'2024-11-01', updatedBy:'', updatedDate:'' },
  { id:'TM004', code:'TPL-FCU-001', name:'FCU Fraud Questionnaire', module:'FCU', type:'Questionnaire', version:'1.0', effectiveFrom:'2025-03-01', effectiveTo:'2099-12-31', status:'Active', usageCount:78, createdBy:'Admin', createdDate:'2025-03-01', updatedBy:'Admin', updatedDate:'2026-02-10' },
  { id:'TM005', code:'TPL-PD-001', name:'PD Discussion Form', module:'PD', type:'Survey Form', version:'1.1', effectiveFrom:'2025-04-01', effectiveTo:'2099-12-31', status:'Active', usageCount:34, createdBy:'Admin', createdDate:'2025-04-01', updatedBy:'', updatedDate:'' },
];

// ── Branch Master ────────────────────────────────────────────────────────────
export const branchMasterData = [
  { id:'BM001', code:'MUM-HDFC-01', name:'Mumbai Main Branch', bank:'HDFC Bank', region:'West', zone:'HO Mumbai', city:'Mumbai', state:'Maharashtra', pincode:'400001', manager:'Rahul Desai', contact:'9876543210', status:'Active', usageCount:230, createdBy:'Admin', createdDate:'2025-01-15', updatedBy:'Admin', updatedDate:'2026-01-10' },
  { id:'BM002', code:'DEL-HDFC-01', name:'Delhi CP Branch', bank:'HDFC Bank', region:'North', zone:'North Zone', city:'New Delhi', state:'Delhi', pincode:'110001', manager:'Amit Singh', contact:'9876543211', status:'Active', usageCount:180, createdBy:'Admin', createdDate:'2025-02-01', updatedBy:'', updatedDate:'' },
  { id:'BM003', code:'BLR-ICICI-01', name:'Bangalore MG Road', bank:'ICICI Bank', region:'South', zone:'South Zone', city:'Bangalore', state:'Karnataka', pincode:'560001', manager:'Priya Iyer', contact:'9876543212', status:'Inactive', usageCount:45, createdBy:'System', createdDate:'2024-10-01', updatedBy:'Admin', updatedDate:'2025-12-01' },
  { id:'BM004', code:'CHN-SBI-01', name:'Chennai Anna Salai', bank:'SBI', region:'South', zone:'South Zone', city:'Chennai', state:'Tamil Nadu', pincode:'600002', manager:'Suresh Kumar', contact:'9876543213', status:'Active', usageCount:95, createdBy:'Admin', createdDate:'2025-03-15', updatedBy:'', updatedDate:'' },
  { id:'BM005', code:'PUN-ICICI-01', name:'Pune FC Road Branch', bank:'ICICI Bank', region:'West', zone:'West Zone', city:'Pune', state:'Maharashtra', pincode:'411005', manager:'Meera Joshi', contact:'9876543214', status:'Active', usageCount:112, createdBy:'Admin', createdDate:'2025-04-01', updatedBy:'', updatedDate:'' },
];

// ── Query Master ─────────────────────────────────────────────────────────────
export const queryMasterData = [
  { id:'QM001', code:'Q-DOC-001', name:'Document Missing', category:'Document Missing', module:'All', priority:'High', sla:'24 Hours', escalation:'Yes', attachment:'Required', status:'Active', usageCount:340, createdBy:'Admin', createdDate:'2025-01-01', updatedBy:'', updatedDate:'' },
  { id:'QM002', code:'Q-CUST-001', name:'Customer Not Reachable', category:'Customer Not Reachable', module:'FI', priority:'Medium', sla:'48 Hours', escalation:'No', attachment:'Optional', status:'Active', usageCount:210, createdBy:'Admin', createdDate:'2025-01-05', updatedBy:'', updatedDate:'' },
  { id:'QM003', code:'Q-ADDR-001', name:'Address Mismatch', category:'Address Mismatch', module:'FI', priority:'High', sla:'24 Hours', escalation:'Yes', attachment:'Required', status:'Active', usageCount:98, createdBy:'Admin', createdDate:'2025-01-08', updatedBy:'', updatedDate:'' },
  { id:'QM004', code:'Q-BANK-001', name:'Bank Clarification Needed', category:'Bank Clarification', module:'Legal', priority:'Medium', sla:'72 Hours', escalation:'No', attachment:'Optional', status:'Active', usageCount:54, createdBy:'System', createdDate:'2025-02-01', updatedBy:'', updatedDate:'' },
  { id:'QM005', code:'Q-FRD-001', name:'Potential Fraud Concern', category:'Fraud Concern', module:'FCU', priority:'Critical', sla:'4 Hours', escalation:'Yes', attachment:'Required', status:'Active', usageCount:23, createdBy:'Admin', createdDate:'2025-03-01', updatedBy:'Admin', updatedDate:'2025-12-15' },
  { id:'QM006', code:'Q-TECH-001', name:'Technical Issue Report', category:'Technical Issue', module:'All', priority:'Low', sla:'96 Hours', escalation:'No', attachment:'Optional', status:'Inactive', usageCount:12, createdBy:'System', createdDate:'2025-01-20', updatedBy:'', updatedDate:'' },
];

// ── Card Category Master ─────────────────────────────────────────────────────
export const cardCategoryMasterData = [
  { id:'CC001', code:'CAT-CASE', name:'Case Summary', description:'Overall case KPIs and summary stats', module:'All', displayOrder:1, icon:'Assessment', status:'Active', usageCount:5, createdBy:'Admin', createdDate:'2025-01-01', updatedBy:'', updatedDate:'' },
  { id:'CC002', code:'CAT-SLA', name:'SLA / TAT', description:'SLA breaches and TAT performance', module:'All', displayOrder:2, icon:'Timer', status:'Active', usageCount:3, createdBy:'Admin', createdDate:'2025-01-01', updatedBy:'', updatedDate:'' },
  { id:'CC003', code:'CAT-QC', name:'QC & Rework', description:'Quality checks and rework statistics', module:'All', displayOrder:3, icon:'Rule', status:'Active', usageCount:4, createdBy:'Admin', createdDate:'2025-01-05', updatedBy:'', updatedDate:'' },
  { id:'CC004', code:'CAT-PAY', name:'Payout', description:'Payout and invoice tracking', module:'All', displayOrder:4, icon:'Payments', status:'Active', usageCount:2, createdBy:'Admin', createdDate:'2025-01-10', updatedBy:'', updatedDate:'' },
  { id:'CC005', code:'CAT-RISK', name:'Risk', description:'Risk classification distribution', module:'FCU', displayOrder:5, icon:'Warning', status:'Active', usageCount:3, createdBy:'Admin', createdDate:'2025-02-01', updatedBy:'', updatedDate:'' },
  { id:'CC006', code:'CAT-AGY', name:'Agency Performance', description:'Agency-level productivity metrics', module:'All', displayOrder:6, icon:'Business', status:'Inactive', usageCount:0, createdBy:'System', createdDate:'2025-04-01', updatedBy:'', updatedDate:'' },
];

// ── Risk Class Master ────────────────────────────────────────────────────────
export const riskClassMasterData = [
  { id:'RC001', code:'RISK-LOW', name:'Low Risk', level:'Low', scoreFrom:0, scoreTo:20, color:'#059669', module:'All', description:'Standard profile, auto process', action:'Auto Approve', status:'Active', usageCount:120, createdBy:'Admin', createdDate:'2025-01-01', updatedBy:'', updatedDate:'' },
  { id:'RC002', code:'RISK-MED', name:'Medium Risk', level:'Medium', scoreFrom:21, scoreTo:50, color:'#D97706', module:'All', description:'Requires manual review by officer', action:'Manual Review', status:'Active', usageCount:85, createdBy:'Admin', createdDate:'2025-01-01', updatedBy:'', updatedDate:'' },
  { id:'RC003', code:'RISK-HIGH', name:'High Risk', level:'High', scoreFrom:51, scoreTo:80, color:'#EA580C', module:'All', description:'Requires senior manager approval', action:'Manager Approval', status:'Active', usageCount:34, createdBy:'Admin', createdDate:'2025-01-01', updatedBy:'Admin', updatedDate:'2026-01-15' },
  { id:'RC004', code:'RISK-CRIT', name:'Critical Risk / Fraud Suspected', level:'Critical', scoreFrom:81, scoreTo:100, color:'#DC2626', module:'FCU', description:'Auto escalate, block approval', action:'Reject & Escalate', status:'Active', usageCount:8, createdBy:'Admin', createdDate:'2025-01-01', updatedBy:'Admin', updatedDate:'2026-02-10' },
  { id:'RC005', code:'RISK-NEG', name:'Negative Profile', level:'Critical', scoreFrom:90, scoreTo:100, color:'#7C3AED', module:'All', description:'Negative RBI/bureau profile found', action:'Reject & Escalate', status:'Active', usageCount:4, createdBy:'Admin', createdDate:'2025-03-01', updatedBy:'', updatedDate:'' },
];
