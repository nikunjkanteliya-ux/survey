import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Typography, Stack, Chip, Paper, Button, Tabs, Tab,
  Alert, IconButton, Divider, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, MenuItem, Drawer, Avatar
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import UndoIcon from '@mui/icons-material/Undo';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import PersonIcon from '@mui/icons-material/Person';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import HistoryIcon from '@mui/icons-material/History';
import ReplyIcon from '@mui/icons-material/Reply';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import NumbersIcon from '@mui/icons-material/Numbers';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import CategoryIcon from '@mui/icons-material/Category';
import InfoIcon from '@mui/icons-material/Info';
import BusinessIcon from '@mui/icons-material/Business';
import BadgeIcon from '@mui/icons-material/Badge';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import UpdateIcon from '@mui/icons-material/Update';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import QrCodeIcon from '@mui/icons-material/QrCode';
import DescriptionIcon from '@mui/icons-material/Description';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import CloseIcon from '@mui/icons-material/Close';
import { generateMockCases, STATUS_META, PRIORITY_META, MODULE_META, mockQueriesData } from '../caseModuleData';
import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../../Layouts/dashboard/ViewDetailsLayout';
import DecisionThread from '../../../../components/DecisionThread';

const P = '#0d4689';
const BG = '#f5f7fa'; // Updated bg
const BORDER = '#e2e8f0';

function QueryStatusChip({ status }) {
  const colors = {
    Open: { bg: '#DBEAFE', c: '#2563EB' },
    Overdue: { bg: '#FEE2E2', c: '#DC2626' },
    Responded: { bg: '#FEF3C7', c: '#D97706' },
    Escalated: { bg: '#FCE7F3', c: '#DB2777' },
    Resolved: { bg: '#D1FAE5', c: '#059669' },
  };
  const s = colors[status] || { bg: '#f1f5f9', c: '#64748b' };
  return <Chip label={status} size="small" sx={{ bgcolor: s.bg, color: s.c, fontWeight: 700, fontSize: 11, fontFamily: '"Poppins",sans-serif' }} />;
}

export default function ValuationCaseDetails() {
  const module = "Valuation";
  const routeBase = "/credit-manager/cases/valuation";
  const reportTabLabel = "Valuation Report";
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [approveDialog, setApproveDialog] = useState(false);
  const [reworkDialog, setReworkDialog] = useState(false);
  const [escalateDialog, setEscalateDialog] = useState(false);
  const [threadDrawer, setThreadDrawer] = useState({ open: false, query: null });
  const [previewDoc, setPreviewDoc] = useState(null);

  const allCases = generateMockCases(module);
  const caseData = allCases.find(c => c.id === id) || allCases[0];
  const moduleMeta = MODULE_META[module];

  // Queries for this specific case
  const caseQueries = mockQueriesData.filter(q => q.caseId === id || q.caseId.startsWith(module));

  const isOverdue = new Date(caseData.tatDueAt) < new Date() && caseData.status !== 'Completed';
  const displayStatus = isOverdue ? 'Overdue' : caseData.status;
  const statusMeta = STATUS_META[displayStatus] || { bg: '#f1f5f9', color: '#64748b' };
  const priorityMeta = PRIORITY_META[caseData.priority] || { bg: '#f1f5f9', color: '#64748b' };

  const TABS = [
    { label: 'Overview', icon: <PersonIcon sx={{ fontSize: 15 }} /> },
    { label: 'Case Info', icon: <AssignmentIcon sx={{ fontSize: 15 }} /> },
    { label: reportTabLabel, icon: <HomeWorkIcon sx={{ fontSize: 15 }} /> },
    { label: 'Documents', icon: <PhotoCameraIcon sx={{ fontSize: 15 }} /> },
    { label: `Queries (${caseQueries.length})`, icon: <QuestionAnswerIcon sx={{ fontSize: 15 }} /> },
    { label: 'Audit Trail', icon: <HistoryIcon sx={{ fontSize: 15 }} /> },
  ];

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8, fontFamily: '"Poppins",sans-serif' }}>
      <ViewDetailsHeader
        title={caseData.id}
        breadcrumbs={`Credit Manager / Cases / ${moduleMeta?.label} / View`}
        statusLabel={displayStatus}
        statusColor={{ bg: statusMeta.bg, color: statusMeta.color }}
        onClose={() => navigate('/credit-manager/cases')}
        extraChips={[
          { label: caseData.priority, bg: priorityMeta.bg, color: priorityMeta.color },
          { label: moduleMeta?.label, bg: moduleMeta?.bg, color: moduleMeta?.color }
        ]}
        extraActions={
          caseData.status !== 'Completed' ? (
            <Stack direction="row" spacing={1}>
              <Button size="small" variant="contained" startIcon={<CheckCircleIcon />}
                onClick={() => setApproveDialog(true)}
                sx={{ bgcolor: '#059669', textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', boxShadow: 'none', fontSize: 12 }}>
                Approve
              </Button>
              <Button size="small" variant="outlined" startIcon={<UndoIcon />}
                onClick={() => setReworkDialog(true)}
                sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#EA580C', color: '#EA580C', fontSize: 12 }}>
                Return
              </Button>
              <Button size="small" variant="outlined" startIcon={<WarningAmberIcon />}
                onClick={() => setEscalateDialog(true)}
                sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#ef4444', color: '#ef4444', fontSize: 12 }}>
                Escalate
              </Button>
            </Stack>
          ) : null
        }
        tabs={
          <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto"
            sx={{ mt: 2, '& .MuiTab-root': { textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, fontSize: 12, minHeight: 44 }, '& .Mui-selected': { color: P }, '& .MuiTabs-indicator': { bgcolor: P, height: 3 } }}>
            {TABS.map((t, i) => <Tab key={i} label={t.label} icon={t.icon} iconPosition="start" />)}
          </Tabs>
        }
      />

      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 4, mt: 4 }}>

        {/* Tab 0: Overview */}
        {tab === 0 && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
            <SectionCard title="Case Summary" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={NumbersIcon} label="Case ID" value={caseData.id} />
                <DetailItem icon={PersonIcon} label="Borrower Name" value={caseData.borrowerName} />
                <DetailItem icon={AccountBalanceIcon} label="Bank" value={caseData.bank} />
                <DetailItem icon={CreditCardIcon} label="Loan Type" value={caseData.loanType} />
                <DetailItem icon={AttachMoneyIcon} label="Loan Amount" value={`₹${(caseData.amount / 100000).toFixed(1)}L`} />
                <DetailItem icon={CategoryIcon} label="Module" value={moduleMeta?.label} />
              </Stack>
            </SectionCard>
            <SectionCard title="Assignment & Status" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={InfoIcon} label="Status" value={displayStatus} />
                <DetailItem icon={WarningAmberIcon} label="Priority" value={caseData.priority} />
                <DetailItem icon={BusinessIcon} label="Agency" value={caseData.agencyName} />
                <DetailItem icon={BadgeIcon} label="Assigned Agent" value={caseData.assignedTo} />
                <DetailItem icon={CalendarTodayIcon} label="TAT Due" value={new Date(caseData.tatDueAt).toLocaleDateString()} />
                <DetailItem icon={UpdateIcon} label="Last Updated" value={new Date(caseData.updatedAt).toLocaleDateString()} />
              </Stack>
            </SectionCard>
          </Stack>
        )}

        {/* Tab 1: Case Info */}
        {tab === 1 && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
            <SectionCard title="Customer Information" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={PersonIcon} label="Customer Name" value={caseData.borrowerName} />
                <DetailItem icon={PhoneIcon} label="Mobile" value={caseData.customerMobile} />
                <DetailItem icon={LocationOnIcon} label="Address" value={caseData.address} />
              </Stack>
            </SectionCard>
            <SectionCard title="Loan Information" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={CreditCardIcon} label="Loan Type" value={caseData.loanType} />
                <DetailItem icon={AttachMoneyIcon} label="Loan Amount" value={`₹${(caseData.amount / 100000).toFixed(1)}L`} />
                <DetailItem icon={AccountBalanceIcon} label="Bank" value={caseData.bank} />
                <DetailItem icon={QrCodeIcon} label="Product Code" value="HL-MH-001" />
              </Stack>
            </SectionCard>
          </Stack>
        )}

        {/* Tab 2: Module-Specific Report */}
        {tab === 2 && (
          <SectionCard title={reportTabLabel}>
            <Alert severity="info" sx={{ mb: 4, borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
              The {reportTabLabel} submitted by the agency will appear here after agent submission.
            </Alert>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
              <DetailItem icon={FactCheckIcon} label="Report Status" value="Submitted by Agent" />
              <DetailItem icon={CalendarTodayIcon} label="Submitted On" value={new Date(caseData.updatedAt).toLocaleDateString()} />
              <DetailItem icon={BadgeIcon} label="Verified By" value="Pending QC Review" />
              <DetailItem icon={DescriptionIcon} label="QC Remarks" value="—" />
              {module === 'Legal' && <DetailItem icon={FactCheckIcon} label="Legal Opinion" value="Title Clear – Marketable" />}
              {module === 'Valuation' && <DetailItem icon={AttachMoneyIcon} label="Market Value" value="₹85,00,000" />}
              {module === 'Valuation' && <DetailItem icon={AttachMoneyIcon} label="Forced Sale Value" value="₹72,00,000" />}
              {module === 'FI' && <DetailItem icon={FactCheckIcon} label="Residence Confirmed" value="Yes" />}
              {module === 'FI' && <DetailItem icon={FactCheckIcon} label="Neighbourhood Feedback" value="Positive" />}
              {module === 'FCU' && <DetailItem icon={FactCheckIcon} label="Fraud Risk Score" value="Low (12/100)" />}
              {module === 'PD' && <DetailItem icon={FactCheckIcon} label="Discussion Outcome" value="Cooperative" />}
            </Box>
          </SectionCard>
        )}

        {/* Tab 3: Documents */}
        {tab === 3 && (
          <SectionCard title="Case Documents">
            {['Photo Report', 'Address Proof', 'Signed Declaration', 'Supporting Evidence', 'QC Checklist'].map((doc, i) => (
              <Stack key={i} direction="row" justifyContent="space-between" alignItems="center" sx={{ py: 1.5, borderBottom: '1px solid #f1f5f9' }}>
                <Typography sx={{ fontSize: 13, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{doc}</Typography>
                <Button size="small" variant="outlined" onClick={() => setPreviewDoc(doc)} sx={{ textTransform: 'none', borderRadius: 2, fontSize: 11, borderColor: BORDER, color: P }}>View</Button>
              </Stack>
            ))}
          </SectionCard>
        )}

        {/* Tab 4: Queries (Merged) */}
        {tab === 4 && (
          <SectionCard title={`Queries for Case ${id}`}>
            {caseQueries.length === 0 ? (
              <Alert severity="info" sx={{ borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>No queries raised for this case.</Alert>
            ) : (
              <Box>
                {caseQueries.map((q, i) => (
                  <Paper key={q.id} elevation={0} sx={{ p: 2.5, mb: 2, border: `1px solid ${BORDER}`, borderRadius: 2 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Box>
                        <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                          <Typography sx={{ fontWeight: 800, fontSize: 13, color: P, fontFamily: '"Poppins",sans-serif' }}>{q.id}</Typography>
                          <QueryStatusChip status={q.status} />
                          <Chip label={q.priority} size="small" sx={{ fontSize: 10, fontWeight: 700, bgcolor: q.priority === 'High' ? '#FEE2E2' : q.priority === 'Medium' ? '#FEF3C7' : '#DBEAFE', color: q.priority === 'High' ? '#DC2626' : q.priority === 'Medium' ? '#D97706' : '#2563EB' }} />
                        </Stack>
                        <Typography sx={{ fontSize: 12, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>
                          <b>Type:</b> {q.type} &nbsp;·&nbsp; <b>Raised By:</b> {q.raisedBy} &nbsp;·&nbsp; <b>Created:</b> {q.created}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={0.5}>
                        {q.status !== 'Resolved' && (
                          <Button size="small" startIcon={<ReplyIcon />} variant="outlined"
                            onClick={() => setThreadDrawer({ open: true, query: q })}
                            sx={{ textTransform: 'none', fontSize: 11, fontWeight: 700, borderColor: P, color: P }}>
                            Reply
                          </Button>
                        )}
                        <Button size="small" startIcon={<QuestionAnswerIcon />} variant="outlined"
                          onClick={() => setThreadDrawer({ open: true, query: q })}
                          sx={{ textTransform: 'none', fontSize: 11, fontWeight: 700 }}>
                          Thread
                        </Button>
                      </Stack>
                    </Stack>
                  </Paper>
                ))}
              </Box>
            )}
          </SectionCard>
        )}

        {/* Tab 5: Audit Trail */}
        {tab === 5 && (
          <SectionCard title="Audit Trail">
            {[
              { action: 'Case Created', by: 'System', on: new Date(caseData.updatedAt).toLocaleDateString() },
              { action: 'Assigned to Agency', by: 'Credit Manager', on: new Date(caseData.updatedAt).toLocaleDateString() },
              { action: 'Report Submitted by Agent', by: caseData.assignedTo, on: new Date(caseData.updatedAt).toLocaleDateString() },
              { action: 'Pending QC Review', by: 'System', on: 'Awaiting' },
            ].map((step, i) => (
              <Stack key={i} direction="row" spacing={2} sx={{ mb: 2 }}>
                <Box sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: i < 2 ? '#D1FAE5' : '#f1f5f9', border: `2px solid ${i < 2 ? '#059669' : BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {i < 2 ? <CheckCircleIcon sx={{ fontSize: 14, color: '#059669' }} /> : <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#cbd5e1' }} />}
                </Box>
                <Box>
                  <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>{step.action}</Typography>
                  <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{step.by} · {step.on}</Typography>
                </Box>
              </Stack>
            ))}
          </SectionCard>
        )}
      </Box>

      {/* Approve Dialog */}
      <Dialog open={approveDialog} onClose={() => setApproveDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#059669', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Approve Case</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 3 }}>
          <Alert severity="success" sx={{ borderRadius: '8px', mb: 2, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Approving case <b>{id}</b></Alert>
          <TextField label="Approval Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setApproveDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => setApproveDialog(false)} variant="contained" sx={{ bgcolor: '#059669', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Confirm Approval</Button>
        </DialogActions>
      </Dialog>

      {/* Rework Dialog */}
      <Dialog open={reworkDialog} onClose={() => setReworkDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#EA580C', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Return for Rework</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 3 }}>
          <Alert severity="warning" sx={{ borderRadius: '8px', mb: 2, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Returning case <b>{id}</b> to agency for rework</Alert>
          <Stack spacing={2}>
            <TextField select label="Rework Reason" size="small" defaultValue="" fullWidth InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Incomplete Report', 'Missing Documents', 'Incorrect Findings', 'Photo Quality Issues', 'Other'].map(r => (
                <MenuItem key={r} value={r} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{r}</MenuItem>
              ))}
            </TextField>
            <TextField label="Remarks for Agent" size="small" multiline rows={3} fullWidth InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setReworkDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => setReworkDialog(false)} variant="contained" sx={{ bgcolor: '#EA580C', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Send for Rework</Button>
        </DialogActions>
      </Dialog>

      {/* Escalate Dialog */}
      <Dialog open={escalateDialog} onClose={() => setEscalateDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#ef4444', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Escalate Case</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 3 }}>
          <Alert severity="error" sx={{ borderRadius: '8px', mb: 2, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Escalating case <b>{id}</b></Alert>
          <Stack spacing={2}>
            <TextField select label="Escalate To" size="small" defaultValue="Bank Admin" fullWidth InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Bank Admin', 'COE', 'Senior Agency Manager', 'Zonal Manager'].map(r => (
                <MenuItem key={r} value={r} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{r}</MenuItem>
              ))}
            </TextField>
            <TextField label="Escalation Remarks" size="small" multiline rows={3} fullWidth InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setEscalateDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => setEscalateDialog(false)} variant="contained" sx={{ bgcolor: '#ef4444', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Escalate</Button>
        </DialogActions>
      </Dialog>

      {/* Document Preview Dialog */}
      <Dialog open={!!previewDoc} onClose={() => setPreviewDoc(null)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#1e293b', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Document Preview: {previewDoc}
          <IconButton size="small" onClick={() => setPreviewDoc(null)}><CloseIcon /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400, bgcolor: '#f8fafc' }}>
          <Box sx={{ width: 80, height: 80, borderRadius: 2, bgcolor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
             <Typography sx={{ color: '#64748b', fontSize: 24, fontWeight: 800 }}>DOC</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"Poppins",sans-serif' }}>Preview not available in mock mode.</Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0, borderTop: '1px solid #e2e8f0', mt: 'auto' }}>
           <Button variant="contained" sx={{ bgcolor: P, textTransform: 'none', borderRadius: 2, fontWeight: 700 }}>Download</Button>
        </DialogActions>
      </Dialog>

      <DecisionThread open={threadDrawer.open} onClose={() => setThreadDrawer({ open: false, query: null })} caseId={threadDrawer.query?.id} />
    </Box>
  );
}
