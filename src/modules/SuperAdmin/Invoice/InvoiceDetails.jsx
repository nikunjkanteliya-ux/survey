import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Stack, Button, IconButton, Tabs, Tab, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Alert, Snackbar, MenuItem } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import PauseCircleFilledIcon from '@mui/icons-material/PauseCircleFilled';
import DownloadIcon from '@mui/icons-material/Download';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import DescriptionIcon from '@mui/icons-material/Description';

import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import NumbersIcon from '@mui/icons-material/Numbers';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import BusinessIcon from '@mui/icons-material/Business';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import CategoryIcon from '@mui/icons-material/Category';

import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../Layouts/dashboard/ViewDetailsLayout';

const P = '#0d4689';

const TABS = [
  { label: 'Overview', icon: <DescriptionIcon sx={{ fontSize: 15 }} /> },
  { label: 'Cases & Breakup', icon: <AccountBalanceIcon sx={{ fontSize: 15 }} /> },
  { label: 'Timeline & Audit', icon: <CheckCircleIcon sx={{ fontSize: 15 }} /> },
];

export default function InvoiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [approveDialog, setApproveDialog] = useState(false);
  const [rejectDialog, setRejectDialog] = useState(false);
  const [holdDialog, setHoldDialog] = useState(false);
  const [toast, setToast] = useState('');

  const activeTabLabel = TABS[tab]?.label;

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 8 }}>
      <ViewDetailsHeader
        title={`Invoice ${id}`}
        breadcrumbs={`Super Admin / Invoices / View`}
        statusLabel="Pending Approval"
        statusColor={{ bg: '#FEF3C7', color: '#D97706' }}
        onClose={() => navigate('/super-admin/invoice')}
        extraChips={[{ label: 'Legal Verify Pro' }, { label: 'March 2024' }]}
        extraActions={
          <Stack direction="row" spacing={1}>
            <Button size="small" variant="outlined" startIcon={<PauseCircleFilledIcon />} onClick={() => setHoldDialog(true)} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#e2e8f0', color: '#D97706', fontSize: 12 }}>Put On Hold</Button>
            <Button size="small" variant="outlined" startIcon={<CancelIcon />} onClick={() => setRejectDialog(true)} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#e2e8f0', color: '#DC2626', fontSize: 12 }}>Reject</Button>
            <Button size="small" variant="contained" startIcon={<CheckCircleIcon />} onClick={() => setApproveDialog(true)} sx={{ bgcolor: '#059669', textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', boxShadow: 'none', fontSize: 12, '&:hover': { bgcolor: '#047857' } }}>Approve Invoice</Button>
          </Stack>
        }
        tabs={
          <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto"
            sx={{ px: 4, '& .MuiTab-root': { textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, fontSize: 12, minHeight: 44, mx: 0.5 }, '& .Mui-selected': { color: P }, '& .MuiTabs-indicator': { bgcolor: P, height: 3 } }}>
            {TABS.map((t, i) => <Tab key={i} label={t.label} icon={t.icon} iconPosition="start" />)}
          </Tabs>
        }
      />

      <Box sx={{ maxWidth: 1000, mx: 'auto', mt: 4, px: 3 }}>
        {activeTabLabel === 'Overview' && (
          <Stack spacing={3}>
            <Alert severity="info" sx={{ borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>All mapped cases are completed. Valid rate card applied. Ensure GST/Tax details before approving.</Alert>
            
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
              <SectionCard title="Invoice Summary" sx={{ flex: 1 }}>
                <Stack spacing={4}>
                  <DetailItem icon={NumbersIcon} label="Invoice Number" value="LV-2024-001" />
                  <DetailItem icon={FactCheckIcon} label="Total Cases" value="45" />
                  <DetailItem icon={AttachMoneyIcon} label="Gross Amount" value="₹45,000" />
                  <DetailItem icon={AttachMoneyIcon} label="Net Payable" value="₹53,100" />
                  <DetailItem icon={CalendarTodayIcon} label="Invoice Month" value="March 2024" />
                  <DetailItem icon={CalendarTodayIcon} label="Submitted Date" value="2024-04-05" />
                  <DetailItem icon={CalendarTodayIcon} label="Due Date" value="2024-04-20" />
                </Stack>
              </SectionCard>
              
              <SectionCard title="Agency & Bank Details" sx={{ flex: 1 }}>
                <Stack spacing={4}>
                  <DetailItem icon={BusinessIcon} label="Agency Name" value="Legal Verify Pro" />
                  <DetailItem icon={AccountBalanceIcon} label="Bank" value="HDFC Bank" />
                  <DetailItem icon={CreditCardIcon} label="Product" value="Home Loan" />
                  <DetailItem icon={CategoryIcon} label="Verification Type" value="Legal Opinion" />
                </Stack>
              </SectionCard>
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
              <SectionCard title="Tax & Deductions" sx={{ flex: 1 }}>
                <Stack spacing={4}>
                  <DetailItem icon={ReceiptLongIcon} label="GST/Tax Applied" value="18% (₹8,100)" />
                  <DetailItem icon={FactCheckIcon} label="GST Number Valid" value="Yes" />
                  <DetailItem icon={AttachMoneyIcon} label="Deductions/Penalties" value="₹0" />
                </Stack>
              </SectionCard>
              
              <SectionCard title="Supporting Documents" sx={{ flex: 1 }}>
                <Stack spacing={4}>
                  <Button variant="outlined" size="large" startIcon={<DownloadIcon />} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', py: 2, justifyContent: 'flex-start' }} fullWidth>Download Invoice PDF</Button>
                  <Button variant="outlined" size="large" startIcon={<DownloadIcon />} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', py: 2, justifyContent: 'flex-start' }} fullWidth>Download Supporting Files</Button>
                </Stack>
              </SectionCard>
            </Stack>
          </Stack>
        )}

        {activeTabLabel === 'Cases & Breakup' && (
          <SectionCard title="Case-wise Payout Breakup">
            <Alert severity="success" sx={{ mb: 4, borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>All 45 cases matched with system completed cases. No duplicates found.</Alert>
            <Button variant="outlined" size="large" onClick={() => navigate('/super-admin/payout-management')} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', py: 2 }}>View Detailed Payout Mapping</Button>
          </SectionCard>
        )}

        {activeTabLabel === 'Timeline & Audit' && (
          <SectionCard title="Approval Timeline & Audit Trail">
            <Box sx={{ mb: 4 }}>
              <Typography sx={{ fontSize: 14, fontWeight: 700, fontFamily: '"Poppins",sans-serif', color: P, mb: 1 }}>Timeline</Typography>
              <Typography sx={{ fontSize: 13, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Draft {`->`} Submitted (05-Apr) {`->`} Pending Approval</Typography>
            </Box>
            <Typography sx={{ fontSize: 13, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>No audit logs generated yet for this status.</Typography>
          </SectionCard>
        )}
      </Box>

      {/* Approve Dialog */}
      <Dialog open={approveDialog} onClose={() => setApproveDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#059669', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Approve Invoice</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={2.5}>
            <TextField label="Approved Amount" size="small" defaultValue="₹53,100" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
            <TextField select label="Payment Priority" size="small" defaultValue="Normal" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['High', 'Normal', 'Low'].map(p => <MenuItem key={p} value={p} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{p}</MenuItem>)}
            </TextField>
            <TextField label="Expected Payment Date" type="date" size="small" defaultValue="2024-04-20" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 }, shrink: true }} />
            <TextField label="Approval Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setApproveDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setApproveDialog(false); setToast('Invoice Approved successfully'); }} variant="contained" sx={{ bgcolor: '#059669', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Confirm Approval</Button>
        </DialogActions>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={rejectDialog} onClose={() => setRejectDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#DC2626', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Reject Invoice</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={2.5}>
            <TextField select label="Reason for Rejection" size="small" defaultValue="" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Incorrect Amount', 'Invalid GST Details', 'Missing Documents', 'Other'].map(p => <MenuItem key={p} value={p} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{p}</MenuItem>)}
            </TextField>
            <TextField label="Required Correction" size="small" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
            <TextField label="Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setRejectDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setRejectDialog(false); setToast('Invoice Rejected'); }} variant="contained" sx={{ bgcolor: '#DC2626', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Confirm Rejection</Button>
        </DialogActions>
      </Dialog>

      {/* Hold Dialog */}
      <Dialog open={holdDialog} onClose={() => setHoldDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#D97706', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Put Invoice On Hold</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={2.5}>
            <TextField select label="Hold Reason" size="small" defaultValue="" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Pending Case Verification', 'Awaiting Tax Details', 'Rate Card Dispute', 'Other'].map(p => <MenuItem key={p} value={p} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{p}</MenuItem>)}
            </TextField>
            <TextField label="Review Date" type="date" size="small" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 }, shrink: true }} />
            <TextField label="Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setHoldDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setHoldDialog(false); setToast('Invoice Put On Hold'); }} variant="contained" sx={{ bgcolor: '#D97706', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Confirm Hold</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
