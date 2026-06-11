import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Box, Typography, Chip, Paper, Stack, IconButton, Button,
    Tabs, Tab, Tooltip, Divider, Alert, Dialog, DialogTitle, DialogContent, DialogActions, Snackbar, TextField
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LinkIcon from '@mui/icons-material/Link';
import HistoryIcon from '@mui/icons-material/History';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import BusinessIcon from '@mui/icons-material/Business';
import CodeIcon from '@mui/icons-material/Code';
import DescriptionIcon from '@mui/icons-material/Description';
import PaymentsIcon from '@mui/icons-material/Payments';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CategoryIcon from '@mui/icons-material/Category';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import SpeedIcon from '@mui/icons-material/Speed';
import PersonIcon from '@mui/icons-material/Person';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import FlagIcon from '@mui/icons-material/Flag';
import MapsHomeWorkIcon from '@mui/icons-material/MapsHomeWork';

import { commissionList, COMM_STATUS_META } from '../../Bank/mockData/commission';
import { applicationsList, fmt } from '../../Bank/mockData/applications';
import { invoicingList } from '../../Bank/mockData/invoicing';
import { getModuleFromRole } from '../../../los/agencyUtils';
import { getUser } from '../../../los/rbac';
import { ViewDetailsHeader, SectionCard, DetailItem, TrailStep } from '../../../Layouts/dashboard/ViewDetailsLayout';

// ── Color tokens ──────────────────────────────────────────────────────────────
const P = '#0d4689';
const SUCCESS = '#059669';
const WARNING = '#f59e0b';
const ERROR = '#ef4444';
const MUTED = '#64748b';
const BORDER = '#e2e8f0';
const BG = '#f8fafc';
const DARK = '#1e293b';

const TABS = [
    { label: 'Payout Details', icon: <ReceiptLongIcon sx={{ fontSize: 16 }} /> },
    { label: 'Linked Application', icon: <LinkIcon sx={{ fontSize: 16 }} /> },
    { label: 'Clawback Info', icon: <AccountBalanceWalletIcon sx={{ fontSize: 16 }} /> },
    { label: 'Approval Trail', icon: <HistoryIcon sx={{ fontSize: 16 }} /> },
];

export default function CommissionViewDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const user = getUser();
    const managerModule = getModuleFromRole(user?.roleKey);
    const basePath = `/${managerModule.toLowerCase()}/manager/payout`;

    const [tab, setTab] = useState(0);
    const [dialog, setDialog] = useState(null);
    const [toast, setToast] = useState('');
    const [reason, setReason] = useState('');

    const comm = commissionList.find(c => c.id === id);
    if (!comm) return (
        <Box sx={{ p: 4, textAlign: 'center', bgcolor: BG, minHeight: '100vh' }}>
            <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 18, fontWeight: 700, color: DARK }}>Commission record not found</Typography>
            <Button sx={{ mt: 2 }} onClick={() => navigate(basePath)}>Back to Payout</Button>
        </Box>
    );

    const sm = COMM_STATUS_META[comm.status] || { bg: '#f1f5f9', color: MUTED, border: BORDER };
    const linkedApp = applicationsList.find(a => a.id === comm.appId);
    const linkedInvoice = invoicingList.find(i => i.linkedCommission === comm.commissionAmt && i.partner === comm.partner);
    const gstAmt = Math.round(comm.payableAmt * 0.18);
    const totalWithGst = comm.payableAmt + gstAmt;

    return (
        <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8, fontFamily: '"Poppins", sans-serif' }}>

            {/* ── Sticky Header ── */}
            <ViewDetailsHeader
                title={comm.id}
                breadcrumbs={`Agency / Commission / View`}
                statusLabel={comm.status}
                statusColor={sm}
                onClose={() => navigate(basePath)}
                extraChips={[
                    { label: `${comm.partner} · ${comm.product} · ${comm.appId}` }
                ]}
                extraActions={
                    <Stack direction="row" spacing={1.5}>
                        {comm.status === 'Calculated' && (
                            <>
                                <Button size="small" variant="contained" startIcon={<CheckCircleIcon />}
                                    onClick={() => setDialog('approve')}
                                    sx={{ textTransform: 'none', fontFamily: '"Poppins", sans-serif', fontWeight: 700, borderRadius: '8px', bgcolor: SUCCESS, boxShadow: 'none', fontSize: 12, '&:hover': { bgcolor: '#047857' } }}>
                                    Approve
                                </Button>
                                <Button size="small" variant="outlined" startIcon={<PauseCircleIcon />}
                                    onClick={() => { setReason(''); setDialog('hold'); }}
                                    sx={{ textTransform: 'none', fontFamily: '"Poppins", sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#fcd34d', color: '#d97706', fontSize: 12 }}>
                                    Hold
                                </Button>
                            </>
                        )}
                        <Tooltip title="Download MIS">
                            <IconButton size="small" onClick={() => setDialog('export')} sx={{ border: `1px solid ${BORDER}`, borderRadius: '8px', color: '#6366f1' }}>
                                <FileDownloadIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Email MIS">
                            <IconButton size="small" onClick={() => setDialog('email')} sx={{ border: `1px solid ${BORDER}`, borderRadius: '8px', color: '#64748b' }}>
                                <EmailIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Stack>
                }
                tabs={
                    <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto"
                        sx={{ px: 4, '& .MuiTab-root': { textTransform: 'none', fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: 13, minWidth: 120, minHeight: 44 }, '& .Mui-selected': { color: P }, '& .MuiTabs-indicator': { bgcolor: P, height: 3 } }}>
                        {TABS.map((t, i) => <Tab key={i} label={t.label} icon={t.icon} iconPosition="start" />)}
                    </Tabs>
                }
            />

            {/* ── KPI Summary Strip ── */}
            <Box sx={{ bgcolor: '#fff', borderBottom: `1px solid ${BORDER}`, px: 4, py: 2 }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', maxWidth: '1200px', mx: 'auto' }}>
                    {[
                        { label: 'Disbursed Amount', value: fmt(comm.disbursedAmt), color: P },
                        { label: 'Commission Earned', value: fmt(comm.commissionAmt), color: SUCCESS },
                        { label: 'Clawback Adj.', value: comm.clawbackAdj > 0 ? fmt(comm.clawbackAdj) : '₹0', color: comm.clawbackAdj > 0 ? ERROR : '#94a3b8' },
                        { label: 'Net Payable', value: fmt(comm.payableAmt), color: '#6d28d9' },
                    ].map((k, i) => (
                        <Paper key={i} elevation={0} sx={{ p: '16px 14px', borderRadius: '12px', border: `1px solid ${k.color}18`, borderTop: `3px solid ${k.color}`, bgcolor: '#fff' }}>
                            <Typography sx={{ fontWeight: 900, fontSize: '1.2rem', color: k.color, lineHeight: 1, fontFamily: '"Poppins", sans-serif' }}>{k.value}</Typography>
                            <Typography sx={{ fontSize: '0.7rem', color: MUTED, mt: 0.3, fontFamily: '"Poppins", sans-serif' }}>{k.label}</Typography>
                        </Paper>
                    ))}
                </Box>
            </Box>

            {/* ── Content ── */}
            <Box sx={{ maxWidth: '1200px', mx: 'auto', px: 4, mt: 4 }}>

                {/* TAB 0: Payout Details */}
                {tab === 0 && (
                    <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
                        <SectionCard title="Commission Details" sx={{ flex: 1 }}>
                            <Stack spacing={4}>
                                <DetailItem icon={BadgeIcon} label="Commission ID" value={comm.id} />
                                <DetailItem icon={BusinessIcon} label="Partner" value={comm.partner} />
                                <DetailItem icon={CategoryIcon} label="Product" value={comm.product} />
                                <DetailItem icon={CodeIcon} label="Payout Rule" value={comm.payoutRule} />
                                <DetailItem icon={DescriptionIcon} label="Application ID" value={comm.appId} />
                                {linkedInvoice && <DetailItem icon={ReceiptLongIcon} label="Linked Invoice" value={linkedInvoice.id} />}
                            </Stack>
                        </SectionCard>

                        <SectionCard title="Amount Breakdown" sx={{ flex: 1 }}>
                            <Stack spacing={4}>
                                <DetailItem icon={PaymentsIcon} label="Disbursed Amount" value={fmt(comm.disbursedAmt)} />
                                <DetailItem icon={PaymentsIcon} label={`Commission @ ${comm.payoutRule}`} value={fmt(comm.commissionAmt)} />
                                <DetailItem icon={WarningAmberIcon} label="Clawback Adjustment" value={comm.clawbackAdj > 0 ? `-${fmt(comm.clawbackAdj)}` : '₹0'} />
                                <DetailItem icon={PaymentsIcon} label="Net Payable (Pre-GST)" value={fmt(comm.payableAmt)} />
                                <Divider sx={{ my: 1 }} />
                                <DetailItem icon={PaymentsIcon} label="GST (18% on payable)" value={fmt(gstAmt)} />
                                <DetailItem icon={PaymentsIcon} label="Total (incl. GST)" value={fmt(totalWithGst)} />
                            </Stack>
                            <Alert severity={comm.status === 'Paid' ? 'success' : 'info'} sx={{ mt: 3, borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>
                                {comm.status === 'Paid' ? '✅ Commission paid. Invoice generated and closed.' : '📊 Commission projection. Final on disbursal confirmation.'}
                            </Alert>
                        </SectionCard>
                    </Stack>
                )}

                {/* TAB 1: Linked Application */}
                {tab === 1 && (
                    linkedApp ? (
                        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
                            <SectionCard title="Customer & Application" sx={{ flex: 1 }}>
                                <Stack spacing={4}>
                                    <DetailItem icon={DescriptionIcon} label="App ID" value={linkedApp.id} />
                                    <DetailItem icon={PhoneIcon} label="Mobile" value={linkedApp.mobile} />
                                    <DetailItem icon={LocationCityIcon} label="City" value={linkedApp.city} />
                                    <DetailItem icon={SpeedIcon} label="CIBIL Score" value={linkedApp.cibil} />
                                    <DetailItem icon={PersonIcon} label="Customer" value={linkedApp.customer} />
                                    <DetailItem icon={CalendarTodayIcon} label="Submitted On" value={new Date(linkedApp.submittedOn).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })} />
                                    <DetailItem icon={FlagIcon} label="Stage" value={linkedApp.stage} />
                                </Stack>
                            </SectionCard>
                            <SectionCard title="Loan Details" sx={{ flex: 1 }}>
                                <Stack spacing={4}>
                                    <DetailItem icon={CategoryIcon} label="Loan Type" value={linkedApp.loanType} />
                                    <DetailItem icon={CategoryIcon} label="Product" value={linkedApp.product} />
                                    <DetailItem icon={PaymentsIcon} label="Requested Amount" value={fmt(linkedApp.amount)} />
                                    <DetailItem icon={BusinessIcon} label="Partner" value={linkedApp.partner} />
                                    <DetailItem icon={MapsHomeWorkIcon} label="Branch" value={linkedApp.branch} />
                                    <DetailItem icon={PersonIcon} label="Assigned RM" value={linkedApp.rm} />
                                </Stack>
                            </SectionCard>
                        </Stack>
                    ) : (
                        <SectionCard title="Linked Application">
                            <Alert severity="warning" sx={{ borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>Application {comm.appId} not found in current dataset.</Alert>
                        </SectionCard>
                    )
                )}

                {/* TAB 2: Clawback Info */}
                {tab === 2 && (
                    <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
                        <SectionCard title="Clawback Status" sx={{ flex: 1 }}>
                            {comm.clawbackAdj > 0 ? (
                                <>
                                    <Alert severity="error" sx={{ mb: 2.5, borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>
                                        ⚠ Clawback of {fmt(comm.clawbackAdj)} has been applied to this commission record.
                                    </Alert>
                                    <Stack spacing={4}>
                                        <DetailItem icon={WarningAmberIcon} label="Clawback Amount" value={fmt(comm.clawbackAdj)} />
                                        <DetailItem icon={DescriptionIcon} label="Reason" value="Loan closure within clawback window" />
                                        <DetailItem icon={CalendarTodayIcon} label="Effective Date" value="Within 6 months of disbursal" />
                                    </Stack>
                                </>
                            ) : (
                                <Alert severity="success" sx={{ borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>
                                    ✅ No clawback applied. This commission record is clean.
                                </Alert>
                            )}
                        </SectionCard>
                        <SectionCard title="Clawback Policy Reference" sx={{ flex: 1 }}>
                            <Stack spacing={4}>
                                <DetailItem icon={CalendarTodayIcon} label="Clawback Window" value="6 months from disbursement" />
                                <DetailItem icon={WarningAmberIcon} label="Full Clawback" value="Loans closed within 3 months" />
                                <DetailItem icon={WarningAmberIcon} label="Partial (50%)" value="Loans closed between 3–6 months" />
                                <DetailItem icon={CodeIcon} label="Recovery Mode" value="Deducted from next payout cycle" />
                            </Stack>
                            <Alert severity="info" sx={{ mt: 3, borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins", sans-serif' }}>
                                Policy: KreditOne Partner Agreement — Commission Policy v2.1
                            </Alert>
                        </SectionCard>
                    </Stack>
                )}

                {/* TAB 3: Approval Trail */}
                {tab === 3 && (
                    <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
                        <SectionCard title="Approval Trail" sx={{ flex: 1 }}>
                            <Box sx={{ pt: 1, maxWidth: 560 }}>
                                <TrailStep label="Commission Calculated" by="System (Auto)" on="On Disbursal" note={`${comm.payoutRule} applied on ${fmt(comm.disbursedAmt)}`} done />
                                <TrailStep label="Finance Review" by={comm.status !== 'Calculated' ? 'Ravi Verma — Finance Manager' : undefined} on={comm.status !== 'Calculated' ? 'Apr 02, 2026' : undefined} note={comm.status === 'On Hold' ? 'Placed on hold pending clawback verification' : undefined} done={comm.status !== 'Calculated'} />
                                <TrailStep label="Commission Approved" by={['Approved', 'Paid'].includes(comm.status) ? 'Anita Desai — Bank Head' : undefined} on={['Approved', 'Paid'].includes(comm.status) ? 'Apr 05, 2026' : undefined} done={['Approved', 'Paid'].includes(comm.status)} />
                                <TrailStep label="Payment Processed" by={comm.status === 'Paid' ? 'Accounts — Auto NEFT' : undefined} on={comm.status === 'Paid' ? 'Apr 10, 2026' : undefined} note={comm.status === 'Paid' ? 'NEFT to partner account on record' : undefined} done={comm.status === 'Paid'} last />
                            </Box>
                        </SectionCard>
                    </Stack>
                )}
            </Box>

            {/* Dialogs */}
            {dialog === 'approve' && (
                <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
                    <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#059669', fontFamily: '"Poppins", sans-serif' }}>Approve Commission</DialogTitle>
                    <DialogContent>
                        <Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>Approve commission payout of <b>{fmt(comm.payableAmt)}</b> for <b>{comm.partner}</b>. This will push it to the Invoicing flow.</Alert>
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                        <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                        <Button onClick={() => { setToast(`Commission ${comm.id} approved`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#059669', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Approve</Button>
                    </DialogActions>
                </Dialog>
            )}

            {dialog === 'hold' && (
                <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
                    <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#d97706', fontFamily: '"Poppins", sans-serif' }}>Put Commission on Hold</DialogTitle>
                    <DialogContent>
                        <Alert severity="warning" sx={{ borderRadius: '10px', fontSize: 13, mb: 2 }}>Hold commission payout for <b>{comm.partner}</b>. They will not be able to invoice this amount.</Alert>
                        <TextField fullWidth multiline rows={3} size="small" placeholder="Reason for hold..." value={reason} onChange={(e) => setReason(e.target.value)} sx={{ '& .MuiInputBase-input': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                        <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                        <Button disabled={!reason.trim()} onClick={() => { setToast(`Commission ${comm.id} put on hold`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#d97706', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Hold</Button>
                    </DialogActions>
                </Dialog>
            )}

            {dialog === 'export' && (
                <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
                    <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#6366f1', fontFamily: '"Poppins", sans-serif' }}>Export MIS</DialogTitle>
                    <DialogContent>
                        <Alert severity="info" sx={{ borderRadius: '10px', fontSize: 13 }}>
                            Generate and download the Commission MIS report for {comm.partner}.
                        </Alert>
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                        <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                        <Button onClick={() => { setToast(`MIS Export started`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#6366f1', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Download Report</Button>
                    </DialogActions>
                </Dialog>
            )}

            {dialog === 'email' && (
                <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
                    <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, fontFamily: '"Poppins", sans-serif' }}>Email MIS to Partner</DialogTitle>
                    <DialogContent>
                        <Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>
                            Send the Commission MIS report via email to the registered email of {comm.partner}.
                        </Alert>
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                        <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                        <Button onClick={() => { setToast(`MIS Email dispatched`); setDialog(null); }} variant="contained" sx={{ bgcolor: P, color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Send Email</Button>
                    </DialogActions>
                </Dialog>
            )}

            <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
                <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
            </Snackbar>
        </Box>
    );
}
