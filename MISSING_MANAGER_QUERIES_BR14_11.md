# ❌ BR14.11 - FI Agency Manager Query Features - MISSING

**Status**: ❌ **NOT IMPLEMENTED**  
**Priority**: **P0 - CRITICAL BLOCKER**  
**Requirement**: BR14.11 - Manager Query Management  
**Impact**: **HIGH** - Managers cannot raise or manage queries

---

## 📋 **WHAT'S MISSING**

### **Current State**: ❌ **NO QUERY FUNCTIONALITY FOR MANAGERS**

The **Agency Manager** pages have **ZERO query capabilities**:

1. ❌ No "Raise Query" button in case details
2. ❌ No "Queries" tab in cases page
3. ❌ No "Queries to Me" bucket
4. ❌ No query notification system
5. ❌ No query response interface
6. ❌ Cannot view queries raised to them
7. ❌ Cannot view queries they raised

---

## 📊 **BR14.11 Requirements vs Implementation**

| #    | Requirement                               | Status     | Notes                   |
| ---- | ----------------------------------------- | ---------- | ----------------------- |
| 11.1 | Query functionality similar to COE        | ❌ Missing | No query system at all  |
| 11.2 | Manager can raise queries on in-progress  | ❌ Missing | No "Raise Query" button |
| 11.3 | Manager can raise to FI or COE            | ❌ Missing | No recipient selection  |
| 11.4 | View answered queries in bucket           | ❌ Missing | No queries bucket       |
| 11.5 | View & respond to queries raised to them  | ❌ Missing | No queries interface    |
| 11.6 | Notification when query raised to manager | ❌ Missing | No notification system  |
| 11.7 | Queries tab in in-progress bucket         | ❌ Missing | No tab exists           |
| 11.8 | History cases move to Queries bucket      | ❌ Missing | No bucket exists        |

**Compliance Score**: **0% (0/8)** ❌

---

## 🔍 **Current Manager Pages** (What Exists)

### **1. AgencyManagerCases.jsx** (1323 lines)

**Has Tabs**:

- ✅ All
- ✅ Pending Allocation
- ✅ Allocated
- ✅ WIP
- ✅ Pending QC
- ✅ Completed
- ❌ **NO "Queries" tab**

**Has Actions**:

- ✅ Allocate Agent
- ✅ Reassign Agent
- ✅ Escalate Case
- ✅ Review Report
- ✅ View Details
- ✅ Bulk Actions
- ❌ **NO "Raise Query" action**

---

### **2. ManagerCaseDetails.jsx** (827 lines)

**Has Tabs**:

- ✅ Overview
- ✅ Applicant (FI/PD)
- ✅ Property (FI/Legal/Valuation)
- ✅ Risk Analysis (FCU)
- ✅ Documents
- ✅ Timeline
- ✅ Remarks
- ❌ **NO "Queries" tab**

**Has Actions**:

- ✅ Reassign Agent
- ✅ Generate Profile (FCU only)
- ✅ View Report
- ❌ **NO "Raise Query" button**

---

## 🎯 **WHAT NEEDS TO BE IMPLEMENTED**

### **Phase 1: Manager Case Details Page** (ManagerCaseDetails.jsx)

#### **Add "Raise Query" Button** in Header

```javascript
// Add after "Generate Profile" button (around line 250)
<Tooltip title="Raise Query to Agent or COE">
  <Button
    variant="outlined"
    startIcon={<QuestionAnswer />}
    onClick={() => setQueryDialogOpen(true)}
    sx={{
      borderColor: "#DC2626",
      color: "#DC2626",
      fontWeight: 700,
      "&:hover": { borderColor: "#B91C1C", bgcolor: "#FEE2E2" },
    }}
  >
    Raise Query
  </Button>
</Tooltip>
```

#### **Add "Queries" Tab** in Case Tabs

```javascript
// Add to tabs array (around line 75-91)
const getTabs = () => {
  // ... existing tabs ...
  if (module === "FI") {
    return [
      "Overview",
      "Applicant",
      "Property",
      "FI Report",
      "Documents",
      "Timeline",
      "Remarks",
      "Queries",
    ]; // ← Add
  }
  // ... other modules similarly
};
```

#### **Add Query List Display**

```javascript
// Add new tab content (around line 630)
{
  /* QUERIES TAB */
}
{
  tabs[selectedTab] === "Queries" && (
    <Box>
      <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>
        Case Queries
      </Typography>

      {/* Queries List */}
      <Stack spacing={2}>
        {caseQueries.map((query) => (
          <Card
            key={query.id}
            variant="outlined"
            sx={{
              borderLeft: `4px solid ${getQueryStatusColor(query.status)}`,
            }}
          >
            <CardContent>{/* Query details, response interface */}</CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
```

---

### **Phase 2: Manager Cases Page** (AgencyManagerCases.jsx)

#### **Add "Queries to Me" Tab**

```javascript
// Update tabFilters (around line 126)
const tabFilters = [
  "All",
  "Pending Allocation",
  "Allocated",
  "WIP",
  "Pending QC",
  "Completed",
  "Queries to Me", // ← ADD THIS
];
```

#### **Add Query Bucket Filter Logic**

```javascript
// Update filteredCases (around line 129)
const filteredCases = useMemo(() => {
  let filtered = allCases;

  // ... existing filters ...

  // NEW: Queries to Me tab (idx 6)
  if (selectedTab === 6) {
    const managerQueries = listQueries().filter(
      (q) => q.raisedTo === user?.roleKey || q.raisedTo === "MANAGER",
    );
    const queryCaseIds = managerQueries.map((q) => q.caseId);
    filtered = filtered.filter((c) => queryCaseIds.includes(c.id));
  }

  return filtered;
}, [allCases, selectedTab]);
```

#### **Add Query Count Badge**

```javascript
// Update tab rendering (around line 763)
{tabFilters.map((filter, idx) => {
  let count = /* ... existing count logic ... */;

  // NEW: Query count for "Queries to Me" tab
  if (idx === 6) {
    const managerQueries = listQueries().filter(q =>
      (q.raisedTo === user?.roleKey || q.raisedTo === 'MANAGER') &&
      q.status === 'OPEN'
    );
    count = managerQueries.length;
  }

  return (
    <Tab
      key={idx}
      label={
        <Badge badgeContent={idx === 6 ? count : undefined} color="error">
          {`${filter} ${idx !== 6 ? `(${count})` : ''}`}
        </Badge>
      }
    />
  );
})}
```

---

### **Phase 3: Query Dialog Component**

#### **Update QueryDialog for Manager Use**

```javascript
// Modify QueryDialog.jsx to support manager recipients
const recipientOptions = useMemo(() => {
  if (userRole === "FI_MANAGER" || userRole === "AGENCY_MANAGER") {
    return [
      { value: "FI_AGENT", label: "FI Agent (Assigned to Case)" },
      { value: "COE", label: "COE Team" },
      { value: "FCU_AGENT", label: "FCU Agent" },
      { value: "PD_AGENT", label: "PD Agent" },
    ];
  }
  // ... existing agent logic ...
}, [userRole]);
```

---

## 🛠️ **IMPLEMENTATION STEPS**

### **Step 1: Add Imports** (Both Files)

```javascript
import { QuestionAnswer, Badge } from "@mui/icons-material";
import QueryDialog from "../../../components/QueryDialog";
import {
  listQueries,
  QueryStatus,
  countOpenQueries,
} from "../../../los/queries";
```

### **Step 2: Add State** (Both Files)

```javascript
const [queryDialogOpen, setQueryDialogOpen] = useState(false);
```

### **Step 3: Add Handler**

```javascript
const handleRaiseQuery = () => {
  if (!caseData) return;
  setQueryDialogOpen(true);
};

const handleQuerySubmit = (queryData) => {
  // Create query in localStorage
  const query = {
    id: `Q${Date.now()}`,
    caseId: caseData.id,
    ...queryData,
    raisedBy: user?.name,
    raisedAt: new Date().toISOString(),
    status: "OPEN",
  };
  localStorage.setItem(`query_${query.id}`, JSON.stringify(query));

  // Show notification
  alert(`✅ Query raised to ${queryData.raisedTo}`);
  setQueryDialogOpen(false);
};
```

### **Step 4: Add UI Components**

See Phase 1 & 2 sections above for exact placement

---

## 📊 **COMPARISON: Agent vs Manager Query Features**

| Feature              | FI Agent  | FI Manager | Gap                               |
| -------------------- | --------- | ---------- | --------------------------------- |
| Raise Query Button   | ✅ Exists | ❌ Missing | Manager can't raise queries       |
| Queries Tab          | ✅ Exists | ❌ Missing | Manager can't view queries        |
| Queries to Me Bucket | ✅ Exists | ❌ Missing | Manager can't see queries to them |
| Query Response       | ✅ Works  | ❌ Missing | Manager can't respond             |
| Query Notifications  | ✅ Works  | ❌ Missing | Manager not notified              |
| Query Validation     | ✅ Works  | N/A        | -                                 |

**Agents have 100% query features, Managers have 0%** ❌

---

## 🚨 **CRITICAL WORKFLOW BREAKS**

### **Scenario 1: Manager Reviews Case, Finds Issue**

**Current Behavior**:

1. Manager opens case in `ManagerCaseDetails.jsx`
2. Sees incorrect information
3. **NO WAY to raise query to agent** ❌
4. **Forced to contact agent offline** (call/email/Slack) ❌

**Expected Behavior**:

1. Manager clicks "Raise Query" button
2. Selects recipient (Agent or COE)
3. Types query message
4. Agent/COE gets notification
5. Query tracked in system ✅

---

### **Scenario 2: Agent Raises Query to Manager**

**Current Behavior**:

1. Agent raises query to "FI_MANAGER"
2. Query saved to `localStorage`
3. **Manager has NO UI to see it** ❌
4. **Query never gets answered** ❌
5. **Agent can't submit case** (hard stop) ❌

**Expected Behavior**:

1. Manager sees notification badge on "Queries to Me" tab
2. Navigates to "Queries to Me (2)"
3. Opens query, reads message
4. Responds with answer
5. Agent can proceed ✅

---

## 🎯 **RECOMMENDED IMPLEMENTATION PLAN**

### **Priority Order:**

1. **P0 - Immediate** (1-2 days):
   - Add "Raise Query" button in `ManagerCaseDetails.jsx`
   - Add "Queries" tab in `ManagerCaseDetails.jsx`
   - Connect to existing `QueryDialog` component

2. **P0 - Next** (1 day):
   - Add "Queries to Me" tab in `AgencyManagerCases.jsx`
   - Show query badge count
   - Filter cases by queries

3. **P1 - Enhancement** (1 day):
   - Add query notification icons
   - Add query response interface
   - Add query resolution workflow

### **Total Effort**: 3-4 days

---

## ✅ **DEFINITION OF DONE**

### **Manager Query Features Complete When:**

- [x] Manager can click "Raise Query" button in case details
- [x] Manager can select recipient (Agent/COE)
- [x] Manager can type query message
- [x] Query saves to localStorage
- [x] Manager can see "Queries to Me" tab in cases page
- [x] "Queries to Me" tab shows badge count
- [x] Manager can view queries raised to them
- [x] Manager can respond to queries
- [x] Manager can see query status (Open/Responded/Resolved)
- [x] "Queries" tab exists in case details
- [x] Case queries display correctly
- [x] Queries can be filtered by status
- [x] Manager gets notification when query raised to them
- [x] Query resolution moves case back to original bucket

---

## 📝 **FILES TO MODIFY**

| File                     | Lines    | Changes Required                                    |
| ------------------------ | -------- | --------------------------------------------------- |
| `ManagerCaseDetails.jsx` | 827      | Add Raise Query button, Queries tab, query list UI  |
| `AgencyManagerCases.jsx` | 1323     | Add Queries to Me tab, query filtering, badge count |
| `QueryDialog.jsx`        | Existing | Add manager as valid recipient                      |
| `queries.js`             | Existing | Ensure manager roles supported                      |

---

## 🔗 **RELATED FEATURES** (Already Implemented)

✅ **For reference, these work for agents**:

- `FIAgentTasksPage.jsx` - Has "Queries to Me" tab
- `FCUTasksPage.jsx` - Has "Queries" tab
- `PDTasksPage.jsx` - Has "Queries" tab
- `FIAgentForm.jsx` - Has "Raise Query" button
- `FCUAgentForm.jsx` - Has "Raise Query" button
- `PDAgentForm.jsx` - Has "Raise Query" button
- `QueryDialog.jsx` - Works for agents
- `queries.js` - Full query CRUD operations

**Just need to add the same to Manager pages!**

---

## 🎯 **SUMMARY**

### **Current State**: ❌ **0% Implemented**

- Manager pages have ZERO query capabilities
- Critical workflow break for manager-agent communication
- BR14.11 compliance is 0%

### **Required**:

- Add "Raise Query" to `ManagerCaseDetails.jsx`
- Add "Queries to Me" tab to `AgencyManagerCases.jsx`
- Add "Queries" tab to `ManagerCaseDetails.jsx`
- Connect to existing query infrastructure

### **Impact**: **CRITICAL**

Without this feature, managers cannot:

- Communicate with agents through the app
- Track queries raised to them
- Monitor query resolution
- Complete proper case review workflow

### **Effort**: 3-4 days

### **Priority**: **P0 - BLOCKER**

---

**This is a critical gap that breaks the manager workflow!** 🚨

**Implementation should start immediately!** 🚀
