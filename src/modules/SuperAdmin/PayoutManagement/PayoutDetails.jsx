import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Stack, Chip, Paper, Button, Tabs, Tab, Alert, IconButton, Divider, Dialog, DialogTitle, DialogContent, DialogActions, Snackbar, TextField } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LinkIcon from '@mui/icons-material/Link';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import HistoryIcon from '@mui/icons-material/History';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import BusinessIcon from '@mui/icons-material/Business';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CodeIcon from '@mui/icons-material/Code';
import DescriptionIcon from '@mui/icons-material/Description';
import DateRangeIcon from '@mui/icons-material/DateRange';
import ShieldIcon from '@mui/icons-material/Shield';
import PaymentsIcon from '@mui/icons-material/Payments';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CategoryIcon from '@mui/icons-material/Category';

import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../Layouts/dashboard/ViewDetailsLayout';
import StatusChip from '../components/StatusChip';
import { payoutList, PAYOUT_STATUS_META, fmt } from '../data/payoutMockData';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

const TABS = [
    { label: 'Payout Details', icon: <ReceiptLongIcon sx={{ fontSize: 16 }} /> },
    { label: 'Linked Application', icon: <LinkIcon sx={{ fontSize: 16 }} /> },
    { label: 'Clawback Info', icon: <AccountBalanceWalletIcon sx={{ fontSize: 16 }} /> },
    { label: 'Approval Trail', icon: <HistoryIcon sx={{ fontSize: 16 }} /> },
];

function TrailStep({ label, by, on, note, done, last }) {
  return (
    <Box sx={{ display: 'flex', gap: 2 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ width: 26, height: 26, borderRadius: '50%', bgcolor: done ? P : '#f1f5f9', border: `2px solid ${done ? P : BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {done ? <CheckCircleIcon sx={{ fontSize: 13, color: '#fff' }} /> : <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#cbd5e1' }} />}
        </Box>
        {!last && <Box sx={{ width: 2, height: 28, bgcolor: BORDER, mt: 0.5, mb: 0.5 }} />}
      </Box>
      <Box sx={{ pb: last ? 0 : 2 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, color: done ? '#1e293b' : '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>{label}</Typography>
        {(by || on) && <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{[by, on].filter(Boolean).join(' · ')}</Typography>}
        {note && <Typography sx={{ fontSize: 11, color: '#94a3b8', fontStyle: 'italic', fontFamily: '"Poppins",sans-serif', mt: 0.25 }}>{note}</Typography>}
      </Box>
    </Box>
  );
}

export default function PayoutDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [dialog, setDialog] = useState(null);
  const [toast, setToast] = useState('');
  const [reason, setReason] = useState('');

  const payout = payoutList.find(p => p.id === id);

  if (!payout) return (
    <Box sx={{ p: 4, textAlign: 'center', bgcolor: BG, minHeight: '100vh' }}>
      <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 18, fontWeight: 700 }}>Record not found</Typography>
      <Button sx={{ mt: 2 }} onClick={() => navigate('/super-admin/payout-management')}>Back to Payouts</Button>
    </Box>
  );

  const sm = PAYOUT_STATUS_META[payout.status] || {};
  const gstAmt = Math.round(payout.payableAmt * 0.18);
  const totalWithGst = payout.payableAmt + gstAmt;

  const canApprove = ['Calculated', 'Under Review'].includes(payout.status);

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8, fontFamily: '"Poppins",sans-serif' }}>
      <ViewDetailsHeader
        title={payout.id}
        breadcrumbs={`Super Admin / Payouts / View`}
        statusLabel={payout.status}
        statusColor={sm}
        onClose={() => navigate('/super-admin/payout-management')}
        extraChips={[
            { label: payout.product },
            { label: `${payout.partner} · ${payout.bank}` },
            { label: `App ID: ${payout.appId}` }
        ]}
        extraActions={
          <Stack direction="row" spacing={1.5}>
              <Button size="small" disabled={!canApprove} variant="contained" startIcon={<CheckCircleIcon />}
                  onClick={() => setDialog('approve')}
                  sx={{ textTransform: 'none', fontFamily: '"Poppins", sans-serif', fontWeight: 700, borderRadius: '8px', bgcolor: canApprove ? '#059669' : '#d1d5db', color: '#fff', boxShadow: 'none', fontSize: 12, '&:hover': { bgcolor: canApprove ? '#047857' : '#d1d5db' }, '&.Mui-disabled': { bgcolor: '#f1f5f9', color: '#94a3b8' } }}>
                  Approve
              </Button>
              <Button size="small" disabled={!canApprove} variant="outlined" startIcon={<PauseCircleIcon />}
                  onClick={() => { setReason(''); setDialog('hold'); }}
                  sx={{ textTransform: 'none', fontFamily: '"Poppins", sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#fcd34d', color: '#d97706', fontSize: 12, '&.Mui-disabled': { borderColor: '#e2e8f0', color: '#94a3b8' } }}>
                  Hold
              </Button>
              <Button size="small" variant="outlined" startIcon={<ReportProblemIcon />}
                  onClick={() => { setReason(''); setDialog('dispute'); }}
                  sx={{ textTransform: 'none', fontFamily: '"Poppins", sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#ef4444', color: '#ef4444', fontSize: 12 }}>
                  Mark Disputed
              </Button>
              <Button size="small" variant="outlined" startIcon={<FileDownloadIcon />}
                  onClick={() => { setDialog('export'); }}
                  sx={{ textTransform: 'none', fontFamily: '"Poppins", sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#6366f1', color: '#6366f1', fontSize: 12 }}>
                  Export MIS
              </Button>
          </Stack>
        }
        tabs={
          <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto"
            sx={{ px: 4, '& .MuiTab-root': { textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, fontSize: 12, minHeight: 44, mx: 0.5 }, '& .Mui-selected': { color: P }, '& .MuiTabs-indicator': { bgcolor: P, height: 3 } }}>
            {TABS.map((t, i) => <Tab key={i} label={t.label} icon={t.icon} iconPosition="start" />)}
          </Tabs>
        }
      />

      {/* KPI Summary Strip */}
      <Box sx={{ bgcolor: '#fff', borderBottom: `1px solid ${BORDER}`, px: 4, py: 2 }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', maxWidth: '1200px', mx: 'auto' }}>
              {[
                  { label: 'Disbursed Amount', value: fmt(payout.disbursedAmt), color: P },
                  { label: 'Commission Earned', value: fmt(payout.commissionAmt), color: '#059669' },
                  { label: 'Clawback Adj.', value: payout.clawbackAdj < 0 ? fmt(payout.clawbackAdj) : '₹0', color: payout.clawbackAdj < 0 ? '#ef4444' : '#94a3b8' },
                  { label: 'Net Payable', value: fmt(payout.payableAmt), color: '#6d28d9' },
              ].map((k, i) => (
                  <Paper key={i} elevation={0} sx={{ p: '16px 14px', borderRadius: '12px', border: `1px solid ${k.color}18`, borderTop: `3px solid ${k.color}`, bgcolor: '#fff' }}>
                      <Typography sx={{ fontWeight: 900, fontSize: '1.2rem', color: k.color, lineHeight: 1, fontFamily: '"Poppins", sans-serif' }}>{k.value}</Typography>
                      <Typography sx={{ fontSize: '0.7rem', color: '#64748b', mt: 0.3, fontFamily: '"Poppins", sans-serif' }}>{k.label}</Typography>
                  </Paper>
              ))}
          </Box>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 4, mt: 4 }}>
        
        {/* TAB 0: Payout Details */}
        {tab === 0 && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
            <SectionCard title="Payout Information" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={BadgeIcon} label="Payout ID" value={payout.id} />
                <DetailItem icon={BusinessIcon} label="Partner" value={payout.partner} />
                <DetailItem icon={AccountBalanceIcon} label="Bank" value={payout.bank} />
                <DetailItem icon={CodeIcon} label="Payout Rule" value={payout.payoutRule} />
                <DetailItem icon={DescriptionIcon} label="Application ID" value={payout.appId} />
                <DetailItem icon={DateRangeIcon} label="Calculated On" value={payout.calculatedOn} />
              </Stack>
            </SectionCard>

            <SectionCard title="Amount Breakdown" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={PaymentsIcon} label="Disbursed Amount" value={fmt(payout.disbursedAmt)} />
                <DetailItem icon={PaymentsIcon} label={`Commission @ ${payout.payoutRule}`} value={fmt(payout.commissionAmt)} />
                <DetailItem icon={WarningAmberIcon} label="Clawback Adjustment" value={payout.clawbackAdj < 0 ? fmt(payout.clawbackAdj) : '₹0'} />
                <DetailItem icon={PaymentsIcon} label="Net Payable (Pre-GST)" value={fmt(payout.payableAmt)} />
                <Divider sx={{ my: 1 }} />
                <DetailItem icon={PaymentsIcon} label="GST (18% on payable)" value={fmt(gstAmt)} />
                <DetailItem icon={PaymentsIcon} label="Total (incl. GST)" value={fmt(totalWithGst)} />
              </Stack>
              <Alert severity={payout.status === 'Paid' ? 'success' : 'info'} sx={{ mt: 3, borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>
                  {payout.status === 'Paid' ? '✅ Payout processed successfully.' : '📊 Payout calculation is pending processing.'}
              </Alert>
            </SectionCard>
          </Stack>
        )}

        {/* TAB 1: Linked Application */}
        {tab === 1 && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
            <SectionCard title="Application Overview" sx={{ flex: 1 }}>
                <Stack spacing={4}>
                    <DetailItem icon={DescriptionIcon} label="App ID" value={payout.appId} />
                    <DetailItem icon={CategoryIcon} label="Product" value={payout.product} />
                    <DetailItem icon={AccountBalanceIcon} label="Bank" value={payout.bank} />
                    <DetailItem icon={PaymentsIcon} label="Disbursed Amount" value={fmt(payout.disbursedAmt)} />
                </Stack>
                <Alert severity="info" sx={{ mt: 3, borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>For more details, view the linked application in the respective module.</Alert>
            </SectionCard>
          </Stack>
        )}

        {/* TAB 2: Clawback Info */}
        {tab === 2 && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
            <SectionCard title="Clawback Status" sx={{ flex: 1 }}>
                {payout.clawbackAdj < 0 ? (
                    <>
                        <Alert severity="error" sx={{ mb: 2.5, borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>
                            ⚠ Clawback of {fmt(payout.clawbackAdj)} has been applied to this payout record.
                        </Alert>
                        <Stack spacing={4}>
                            <DetailItem icon={WarningAmberIcon} label="Clawback Amount" value={fmt(payout.clawbackAdj)} />
                            <DetailItem icon={DescriptionIcon} label="Reason" value="Loan closure/default within clawback window" />
                        </Stack>
                    </>
                ) : (
                    <Alert severity="success" sx={{ borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>
                        ✅ No clawback applied. This payout record is clean.
                    </Alert>
                )}
            </SectionCard>
            <SectionCard title="Clawback Policy Reference" sx={{ flex: 1 }}>
                <Stack spacing={4}>
                    <DetailItem icon={DateRangeIcon} label="Clawback Window" value="6 months from disbursement" />
                    <DetailItem icon={WarningAmberIcon} label="Full Clawback" value="Loans closed within 3 months" />
                    <DetailItem icon={WarningAmberIcon} label="Partial (50%)" value="Loans closed between 3–6 months" />
                </Stack>
                <Alert severity="info" sx={{ mt: 3, borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>
                    Policy: Super Admin Payout Rules Engine v2.0
                </Alert>
            </SectionCard>
          </Stack>
        )}

        {/* TAB 3: Approval Trail */}
        {tab === 3 && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
            <SectionCard title="Approval History Trail" sx={{ flex: 1 }}>
              <Box sx={{ pt: 1, maxWidth: 560 }}>
                  <TrailStep label="Payout Calculated" by="System (Auto)" on={payout.calculatedOn} note={`${payout.payoutRule} applied on ${fmt(payout.disbursedAmt)}`} done />
                  <TrailStep label="Under Review" by={payout.status !== 'Calculated' ? 'Finance Team' : undefined} done={payout.status !== 'Calculated'} note={payout.status === 'On Hold' ? 'Placed on hold pending clarification' : undefined} />
                  <TrailStep label="Payout Approved" by={['Approved', 'Paid'].includes(payout.status) ? (payout.approvedOn || 'System') : undefined} on={payout.approvedOn} done={['Approved', 'Paid'].includes(payout.status)} />
                  <TrailStep label="Payment Processed" by={payout.status === 'Paid' ? 'Accounts - Auto NEFT' : undefined} done={payout.status === 'Paid'} last />
              </Box>
            </SectionCard>
          </Stack>
        )}

      </Box>

      {/* Dialogs */}
      {dialog === 'approve' && (
          <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
              <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#059669', fontFamily: '"Poppins", sans-serif' }}>Approve Payout</DialogTitle>
              <DialogContent>
                  <Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>Approve payout of <b>{fmt(payout.payableAmt)}</b> for <b>{payout.partner}</b>?</Alert>
              </DialogContent>
              <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                  <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                  <Button onClick={() => { setToast(`Payout ${payout.id} approved`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#059669', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Approve</Button>
              </DialogActions>
          </Dialog>
      )}

      {dialog === 'hold' && (
          <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
              <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#d97706', fontFamily: '"Poppins", sans-serif' }}>Put Payout on Hold</DialogTitle>
              <DialogContent>
                  <Alert severity="warning" sx={{ borderRadius: '10px', fontSize: 13, mb: 2 }}>Hold payout for <b>{payout.partner}</b>?</Alert>
                  <TextField fullWidth multiline rows={3} size="small" placeholder="Reason for hold..." value={reason} onChange={(e) => setReason(e.target.value)} sx={{ '& .MuiInputBase-input': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
              </DialogContent>
              <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                  <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                  <Button disabled={!reason.trim()} onClick={() => { setToast(`Payout ${payout.id} put on hold`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#d97706', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Hold</Button>
              </DialogActions>
          </Dialog>
      )}

      {dialog === 'dispute' && (
          <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
              <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#ef4444', fontFamily: '"Poppins", sans-serif' }}>Mark as Disputed</DialogTitle>
              <DialogContent>
                  <Alert severity="error" sx={{ borderRadius: '10px', fontSize: 13, mb: 2 }}>Mark payout <b>{payout.id}</b> as disputed?</Alert>
                  <TextField fullWidth multiline rows={3} size="small" placeholder="Describe the dispute..." value={reason} onChange={(e) => setReason(e.target.value)} sx={{ '& .MuiInputBase-input': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
              </DialogContent>
              <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                  <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                  <Button disabled={!reason.trim()} onClick={() => { setToast(`Payout ${payout.id} marked disputed`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#ef4444', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Disputed</Button>
              </DialogActions>
          </Dialog>
      )}

      {dialog === 'export' && (
          <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
              <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#6366f1', fontFamily: '"Poppins", sans-serif' }}>Export MIS</DialogTitle>
              <DialogContent>
                  <Alert severity="info" sx={{ borderRadius: '10px', fontSize: 13 }}>
                      Generate and download the Payout MIS report for {payout.partner}.
                  </Alert>
              </DialogContent>
              <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                  <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                  <Button onClick={() => { setToast(`MIS Export started`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#6366f1', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Download Report</Button>
              </DialogActions>
          </Dialog>
      )}

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
          <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
