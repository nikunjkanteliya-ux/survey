import { readJson, writeJson } from './storage';

const QUERIES_KEY = 'los_queries_v1';

export const QueryStatus = Object.freeze({
  OPEN: 'OPEN',
  RESPONDED: 'RESPONDED',
  RESOLVED: 'RESOLVED',
  CLOSED: 'CLOSED',
});

export function listQueries({ caseId } = {}) {
  const all = readJson(QUERIES_KEY, []);
  if (!caseId) return all;
  return all.filter((q) => q.caseId === caseId);
}

export function countOpenQueries(caseId) {
  return listQueries({ caseId }).filter((q) => q.status === QueryStatus.OPEN || q.status === QueryStatus.RESPONDED).length;
}

export function createQuery({ caseId, to, subject, message }) {
  const now = new Date().toISOString();
  const q = {
    id: `${now}-${Math.random().toString(16).slice(2)}`,
    caseId,
    to, // roleKey or free label for now
    subject,
    status: QueryStatus.OPEN,
    createdAt: now,
    thread: [
      { at: now, by: 'ME', type: 'CREATED', message },
    ],
  };

  const all = readJson(QUERIES_KEY, []);
  all.unshift(q);
  writeJson(QUERIES_KEY, all.slice(0, 2000));
  return q;
}

export function respondToQuery({ queryId, message }) {
  const all = readJson(QUERIES_KEY, []);
  const idx = all.findIndex((q) => q.id === queryId);
  if (idx < 0) return null;
  const now = new Date().toISOString();
  const q = all[idx];
  q.status = QueryStatus.RESPONDED;
  q.thread = [...(q.thread || []), { at: now, by: 'ME', type: 'RESPONDED', message }];
  all[idx] = q;
  writeJson(QUERIES_KEY, all);
  return q;
}

export function resolveQuery({ queryId, message }) {
  const all = readJson(QUERIES_KEY, []);
  const idx = all.findIndex((q) => q.id === queryId);
  if (idx < 0) return null;
  const now = new Date().toISOString();
  const q = all[idx];
  q.status = QueryStatus.RESOLVED;
  q.thread = [...(q.thread || []), { at: now, by: 'ME', type: 'RESOLVED', message }];
  all[idx] = q;
  writeJson(QUERIES_KEY, all);
  return q;
}

/**
 * Returns a Map of caseId -> count of open/responded queries
 */
export function listOpenQueriesCountByCaseId() {
  const allQueries = readJson(QUERIES_KEY, []);
  const openByCaseId = new Map();
  for (const q of allQueries) {
    if (!q?.caseId) continue;
    if (q.status === QueryStatus.OPEN || q.status === QueryStatus.RESPONDED) {
      openByCaseId.set(q.caseId, (openByCaseId.get(q.caseId) || 0) + 1);
    }
  }
  return openByCaseId;
}

/**
 * Initialize sample queries for testing
 * Call this once to populate sample data
 */
export function initializeSampleQueries() {
  const existingQueries = readJson(QUERIES_KEY, []);
  
  // Only initialize if no queries exist
  if (existingQueries.length > 0) {
    return;
  }

  const sampleQueries = [
    // ✅ QUERIES TO AGENCY MANAGERS - For "Queries to Me" Tab
    {
      id: 'query_AM_001',
      caseId: 'C001',
      to: 'FI_AGENCY_MANAGER',
      raisedTo: 'FI_AGENCY_MANAGER',
      subject: 'Agent workload capacity exceeded',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
      thread: [
        {
          at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          by: 'FI_AGENT_1',
          type: 'CREATED',
          message: 'I currently have 8 active cases and cannot take additional assignments. Please reassign new cases to other agents or extend deadline for existing cases.'
        }
      ]
    },
    {
      id: 'query_AM_002',
      caseId: 'C011',
      to: 'FCU_AGENCY_MANAGER',
      raisedTo: 'FCU_AGENCY_MANAGER',
      subject: 'Legal documentation incomplete - Need guidance',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
      thread: [
        {
          at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          by: 'LAWYER_01',
          type: 'CREATED',
          message: 'Property title deed is missing crucial stamp duty pages. Customer says original is with builder. How should we proceed with verification?'
        }
      ]
    },
    {
      id: 'query_AM_003',
      caseId: 'C021',
      to: 'PD_AGENCY_MANAGER',
      raisedTo: 'PD_AGENCY_MANAGER',
      subject: 'Safety concern at verification location',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(), // 45 mins ago
      thread: [
        {
          at: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
          by: 'PD_AGENT_3',
          type: 'CREATED',
          message: 'The business location is in a restricted area requiring police permission. Should I wait for permission or mark this as incomplete and escalate to COE?'
        }
      ]
    },
    {
      id: 'query_AM_004',
      caseId: 'C004',
      to: 'FI_AGENCY_MANAGER',
      raisedTo: 'FI_AGENCY_MANAGER',
      subject: 'Geotagging failure - Technical issue',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      thread: [
        {
          at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          by: 'FI_AGENT_5',
          type: 'CREATED',
          message: 'GPS coordinates are not being captured despite location services enabled. App shows "Location unavailable". Can I manually enter coordinates or should I return to office?'
        }
      ]
    },
    {
      id: 'query_AM_005',
      caseId: 'C012',
      to: 'FCU_AGENCY_MANAGER',
      raisedTo: 'FCU_AGENCY_MANAGER',
      subject: 'Credit report mismatch with application data',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
      thread: [
        {
          at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          by: 'FCU_ANALYST_2',
          type: 'CREATED',
          message: 'CIBIL report shows applicant has 2 active loans totaling ₹15L but application declares only 1 loan of ₹5L. Significant discrepancy found. How to proceed?'
        }
      ]
    },
    {
      id: 'query_AM_006',
      caseId: 'C022',
      to: 'AGENCY_MANAGER',
      raisedTo: 'AGENCY_MANAGER',
      subject: 'Customer refusing verification interview',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
      thread: [
        {
          at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          by: 'PD_AGENT_1',
          type: 'CREATED',
          message: 'Applicant is refusing to answer personal discussion questions, claiming they are "too intrusive". He is demanding to speak with bank manager directly. Case is stuck.'
        }
      ]
    },
    {
      id: 'query_AM_007',
      caseId: 'C008',
      to: 'FI_AGENCY_MANAGER',
      raisedTo: 'FI_AGENCY_MANAGER',
      subject: 'Residence locked - Multiple visit attempts failed',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      thread: [
        {
          at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          by: 'FI_AGENT_2',
          type: 'CREATED',
          message: 'Visited customer residence 3 times - morning, afternoon, evening. House is locked each time. Neighbors say family went outstation. TAT deadline is tomorrow. Please advise.'
        }
      ]
    },
    {
      id: 'query_AM_008',
      caseId: 'C014',
      to: 'FCU_AGENCY_MANAGER',
      raisedTo: 'FCU_AGENCY_MANAGER',
      subject: 'Banking password verification failing',
      status: QueryStatus.RESPONDED,
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 hours ago
      thread: [
        {
          at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
          by: 'FCU_ANALYST_1',
          type: 'CREATED',
          message: 'Net banking credentials provided by customer are not working. Bank says account is frozen due to non-KYC compliance. Cannot pull 6-month statements.'
        },
        {
          at: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
          by: 'FCU_AGENCY_MANAGER',
          type: 'RESPONDED',
          message: 'Request physical bank statements from customer. Also mark this as deviation and inform COE about frozen account status.'
        }
      ]
    },
    {
      id: 'query_AM_009',
      caseId: 'C005',
      to: 'AGENCY_MANAGER',
      raisedTo: 'AGENCY_MANAGER',
      subject: 'Emergency: Agent medical leave - 5 cases pending',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 mins ago
      thread: [
        {
          at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          by: 'FI_AGENT_4',
          type: 'CREATED',
          message: 'URGENT: I need to take medical leave starting today due to family emergency. I have 5 active cases with TAT between 1-3 days. Please reassign immediately.'
        }
      ]
    },
    {
      id: 'query_AM_010',
      caseId: 'C024',
      to: 'PD_AGENCY_MANAGER',
      raisedTo: 'PD_AGENCY_MANAGER',
      subject: 'Business shut down - Applicant claims temporary closure',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
      thread: [
        {
          at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          by: 'PD_AGENT_2',
          type: 'CREATED',
          message: 'Reached business address - shop is completely closed with shutters down. Neighbors say it has been closed for 2 weeks. Applicant claims "temporary closure for renovation". Red flag?'
        }
      ]
    },
    {
      id: 'query_AM_011',
      caseId: 'C018',
      to: 'FCU_AGENCY_MANAGER',
      raisedTo: 'FCU_AGENCY_MANAGER',
      subject: 'ITR documents appear forged - Need verification',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(), // 10 hours ago
      thread: [
        {
          at: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
          by: 'DOC_AUDITOR_1',
          type: 'CREATED',
          message: 'ITR-V acknowledgment number verification failing on income tax portal. Document appears to have digital signature but cannot be authenticated. Possible forgery. Escalate?'
        }
      ]
    },
    {
      id: 'query_AM_012',
      caseId: 'C031',
      to: 'FI_AGENCY_MANAGER',
      raisedTo: 'FI_AGENCY_MANAGER',
      subject: 'Applicant offering bribe for positive report',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      thread: [
        {
          at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          by: 'FI_AGENT_3',
          type: 'CREATED',
          message: 'CRITICAL: During residence verification, applicant offered me ₹5,000 to give positive feedback despite negative observations. I refused and left immediately. Please advise on next steps and reporting protocol.'
        }
      ]
    },

    // Original queries to COE and other roles
    {
      id: 'query_001',
      caseId: 'FI-2024-001',
      to: 'COE',
      subject: 'Address verification clarification needed',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      thread: [
        {
          at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          by: 'FI Agent',
          type: 'CREATED',
          message: 'The address provided does not match the location coordinates. Please verify the correct address.'
        }
      ]
    },
    {
      id: 'query_002',
      caseId: 'FI-2024-002',
      to: 'FI Manager',
      subject: 'Document quality issue',
      status: QueryStatus.RESPONDED,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      thread: [
        {
          at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          by: 'FI Agent',
          type: 'CREATED',
          message: 'The uploaded Aadhaar document is not clear. Should I proceed with the current image or request a better quality document?'
        },
        {
          at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          by: 'FI Manager',
          type: 'RESPONDED',
          message: 'Please request the customer to provide a better quality document. This is mandatory for verification.'
        }
      ]
    },
    {
      id: 'query_003',
      caseId: 'FCU-2024-005',
      to: 'COE',
      subject: 'Banking statement discrepancy',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      thread: [
        {
          at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          by: 'FCU Agent',
          type: 'CREATED',
          message: 'The banking statement shows different account holder name than the applicant. Please clarify.'
        }
      ]
    },
    {
      id: 'query_004',
      caseId: 'PD-2024-003',
      to: 'COE',
      subject: 'Business verification timing',
      status: QueryStatus.RESOLVED,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      thread: [
        {
          at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          by: 'PD User',
          type: 'CREATED',
          message: 'The business is closed during working hours. When should we conduct the PD?'
        },
        {
          at: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
          by: 'COE',
          type: 'RESPONDED',
          message: 'Please coordinate with the applicant for an evening visit. Business verification can be done between 5-7 PM.'
        },
        {
          at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          by: 'PD User',
          type: 'RESOLVED',
          message: 'Scheduled for tomorrow evening at 6 PM. Closing this query.'
        }
      ]
    },
    {
      id: 'query_005',
      caseId: 'FI-2024-003',
      to: 'FI Manager',
      subject: 'Co-applicant availability',
      status: QueryStatus.OPEN,
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      thread: [
        {
          at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          by: 'FI Agent',
          type: 'CREATED',
          message: 'Co-applicant is not available at the provided address. Should we proceed with primary applicant verification only?'
        }
      ]
    }
  ];

  writeJson(QUERIES_KEY, sampleQueries);
  console.log('✅ Sample queries initialized');
}

