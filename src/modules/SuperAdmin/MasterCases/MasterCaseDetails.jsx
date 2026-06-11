import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Stack, Chip, Paper, Button, Tabs, Tab, Alert, IconButton, Divider, Tooltip } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import BusinessIcon from '@mui/icons-material/Business';
import PersonIcon from '@mui/icons-material/Person';
import TopicIcon from '@mui/icons-material/Topic';
import HistoryIcon from '@mui/icons-material/History';
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import ChatIcon from '@mui/icons-material/Chat';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import FactCheckIcon from '@mui/icons-material/FactCheck';

import DetailSection from '../components/DetailSection';
import { InfoRow, KVCell } from '../components/InfoRow';
import StatusChip from '../components/StatusChip';
import { MOCK_MASTER_CASES } from './MasterAllCasesPage';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

const CASE_TABS = [
  { label: 'Overview', icon: <AssignmentIcon sx={{ fontSize: 15 }} /> },
  { label: 'Borrower Details', icon: <PersonIcon sx={{ fontSize: 15 }} /> },
  { label: 'Bank Details', icon: <AccountBalanceIcon sx={{ fontSize: 15 }} /> },
  { label: 'Agency Details', icon: <BusinessIcon sx={{ fontSize: 15 }} /> },
  { label: 'Agent Details', icon: <PersonIcon sx={{ fontSize: 15 }} /> },
  { label: 'Verification Report', icon: <FactCheckIcon sx={{ fontSize: 15 }} /> },
  { label: 'Documents', icon: <TopicIcon sx={{ fontSize: 15 }} /> },
  { label: 'Queries', icon: <ChatIcon sx={{ fontSize: 15 }} /> },
  { label: 'Timeline', icon: <HistoryIcon sx={{ fontSize: 15 }} /> },
  { label: 'Payout', icon: <AccountBalanceWalletIcon sx={{ fontSize: 15 }} /> },
  { label: 'Invoice', icon: <ReceiptLongIcon sx={{ fontSize: 15 }} /> },
  { label: 'Audit Trail', icon: <NoteAltIcon sx={{ fontSize: 15 }} /> },
];

export default function MasterCaseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);

  const cData = MOCK_MASTER_CASES.find(c => c.id === id);

  if (!cData) return (
    <Box sx={{ p: 4, textAlign: 'center', bgcolor: BG, minHeight: '100vh' }}>
      <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 18, fontWeight: 700 }}>Record not found</Typography>
      <Button sx={{ mt: 2 }} onClick={() => navigate('/super-admin/master-cases')}>Back to Master Cases</Button>
    </Box>
  );

  const activeTabLabel = CASE_TABS[tab]?.label;

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8, fontFamily: '"Poppins",sans-serif' }}>
      {/* Sticky Header */}
      <Paper elevation={0} sx={{ bgcolor: '#fff', borderBottom: `1px solid ${BORDER}`, position: 'sticky', top: 0, zIndex: 100 }}>
        <Box sx={{ px: 4, py: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <IconButton size="small" onClick={() => navigate('/super-admin/master-cases')} sx={{ border: `1px solid ${BORDER}`, borderRadius: '8px' }}>
                <ArrowBackIcon fontSize="small" />
              </IconButton>
              <Box>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Typography sx={{ fontWeight: 900, fontSize: '1.15rem', color: P, fontFamily: '"Poppins",sans-serif' }}>{cData.id}</Typography>
                  <StatusChip status={cData.status} meta={{ bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' }} />
                  <Chip label={cData.module} size="small" sx={{ bgcolor: '#f1f5f9', color: '#475569', fontSize: '0.65rem', fontWeight: 700, height: 20, borderRadius: 1 }} />
                </Stack>
                <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{cData.borrower} · {cData.bank} · Priority: {cData.priority}</Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1}>
              <Tooltip title="Bulk Export">
                <IconButton size="small" sx={{ border: '1px solid #6366f1', borderRadius: '8px', color: '#6366f1' }}>
                  <FileDownloadIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Button size="small" variant="contained" sx={{ bgcolor: P, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', boxShadow: 'none', fontSize: 12 }}>Mark Priority</Button>
            </Stack>
          </Stack>
        </Box>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto"
          sx={{ px: 4, '& .MuiTab-root': { textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, fontSize: 12, minHeight: 44, mx: 0.5 }, '& .Mui-selected': { color: P }, '& .MuiTabs-indicator': { bgcolor: P, height: 3 } }}>
          {CASE_TABS.map((t, i) => <Tab key={i} label={t.label} icon={t.icon} iconPosition="start" />)}
        </Tabs>
      </Paper>

      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 4, mt: 4 }}>
        
        {activeTabLabel === 'Overview' && (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <DetailSection title="Case Information">
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 2 }}>
                <KVCell label="Case ID" value={cData.id} accent={P} />
                <KVCell label="Module" value={cData.module} />
                <KVCell label="Created Date" value={cData.createdDate} />
                <KVCell label="Completed Date" value={cData.completedDate || '—'} />
              </Box>
              <InfoRow label="Status" value={cData.status} bold />
              <InfoRow label="QC Status" value={cData.qcStatus} />
              <InfoRow label="TAT Status" value={cData.tatStatus} />
            </DetailSection>

            <DetailSection title="Financial & Tracking">
              <InfoRow label="Loan Type" value={cData.loanType} />
              <InfoRow label="Loan Amount" value={`₹${cData.amount.toLocaleString('en-IN')}`} accent={P} bold />
              <InfoRow label="Payout Status" value={cData.payoutStatus} />
              <InfoRow label="Invoice Status" value={cData.invoiceStatus} />
            </DetailSection>
          </Box>
        )}

        {activeTabLabel === 'Borrower Details' && (
          <DetailSection title="Borrower Profile">
            <InfoRow label="Borrower Name" value={cData.borrower} bold />
            <InfoRow label="Contact" value="+91 9876543210" />
            <InfoRow label="Address" value="123 Main Street" />
            <InfoRow label="City" value={cData.city} />
            <InfoRow label="State" value={cData.state} />
          </DetailSection>
        )}

        {activeTabLabel === 'Bank Details' && (
          <DetailSection title="Bank Mapping">
            <InfoRow label="Bank Name" value={cData.bank} bold />
            <InfoRow label="Branch" value={cData.branch} />
            <InfoRow label="Credit Manager" value="Bank Official Name" />
          </DetailSection>
        )}

        {activeTabLabel === 'Agency Details' && (
          <DetailSection title="Agency Profile">
            <InfoRow label="Agency Name" value={cData.agency} bold accent={P} />
            <InfoRow label="Agency Manager" value={cData.manager} />
            <InfoRow label="Contact Info" value="agency@example.com" />
          </DetailSection>
        )}

        {activeTabLabel === 'Agent Details' && (
          <DetailSection title="Assigned Agent">
            <InfoRow label="Agent Name" value={cData.agent} bold />
            <InfoRow label="Contact" value="+91 8888888888" />
            <InfoRow label="Allocation Date" value={cData.createdDate} />
          </DetailSection>
        )}

        {activeTabLabel === 'Verification Report' && (
          <DetailSection title="Verification Summary">
            <Alert severity="info" sx={{ mb: 2, borderRadius: '8px' }}>Final verification report generated by the agent.</Alert>
            <Button variant="outlined" startIcon={<FactCheckIcon />} sx={{ textTransform: 'none' }}>View Full Report</Button>
          </DetailSection>
        )}

        {activeTabLabel === 'Documents' && (
          <DetailSection title="Case Documents">
            <Typography variant="body2" color="textSecondary">All uploaded proofs, pictures, and KYC documents.</Typography>
          </DetailSection>
        )}

        {activeTabLabel === 'Queries' && (
          <DetailSection title={`Queries (${cData.queries})`}>
            {cData.queries > 0 ? (
              <Typography variant="body2" color="textSecondary">Active queries need resolution.</Typography>
            ) : (
              <Alert severity="success" sx={{ borderRadius: '8px' }}>No active queries for this case.</Alert>
            )}
          </DetailSection>
        )}

        {activeTabLabel === 'Timeline' && (
          <DetailSection title="Case Timeline">
            <Typography variant="body2" color="textSecondary">Step-by-step history of case progression.</Typography>
          </DetailSection>
        )}

        {activeTabLabel === 'Payout' && (
          <DetailSection title="Payout Eligibility">
            <InfoRow label="Payout Status" value={cData.payoutStatus} bold accent={P} />
            <Button variant="contained" sx={{ mt: 2, bgcolor: P, textTransform: 'none', boxShadow: 'none' }}>Process Payout</Button>
          </DetailSection>
        )}

        {activeTabLabel === 'Invoice' && (
          <DetailSection title="Invoice Generation">
            <InfoRow label="Invoice Status" value={cData.invoiceStatus} />
            <Button variant="contained" sx={{ mt: 2, bgcolor: '#059669', textTransform: 'none', boxShadow: 'none' }}>Generate Invoice</Button>
          </DetailSection>
        )}

        {activeTabLabel === 'Audit Trail' && (
          <DetailSection title="System Audit Logs">
            <Typography variant="body2" color="textSecondary">Comprehensive log of all edits and state changes.</Typography>
          </DetailSection>
        )}

      </Box>
    </Box>
  );
}
