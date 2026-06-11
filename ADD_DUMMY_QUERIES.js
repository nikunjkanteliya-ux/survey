// ==========================================
// DUMMY QUERY DATA SCRIPT
// ==========================================
// Purpose: Add sample queries to localStorage for testing Manager Query features
// Usage: Paste this entire script into browser console (F12) and press Enter

console.log('🚀 Creating dummy queries for testing...');

// Sample queries raised TO MANAGERS (so "Queries to Me" tab shows data)
const dummyQueriesToManagers = [
  {
    id: 'Q1001',
    caseId: 'C001',
    subject: 'Employment verification issue',
    message: 'The employer phone number is not working. Should I proceed with alternate contact or wait for update from COE?',
    raisedBy: 'Agent Ramesh Kumar',
    raisedByRole: 'FI_AGENT',
    raisedTo: 'MANAGER', // To Manager!
    raisedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    status: 'OPEN',
    responses: []
  },
  {
    id: 'Q1002',
    caseId: 'C011',
    subject: 'Document mismatch in FCU screening',
    message: 'PAN card name shows "Kunal Bahl" but Aadhaar shows "Kunal B. Sharma". Should I flag this as high risk or query COE?',
    raisedBy: 'FCU Specialist Priya',
    raisedByRole: 'FCU_AGENT',
    raisedTo: 'FCU_MANAGER', // To FCU Manager!
    raisedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    status: 'OPEN',
    responses: []
  },
  {
    id: 'Q1003',
    caseId: 'C003',
    subject: 'Applicant not available for PD',
    message: 'I have visited the address twice but applicant is not available. Family members say he works night shift. Can I schedule PD after 8 PM?',
    raisedBy: 'PD Agent Vikram',
    raisedByRole: 'PD_AGENT',
    raisedTo: 'MANAGER', // To Manager!
    raisedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: 'OPEN',
    responses: []
  },
  {
    id: 'Q1004',
    caseId: 'C008',
    subject: 'Property access permission required',
    message: 'The property is locked and owner is out of station for 2 weeks. Should I wait or get alternate permission for FI?',
    raisedBy: 'Agent Sneha Patel',
    raisedByRole: 'FI_AGENT',
    raisedTo: 'FI_MANAGER', // To FI Manager!
    raisedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
    status: 'OPEN',
    responses: []
  },
  {
    id: 'Q1005',
    caseId: 'C013',
    subject: 'High risk indicator found',
    message: 'During FCU screening, I found that applicant has 2 active loans with different names. This seems suspicious. Should I mark as RED FLAG immediately?',
    raisedBy: 'FCU Agent Arun',
    raisedByRole: 'FCU_AGENT',
    raisedTo: 'MANAGER', // To Manager!
    raisedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 mins ago
    status: 'OPEN',
    responses: []
  },
];

// Sample queries raised BY MANAGERS (to show in case Queries tab)
const dummyQueriesFromManagers = [
  {
    id: 'Q2001',
    caseId: 'C001',
    subject: 'Please verify co-applicant details',
    message: 'The co-applicant income proof is unclear. Please get fresh salary slips for last 3 months.',
    raisedBy: 'FI Manager',
    raisedByRole: 'FI_MANAGER',
    raisedTo: 'FI_AGENT',
    raisedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    status: 'RESPONDED',
    responses: [
      {
        message: 'I have collected fresh salary slips from co-applicant. Uploading documents now.',
        respondedBy: 'Agent Ramesh Kumar',
        respondedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'Q2002',
    caseId: 'C011',
    subject: 'Recheck property boundaries',
    message: 'The property measurement in your report (1200 sq ft) differs from registration document (1100 sq ft). Please re-verify.',
    raisedBy: 'Agency Manager',
    raisedByRole: 'AGENCY_MANAGER',
    raisedTo: 'FI_AGENT',
    raisedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    status: 'RESOLVED',
    responses: [
      {
        message: 'I have re-measured the property. The actual area is 1150 sq ft (including balcony). Will update report.',
        respondedBy: 'Agent Priya',
        respondedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
      }
    ]
  }
];

// Save all queries to localStorage
const allQueries = [...dummyQueriesToManagers, ...dummyQueriesFromManagers];

allQueries.forEach(query => {
  localStorage.setItem(`query_${query.id}`, JSON.stringify(query));
});

console.log('✅ Successfully created', allQueries.length, 'dummy queries!');
console.log('');
console.log('📊 BREAKDOWN:');
console.log(`  - ${dummyQueriesToManagers.length} queries TO managers (for "Queries to Me" tab)`);
console.log(`  - ${dummyQueriesFromManagers.length} queries FROM managers (for "Queries" tab in cases)`);
console.log('');
console.log('🔍 WHAT TO TEST:');
console.log('  1. Go to Manager Cases page → Click "Queries to Me" tab');
console.log(`     → Should see ${dummyQueriesToManagers.length} cases with queries`);
console.log('  2. Open any case (e.g., C001, C011) → Click "Queries" tab');
console.log('     → Should see query details with status chips');
console.log('  3. Badge on "Queries to Me" tab should show:', dummyQueriesToManagers.filter(q => q.status === 'OPEN').length);
console.log('');
console.log('🔄 To refresh the page and see results:');
console.log('   location.reload();');
console.log('');
console.log('🗑️ To clear all queries:');
console.log('   Object.keys(localStorage).filter(k => k.startsWith("query_")).forEach(k => localStorage.removeItem(k));');

// Auto reload to see results
console.log('');
console.log('⏱️ Auto-reloading page in 2 seconds...');
setTimeout(() => {
  location.reload();
}, 2000);
