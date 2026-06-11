import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Stack, Chip, Paper, Button, Tabs, Tab, Alert, IconButton, Divider } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import VerifiedIcon from '@mui/icons-material/Verified';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import HistoryIcon from '@mui/icons-material/History';
import BusinessIcon from '@mui/icons-material/Business';
import PersonIcon from '@mui/icons-material/Person';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import TopicIcon from '@mui/icons-material/Topic';
import BadgeIcon from '@mui/icons-material/Badge';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import CategoryIcon from '@mui/icons-material/Category';
import GroupIcon from '@mui/icons-material/Group';
import SecurityIcon from '@mui/icons-material/Security';
import DomainIcon from '@mui/icons-material/Domain';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import FactCheckIcon from '@mui/icons-material/FactCheck';

import StatusChip from '../components/StatusChip';
import { onboardingList, ONBOARDING_STATUS_META } from '../data/onboardingMockData';
import { SUPER_ADMIN_ROUTES } from '../utils/superAdminRoutes';
import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../Layouts/dashboard/ViewDetailsLayout';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

const AGENCY_TABS = [
  { label: 'Overview', icon: <BusinessIcon sx={{ fontSize: 15 }} /> },
  { label: 'Business Details', icon: <AssignmentIcon sx={{ fontSize: 15 }} /> },
  { label: 'Bank Mapping', icon: <AccountBalanceIcon sx={{ fontSize: 15 }} /> },
  { label: 'Service Modules', icon: <TopicIcon sx={{ fontSize: 15 }} /> },
  { label: 'KPROS / KYC', icon: <VerifiedIcon sx={{ fontSize: 15 }} /> },
  { label: 'Agreement', icon: <ReceiptLongIcon sx={{ fontSize: 15 }} /> },
  { label: 'Rate Card', icon: <CheckCircleIcon sx={{ fontSize: 15 }} /> },
  { label: 'Hierarchy', icon: <AccountTreeIcon sx={{ fontSize: 15 }} /> },
  { label: 'QR Code', icon: <QrCode2Icon sx={{ fontSize: 15 }} /> },
  { label: 'Approval History', icon: <HistoryIcon sx={{ fontSize: 15 }} /> },
  { label: 'Audit Trail', icon: <NoteAltIcon sx={{ fontSize: 15 }} /> },
];

const INDIVIDUAL_TABS = [
  { label: 'Overview', icon: <PersonIcon sx={{ fontSize: 15 }} /> },
  { label: 'Personal Details', icon: <AssignmentIcon sx={{ fontSize: 15 }} /> },
  { label: 'Role & Mapping', icon: <AccountTreeIcon sx={{ fontSize: 15 }} /> },
  { label: 'KPROS / KYC', icon: <VerifiedIcon sx={{ fontSize: 15 }} /> },
  { label: 'Documents', icon: <TopicIcon sx={{ fontSize: 15 }} /> },
  { label: 'Verification', icon: <CheckCircleIcon sx={{ fontSize: 15 }} /> },
  { label: 'Approval History', icon: <HistoryIcon sx={{ fontSize: 15 }} /> },
  { label: 'Audit Trail', icon: <NoteAltIcon sx={{ fontSize: 15 }} /> },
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

export default function OnboardingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const rec = onboardingList.find(r => r.id === id);

  if (!rec) return (
    <Box sx={{ p: 4, textAlign: 'center', bgcolor: BG, minHeight: '100vh' }}>
      <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 18, fontWeight: 700 }}>Record not found</Typography>
      <Button sx={{ mt: 2 }} onClick={() => navigate(SUPER_ADMIN_ROUTES.onboarding)}>Back to Onboarding</Button>
    </Box>
  );

  const sm = ONBOARDING_STATUS_META[rec.status] || {};
  const isAgency = rec.applicantType === 'Agency';
  const activeTabs = isAgency ? AGENCY_TABS : INDIVIDUAL_TABS;
  const activeTabLabel = activeTabs[tab]?.label;

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8, fontFamily: '"Poppins",sans-serif' }}>
      <ViewDetailsHeader
        title={rec.id}
        breadcrumbs={`Super Admin / Onboarding / ${rec.applicantType} / View`}
        statusLabel={rec.status}
        statusColor={{ bg: sm.bg, color: sm.color }}
        onClose={() => navigate(SUPER_ADMIN_ROUTES.onboarding)}
        extraChips={[{ label: rec.applicantType }]}
        extraActions={
          <Stack direction="row" spacing={1}>
            <Button size="small" variant="contained" startIcon={<CheckCircleIcon />} sx={{ bgcolor: '#059669', textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', boxShadow: 'none', fontSize: 12 }}>Approve</Button>
            <Button size="small" variant="outlined" startIcon={<CancelIcon />} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#ef4444', color: '#ef4444', fontSize: 12 }}>Reject</Button>
          </Stack>
        }
        tabs={
          <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto"
            sx={{ px: 4, mt: 1, '& .MuiTab-root': { textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, fontSize: 12, minHeight: 44, mx: 0.5 }, '& .Mui-selected': { color: P }, '& .MuiTabs-indicator': { bgcolor: P, height: 3 } }}>
            {activeTabs.map((t, i) => <Tab key={i} label={t.label} icon={t.icon} iconPosition="start" />)}
          </Tabs>
        }
      />

      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 4, mt: 4 }}>
        {/* COMMON TAB: Overview */}
        {activeTabLabel === 'Overview' && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
            <SectionCard title="Basic Information" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={BadgeIcon} label="Onboarding ID" value={rec.id} />
                <DetailItem icon={CategoryIcon} label="Applicant Type" value={rec.applicantType} />
                <DetailItem icon={AccountBalanceIcon} label="Bank Mapping" value={rec.bankMapping} />
                <DetailItem icon={AdminPanelSettingsIcon} label="Stakeholder Type" value={rec.stakeholderType} />
                <DetailItem icon={PersonIcon} label="Name" value={rec.name} />
                <DetailItem icon={PhoneIcon} label="Mobile" value={rec.mobile} />
                <DetailItem icon={EmailIcon} label="Email" value={rec.email} />
              </Stack>
            </SectionCard>

            {isAgency ? (
              <SectionCard title="Agency Key Metrics" sx={{ flex: 1 }}>
                <Stack spacing={4}>
                  <DetailItem icon={QrCode2Icon} label="Agency Code" value={rec.agencyCode} />
                  <DetailItem icon={PersonIcon} label="Owner Name" value={rec.ownerName} />
                  <DetailItem icon={GroupIcon} label="Total Agents" value={rec.agents || 0} />
                  <DetailItem icon={BusinessIcon} label="Total Managers" value={rec.managers || 0} />
                  <DetailItem icon={TopicIcon} label="Service Modules" value={rec.serviceModules?.join(', ')} />
                </Stack>
              </SectionCard>
            ) : (
              <SectionCard title="Individual Mapping" sx={{ flex: 1 }}>
                <Stack spacing={4}>
                  <DetailItem icon={AdminPanelSettingsIcon} label="Role Requested" value={rec.roleRequested || 'FI Agent'} />
                  <DetailItem icon={DomainIcon} label="Agency Mapping" value={rec.agencyMapping || 'Not Mapped'} />
                  <DetailItem icon={PersonIcon} label="Reporting Manager" value="Not Assigned" />
                </Stack>
              </SectionCard>
            )}
          </Stack>
        )}

        {/* AGENCY SPECIFIC TABS */}
        {isAgency && activeTabLabel === 'Business Details' && (
          <SectionCard title="Business & Address Details">
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={6}>
              <Stack spacing={4} sx={{ flex: 1 }}>
                <DetailItem icon={LocationOnIcon} label="Registered Address" value={rec.address} />
                <DetailItem icon={LocationOnIcon} label="City" value={rec.city} />
                <DetailItem icon={LocationOnIcon} label="State" value={rec.state} />
                <DetailItem icon={QrCode2Icon} label="Pincode" value={rec.pincode} />
              </Stack>
              <Stack spacing={4} sx={{ flex: 1 }}>
                <DetailItem icon={CreditCardIcon} label="PAN" value={rec.pan} />
                <DetailItem icon={ReceiptLongIcon} label="GST" value={rec.gst || 'Not Provided'} />
                <DetailItem icon={BusinessIcon} label="Business Type" value="Private Limited" />
              </Stack>
            </Stack>
          </SectionCard>
        )}

        {isAgency && activeTabLabel === 'Bank Mapping' && (
          <SectionCard title="Bank Mapping Config">
            <Alert severity="info" sx={{ mb: 4, borderRadius: '8px', fontSize: 13, fontFamily: '"Poppins",sans-serif' }}>Agency can only receive cases from mapped banks.</Alert>
            <Stack spacing={4}>
              <DetailItem icon={AccountBalanceIcon} label="Mapped Banks" value={rec.bankMapping} />
              <DetailItem icon={PersonIcon} label="Bank Manager Mapping" value="Pending Assignment" />
            </Stack>
          </SectionCard>
        )}

        {isAgency && activeTabLabel === 'Service Modules' && (
          <SectionCard title="Service Module Allocation">
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {(rec.serviceModules || ['FI', 'FCU', 'PD']).map(mod => (
                <Chip key={mod} label={mod} sx={{ bgcolor: `${P}15`, color: P, fontWeight: 700, fontFamily: '"Poppins",sans-serif', px: 1, py: 2.5 }} />
              ))}
            </Box>
          </SectionCard>
        )}

        {isAgency && activeTabLabel === 'Hierarchy' && (
          <SectionCard title="Hierarchy Setup">
            <Alert severity="warning" sx={{ mb: 4, borderRadius: '8px', fontSize: 13, fontFamily: '"Poppins",sans-serif' }}>Hierarchy structure will activate upon final approval.</Alert>
            <Stack spacing={4}>
              <DetailItem icon={PersonIcon} label="Agency Owner" value={rec.ownerName || rec.name} />
              <DetailItem icon={AccountTreeIcon} label="Agency Manager" value="Pending onboard" />
              <DetailItem icon={GroupIcon} label="FI Agents" value={rec.agents || 0} />
            </Stack>
          </SectionCard>
        )}

        {/* INDIVIDUAL SPECIFIC TABS */}
        {!isAgency && activeTabLabel === 'Personal Details' && (
          <SectionCard title="Personal Information">
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={6}>
              <Stack spacing={4} sx={{ flex: 1 }}>
                <DetailItem icon={PersonIcon} label="Full Name" value={rec.name} />
                <DetailItem icon={PhoneIcon} label="Mobile" value={rec.mobile} />
                <DetailItem icon={EmailIcon} label="Email" value={rec.email} />
              </Stack>
              <Stack spacing={4} sx={{ flex: 1 }}>
                <DetailItem icon={CreditCardIcon} label="PAN" value={rec.pan} />
                <DetailItem icon={BadgeIcon} label="Aadhaar / KYC Ref" value={rec.kycReference || 'XXXX-XXXX-XXXX'} />
                <DetailItem icon={LocationOnIcon} label="Address" value={rec.address} />
              </Stack>
            </Stack>
          </SectionCard>
        )}

        {!isAgency && activeTabLabel === 'Role & Mapping' && (
          <SectionCard title="Role Configuration">
            <Stack spacing={4}>
              <DetailItem icon={AdminPanelSettingsIcon} label="Requested Role" value={rec.roleRequested || 'Agent'} />
              <DetailItem icon={DomainIcon} label="Agency Mapping" value={rec.agencyMapping || 'Agency X'} />
              <DetailItem icon={AccountBalanceIcon} label="Bank Mapping" value={rec.bankMapping} />
            </Stack>
          </SectionCard>
        )}

        {!isAgency && activeTabLabel === 'Documents' && (
          <SectionCard title="Uploaded Documents">
            {['PAN Card', 'Aadhaar Card', 'Photo', 'Cancelled Cheque'].map((doc, i) => (
              <Stack key={i} direction="row" justifyContent="space-between" alignItems="center" sx={{ py: 1.5, borderBottom: '1px solid #f1f5f9' }}>
                <Typography sx={{ fontSize: 13, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{doc}</Typography>
                <Button size="small" variant="outlined" sx={{ textTransform: 'none', borderRadius: 2, fontSize: 11, borderColor: BORDER }}>View Document</Button>
              </Stack>
            ))}
          </SectionCard>
        )}

        {!isAgency && activeTabLabel === 'Verification' && (
          <SectionCard title="Verification Checks">
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
              <DetailItem icon={FactCheckIcon} label="Mobile OTP" value="Verified" />
              <DetailItem icon={FactCheckIcon} label="Email Link" value="Verified" />
              <DetailItem icon={FactCheckIcon} label="PAN Verification" value="Pending" />
              <DetailItem icon={FactCheckIcon} label="Aadhaar KYC" value="Verified" />
            </Box>
          </SectionCard>
        )}

        {/* SHARED TABS: KPROS / KYC, Agreement, Rate Card, QR Code, Approval History, Audit Trail */}
        {activeTabLabel === 'KPROS / KYC' && (
          <SectionCard title="KPROS / KYC Profile">
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
              <DetailItem icon={VerifiedIcon} label="KYC Status" value={<StatusChip status={rec.kycStatus || 'KYC Pending'} meta={ONBOARDING_STATUS_META[rec.kycStatus || 'KYC Pending']} />} />
              <DetailItem icon={FactCheckIcon} label="Identity Verification" value="Completed" />
              <DetailItem icon={FactCheckIcon} label="Document Verification" value="Completed" />
              <DetailItem icon={LocationOnIcon} label="Address Verification" value="Completed" />
              <DetailItem icon={AccountBalanceIcon} label="Bank Account Verification" value="Pending" />
              <DetailItem icon={SecurityIcon} label="Compliance Status" value="Clear" />
              <DetailItem icon={SecurityIcon} label="Risk Status" value="Low Risk" />
            </Box>
          </SectionCard>
        )}

        {activeTabLabel === 'Agreement' && (
          <SectionCard title="Agreement Details">
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
              <DetailItem icon={ReceiptLongIcon} label="Agreement Status" value={<StatusChip status={rec.agreementStatus || 'Agreement Pending'} meta={ONBOARDING_STATUS_META[rec.agreementStatus || 'Agreement Pending']} />} />
              <DetailItem icon={CalendarTodayIcon} label="Uploaded On" value={rec.agreementDetails?.uploadedOn || '—'} />
              <DetailItem icon={CalendarTodayIcon} label="Signed On" value={rec.agreementDetails?.signedOn || '—'} />
              <DetailItem icon={CalendarTodayIcon} label="Valid Till" value={rec.agreementDetails?.validTill || '—'} />
            </Box>
            {rec.agreementDetails && <Button size="small" variant="outlined" startIcon={<FileDownloadIcon />} sx={{ mt: 4, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, borderColor: P, color: P }}>Download Signed Copy</Button>}
          </SectionCard>
        )}

        {activeTabLabel === 'Rate Card' && (
          <SectionCard title="Rate Card Details">
            {rec.rateCard ? (
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(5, 1fr)' }, gap: 2 }}>
                {Object.entries(rec.rateCard).map(([key, val]) => (
                  <Paper elevation={0} key={key} sx={{ p: 2, borderRadius: '10px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <Typography sx={{ fontSize: '1.1rem', fontWeight: 900, color: P, fontFamily: '"Poppins",sans-serif' }}>₹{val}</Typography>
                    <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 0.5, textTransform: 'uppercase' }}>{key}</Typography>
                  </Paper>
                ))}
              </Box>
            ) : (
              <Alert severity="warning" sx={{ borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>Rate card not yet assigned.</Alert>
            )}
          </SectionCard>
        )}

        {activeTabLabel === 'QR Code' && (
          <SectionCard title="QR Code Generation">
            <Stack spacing={4}>
              <DetailItem icon={QrCode2Icon} label="QR Status" value={<StatusChip status={rec.qrCodeStatus || 'Pending'} meta={ONBOARDING_STATUS_META[rec.qrCodeStatus] || { bg: '#f1f5f9', color: '#94a3b8', border: '#e2e8f0' }} />} />
            </Stack>
            {rec.qrCodeStatus === 'QR Generated' ? (
              <Button size="small" variant="outlined" startIcon={<QrCode2Icon />} sx={{ mt: 4, textTransform: 'none', fontWeight: 700, borderRadius: 2, borderColor: P, color: P }}>Download QR Code</Button>
            ) : (
              <Alert severity="info" sx={{ mt: 4, borderRadius: '8px', fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>QR code will be generated after full approval.</Alert>
            )}
          </SectionCard>
        )}

        {activeTabLabel === 'Approval History' && (
          <SectionCard title="Approval History Trail">
            <Box sx={{ pt: 1, maxWidth: 560 }}>
              {(rec.approvalHistory || [{ action: 'Draft Created', by: 'System', done: true }]).map((step, i, arr) => (
                <TrailStep key={i} label={step.action} by={step.by} on={step.on} note={step.note} done={step.done} last={i === arr.length - 1} />
              ))}
            </Box>
          </SectionCard>
        )}

        {activeTabLabel === 'Audit Trail' && (
          <SectionCard title="System Audit Logs">
            <Typography sx={{ fontSize: 13, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Logs regarding data modifications will appear here.</Typography>
          </SectionCard>
        )}

      </Box>
    </Box>
  );
}
