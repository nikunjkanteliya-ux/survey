# Agency Manager "Queries to Me" - Dummy Data Added ✅

## Problem Identified

The **"Queries to Me"** tab in the Agency Case Management Hub was showing no data because:

- Sample queries were only raised to `COE` or `FI Manager`
- No queries were addressed to Agency Manager roles (`FI_AGENCY_MANAGER`, `FCU_AGENCY_MANAGER`, `PD_AGENCY_MANAGER`)

## Solution Implemented

### 📦 Added 12 New Sample Queries for Agency Managers

#### Query Categories:

1. **FI Agency Manager Queries (5 queries)**
   - `query_AM_001`: Agent workload capacity exceeded
   - `query_AM_004`: Geotagging failure - Technical issue
   - `query_AM_007`: Residence locked - Multiple visit attempts failed
   - `query_AM_009`: Emergency: Agent medical leave - 5 cases pending
   - `query_AM_012`: Applicant offering bribe for positive report (CRITICAL)

2. **FCU Agency Manager Queries (4 queries)**
   - `query_AM_002`: Legal documentation incomplete - Need guidance
   - `query_AM_005`: Credit report mismatch with application data
   - `query_AM_008`: Banking password verification failing (RESPONDED)
   - `query_AM_011`: ITR documents appear forged - Need verification

3. **PD Agency Manager Queries (2 queries)**
   - `query_AM_003`: Safety concern at verification location
   - `query_AM_010`: Business shut down - Applicant claims temporary closure

4. **Generic Agency Manager Queries (1 query)**
   - `query_AM_006`: Customer refusing verification interview

---

## 🎯 Query Data Structure

Each query includes:

```javascript
{
  id: 'query_AM_XXX',
  caseId: 'FI/FCU/PD-2024-XXX',
  to: 'FI_AGENCY_MANAGER' | 'FCU_AGENCY_MANAGER' | 'PD_AGENCY_MANAGER' | 'AGENCY_MANAGER',
  raisedTo: 'FI_AGENCY_MANAGER' | 'FCU_AGENCY_MANAGER' | 'PD_AGENCY_MANAGER' | 'AGENCY_MANAGER',
  subject: 'Query subject',
  status: QueryStatus.OPEN | QueryStatus.RESPONDED,
  createdAt: ISO timestamp,
  thread: [
    {
      at: ISO timestamp,
      by: 'Agent name',
      type: 'CREATED' | 'RESPONDED',
      message: 'Query content'
    }
  ]
}
```

---

## 📊 Sample Query Details

### 🔥 Critical/Urgent Queries:

**query_AM_009** - Emergency: Agent medical leave

- **Urgency**: 30 minutes ago
- **Impact**: 5 active cases with TAT 1-3 days
- **Action Required**: Immediate reassignment

**query_AM_012** - Bribe Offer

- **Urgency**: 2 hours ago
- **Impact**: Integrity violation
- **Action Required**: Escalation to compliance team

**query_AM_001** - Workload Capacity

- **Urgency**: 1 hour ago
- **Impact**: Agent at maximum capacity (8 cases)
- **Action Required**: Reassignment or deadline extension

### ⚠️ High Priority Queries:

**query_AM_011** - ITR Document Forgery

- **Time**: 10 hours ago
- **Issue**: Document authentication failing
- **Action**: Escalation decision needed

**query_AM_005** - Credit Report Mismatch

- **Time**: 6 hours ago
- **Issue**: Significant loan declaration discrepancy (₹5L vs ₹15L)
- **Action**: Verification halt or escalation

**query_AM_007** - Residence Verification Failed

- **Time**: 1 day ago
- **Issue**: 3 failed attempts, family outstation
- **Action**: TAT deadline tomorrow - decision needed

### 📋 Medium Priority Queries:

**query_AM_002** - Legal Documentation Incomplete

- **Time**: 3 hours ago
- **Issue**: Missing stamp duty pages in property deed
- **Action**: Procedural guidance needed

**query_AM_003** - Safety Concern

- **Time**: 45 minutes ago
- **Issue**: Restricted area requiring police permission
- **Action**: Verification approach decision

**query_AM_006** - Customer Non-Cooperation

- **Time**: 4 hours ago
- **Issue**: Applicant refusing to answer PD questions
- **Action**: Escalation to bank manager requested

**query_AM_010** - Business Verification Issue

- **Time**: 5 hours ago
- **Issue**: Business closed for 2 weeks, claimed as "renovation"
- **Action**: Red flag assessment needed

**query_AM_004** - Technical Issue

- **Time**: 2 hours ago
- **Issue**: GPS not capturing location
- **Action**: Alternative process guidance

### ✅ Responded Query (Example):

**query_AM_008** - Banking Password Failing

- **Status**: RESPONDED by FCU_AGENCY_MANAGER
- **Solution Provided**: Request physical statements + mark deviation + inform COE

---

## 🧪 How to Test

### Method 1: Clear localStorage and Reload

1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Run this command:
   ```javascript
   localStorage.removeItem("los_queries_v1");
   location.reload();
   ```

### Method 2: Force Reinitialization

1. In browser console, run:

   ```javascript
   // Clear existing
   localStorage.removeItem("los_queries_v1");

   // The app will auto-initialize on next queries.js import
   location.reload();
   ```

### Method 3: Check Current Queries

To see what queries exist:

```javascript
JSON.parse(localStorage.getItem("los_queries_v1") || "[]")
  .filter((q) => q.raisedTo?.includes("MANAGER"))
  .forEach((q) => console.log(q.id, q.subject, q.to));
```

---

## 🎨 Expected UI Behavior

### "Queries to Me" Tab Should Now Show:

1. **Badge with count** (12+ queries for AGENCY_MANAGER role)
2. **Query cards** with:
   - Subject line
   - Case ID
   - Raised by (agent name)
   - Status chip (OPEN/RESPONDED)
   - Time age (e.g., "2h ago", "1d ago")
   - Query message preview

3. **Clicking on a query** navigates to case details with query tab open

4. **Status colors**:
   - OPEN: Red badge
   - RESPONDED: Yellow/Orange badge
   - RESOLVED: Green (not visible in "Queries to Me")

---

## 📁 Files Modified

### 1. `src/los/queries.js`

**Line 95-311**: Added 12 new sample queries with `raisedTo` field targeting Agency Managers

**Key Changes**:

- Added `raisedTo` field to match filtering logic in `AgencyManagerCases.jsx`
- Queries address all verification types: FI, FCU, PD
- Realistic scenarios covering operational, technical, compliance, and emergency situations
- Time distribution from 30 minutes ago to 1 day ago for realistic urgency

---

## 🔍 Filtering Logic (Reference)

In `AgencyManagerCases.jsx` lines 140-150:

```javascript
if (selectedTab === 6) {
  // Queries to Me tab
  const managerQueries = listQueries().filter(
    (q) =>
      (q.raisedTo === user?.roleKey ||
        q.raisedTo === "MANAGER" ||
        q.raisedTo?.includes("MANAGER")) &&
      q.status === QueryStatus.OPEN,
  );
  const queryCaseIds = managerQueries.map((q) => q.caseId);
  filtered = filtered.filter((c) => queryCaseIds.includes(c.id));
}
```

**How it works**:

1. Checks if query `raisedTo` matches current user's `roleKey` (e.g., `FI_AGENCY_MANAGER`)
2. OR if `raisedTo` contains "MANAGER"
3. AND query status is `OPEN` or `RESPONDED`
4. Filters cases to show only those with matching queries

---

## ✨ Query Types Distribution

| Type            | Count  | Roles Targeted                    |
| --------------- | ------ | --------------------------------- |
| FI Queries      | 5      | FI_AGENCY_MANAGER, AGENCY_MANAGER |
| FCU Queries     | 4      | FCU_AGENCY_MANAGER                |
| PD Queries      | 2      | PD_AGENCY_MANAGER                 |
| Generic Manager | 1      | AGENCY_MANAGER                    |
| **Total**       | **12** | All Agency Manager Roles          |

---

## 🚀 Next Steps

1. **Clear localStorage** to remove old queries
2. **Refresh page** to initialize new queries
3. **Navigate to Agency Manager Cases**
4. **Click "Queries to Me" tab** (should show badge with count)
5. **Verify query cards** display properly
6. **Test clicking on a query** to navigate to case details

---

## 📝 Additional Notes

### Why queries weren't showing before:

- Old sample queries only had `to` field pointing to `'COE'` or `'FI Manager'` (strings)
- Filter was checking `q.raisedTo === user?.roleKey` (e.g., `'FI_AGENCY_MANAGER'`)
- No match = empty list

### Solution:

- Added `raisedTo` field explicitly targeting manager role keys
- Added variety of scenarios for realistic testing
- Included both OPEN and RESPONDED statuses
- Covered all verification types (FI, FCU, PD)

---

## 🎯 Testing Checklist

- [ ] localStorage cleared
- [ ] Page refreshed
- [ ] Agency Manager Cases page loads
- [ ] "Queries to Me" tab shows badge with count (12+)
- [ ] Query cards render with proper data
- [ ] Query status chips show correct colors
- [ ] Time ago displays correctly
- [ ] Clicking query navigates to case details
- [ ] Case details shows query tab
- [ ] Can respond to queries from case details

---

**Last Updated**: Feb 2, 2026  
**Status**: ✅ IMPLEMENTED
