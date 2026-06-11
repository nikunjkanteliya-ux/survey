# 🧪 TESTING GUIDE - Manager Queries with Dummy Data

## 🚀 QUICK START (3 Steps)

### **Step 1: Open Browser Console**

1. Open your app in browser: `http://localhost:5000`
2. Press **F12** to open DevTools
3. Click **Console** tab

---

### **Step 2: Paste & Run Script**

1. Open file: `ADD_DUMMY_QUERIES.js`
2. **Copy ALL content** (Ctrl+A, Ctrl+C)
3. **Paste into Console** (Ctrl+V)
4. Press **Enter**

---

### **Step 3: Page Auto-Reloads**

- Script will auto-reload page in 2 seconds
- ✅ Dummy queries are now in localStorage!

---

## 📊 WHAT DUMMY DATA IS CREATED

### **5 Queries TO Managers** (For "Queries to Me" tab)

| Query ID | Case | Raised By            | To          | Subject                       | Status |
| -------- | ---- | -------------------- | ----------- | ----------------------------- | ------ |
| Q1001    | C001 | Agent Ramesh         | MANAGER     | Employment verification issue | OPEN   |
| Q1002    | C011 | FCU Specialist Priya | FCU_MANAGER | Document mismatch             | OPEN   |
| Q1003    | C003 | PD Agent Vikram      | MANAGER     | Applicant not available       | OPEN   |
| Q1004    | C008 | Agent Sneha          | FI_MANAGER  | Property access required      | OPEN   |
| Q1005    | C013 | FCU Agent Arun       | MANAGER     | High risk indicator           | OPEN   |

### **2 Queries FROM Managers** (For case "Queries" tab)

| Query ID | Case | Raised By      | To       | Subject             | Status    |
| -------- | ---- | -------------- | -------- | ------------------- | --------- |
| Q2001    | C001 | FI Manager     | FI_AGENT | Verify co-applicant | RESPONDED |
| Q2002    | C011 | Agency Manager | FI_AGENT | Recheck boundaries  | RESOLVED  |

---

## ✅ VERIFICATION STEPS

### **Test 1: "Queries to Me" Tab Shows Data**

1. **Login** as Manager (any manager role)
2. **Navigate** to Cases page: `/fi/manager/cases` or `/fcu/manager/cases`
3. **Click** "Queries to Me" tab (last tab)
4. **Expected**:
   - ✅ Red badge shows **(5)** or fewer (depending on manager role)
   - ✅ Table shows cases: C001, C003, C008, C011, C013
   - ✅ Each case has open query

### **Test 2: Case "Queries" Tab Shows Details**

1. **Open** Case C001 (click View in cases table)
2. **Click** "Queries" tab (last tab)
3. **Expected**:
   - ✅ Shows "Case Queries (2)" (1 to manager, 1 from manager)
   - ✅ Chip shows "2 Open" or "1 Open"
   - ✅ Query cards display with color-coded status
   - ✅ Can see query subject, message, timestamp

### **Test 3: "Raise Query" Button Works**

1. **Open** any case
2. **Click** RED "Raise Query" button
3. **Fill**:
   - Subject: "Test query from console script"
   - Message: "This is a test"
   - Recipient: "FI_AGENT"
4. **Submit**
5. **Expected**:
   - ✅ Success alert shown
   - ✅ Query appears in "Queries" tab
   - ✅ New query ID (Q + timestamp)

---

## 🔍 WHAT EACH QUERY TESTS

### **Q1001** - Employment Verification

- **Tests**: Basic query to MANAGER
- **Scenario**: Agent needs guidance on non-working phone
- **Status**: OPEN (manager needs to respond)

### **Q1002** - Document Mismatch

- **Tests**: FCU-specific query to FCU_MANAGER
- **Scenario**: Name mismatch between documents
- **Status**: OPEN (critical decision needed)

### **Q1003** - Applicant Unavailable

- **Tests**: PD-specific query to MANAGER
- **Scenario**: Scheduling issue for night shift worker
- **Status**: OPEN (1 day old - breaching TAT?)

### **Q1004** - Property Access

- **Tests**: FI-specific query to FI_MANAGER
- **Scenario**: Property locked, owner away
- **Status**: OPEN (3 hours old)

### **Q1005** - High Risk Flag

- **Tests**: Urgent FCU query to MANAGER
- **Scenario**: Fraud indicator found
- **Status**: OPEN (30 mins ago - needs immediate action)

### **Q2001** - Manager to Agent

- **Tests**: Manager query with RESPONSE
- **Scenario**: Manager asking for more docs
- **Status**: RESPONDED (agent replied)

### **Q2002** - Resolved Query

- **Tests**: Complete query lifecycle
- **Scenario**: Property measurement issue
- **Status**: RESOLVED (issue fixed)

---

## 🎨 EXPECTED UI

### **"Queries to Me" Tab**

```
┌─────────────────────────────────────────────────────────────┐
│ All (45) | Pending (12) | WIP (15) | QC (5) | Queries to Me │
│                                                    ↑          │
│                                            Red Badge (5)     │
└─────────────────────────────────────────────────────────────┘

Table shows:
- C001 (FI) - Employment verification issue
- C003 (PD) - Applicant not available
- C008 (FI) - Property access required
- C011 (FCU) - Document mismatch
- C013 (FCU) - High risk indicator
```

### **Case "Queries" Tab**

```
┌─────────────────────────────────────────────────────────────┐
│ Case Queries (2)                           [2 Open] chip    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ 🔴 Employment verification issue            [OPEN]   │   │
│ │ Raised by: Agent Ramesh Kumar               2h ago   │   │
│ │ To: MANAGER                                          │   │
│ │ ─────────────────────────────────────────────────── │   │
│ │ The employer phone number is not working...         │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ 🔵 Please verify co-applicant       [RESPONDED]      │   │
│ │ Raised by: FI Manager                      4h ago    │   │
│ │ To: FI_AGENT                                         │   │
│ │ ─────────────────────────────────────────────────── │   │
│ │ The co-applicant income proof is unclear...         │   │
│ │                                                      │   │
│ │ 📩 Responses (1):                                   │   │
│ │   Agent replied 2h ago: I have collected...         │   │
│ └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🧹 CLEANUP COMMANDS

### **Clear All Queries** (Fresh Start)

```javascript
Object.keys(localStorage)
  .filter((k) => k.startsWith("query_"))
  .forEach((k) => localStorage.removeItem(k));
location.reload();
```

### **Check Current Query Count**

```javascript
console.log(
  "Total queries:",
  Object.keys(localStorage).filter((k) => k.startsWith("query_")).length,
);
Object.keys(localStorage)
  .filter((k) => k.startsWith("query_"))
  .forEach((k) => {
    const q = JSON.parse(localStorage.getItem(k));
    console.log(
      `${q.id}: ${q.subject} (${q.status}) - ${q.raisedBy} → ${q.raisedTo}`,
    );
  });
```

### **View Specific Query**

```javascript
const query = JSON.parse(localStorage.getItem("query_Q1001"));
console.table(query);
```

---

## 🐛 TROUBLESHOOTING

### **Issue**: "Queries to Me" tab empty

**Solution**:

1. Check console for script success message
2. Verify localStorage has queries:
   ```javascript
   Object.keys(localStorage).filter((k) => k.startsWith("query_"));
   ```
3. Check manager role matches query `raisedTo`:
   - FI Manager sees queries with `raisedTo: 'FI_MANAGER'` or `'MANAGER'`
   - FCU Manager sees queries with `raisedTo: 'FCU_MANAGER'` or `'MANAGER'`
4. Ensure you're on correct manager role

### **Issue**: Badge shows 0

**Reason**: Badge only counts **OPEN** queries  
**Solution**: Check query status. RESPONDED/RESOLVED queries don't show in badge

### **Issue**: Script doesn't run

**Solution**:

1. Copy entire script (including all comments)
2. Make sure Console tab is open (not Elements/Network)
3. Paste and press Enter
4. Look for ✅ success message

---

## 📊 TEST SCENARIOS

### **Scenario 1: Manager Reviews Pending Queries**

1. Login as FI Manager
2. See **RED badge (3)** on "Queries to Me"
3. Click tab → See 3 cases with queries
4. Click C001 → View query details
5. Decide: Respond or reassign case

### **Scenario 2: Manager Raises New Query**

1. Open Case C002 (no queries yet)
2. Click **"Raise Query"** button
3. Ask agent for clarification
4. Query saved and tracked

### **Scenario 3: Agent Responds to Manager**

1. Agent sees query in "Queries to Me" tab
2. Responds with answer
3. Query status: OPEN → RESPONDED
4. Manager sees response in case "Queries" tab

---

## ✅ SUCCESS CRITERIA

After running script, you should see:

- [x] "Queries to Me" tab exists in Manager Cases page
- [x] Red badge shows count (1-5 depending on role)
- [x] Clicking tab shows cases with open queries
- [x] Case "Queries" tab shows query details
- [x] Query cards have color-coded status chips
- [x] "Raise Query" button works
- [x] New queries save to localStorage
- [x] Query count updates dynamically

---

## 🎯 NEXT STEPS

1. **Run script** to add dummy data
2. **Test all features** per verification steps
3. **Clear data** when done testing
4. **Ready for real data** - Script shows proof of concept works!

---

**Script Location**: `ADD_DUMMY_QUERIES.js`  
**Testing Time**: ~5 minutes  
**Data Cleanup**: 1 command (see Cleanup section)

---

Happy Testing! 🚀
