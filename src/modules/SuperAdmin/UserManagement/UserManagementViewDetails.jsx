import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Stack, Button, IconButton, Divider, Tabs, Tab, Grid } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SecurityIcon from '@mui/icons-material/Security';
import HistoryIcon from '@mui/icons-material/History';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import EditIcon from '@mui/icons-material/Edit';
import BadgeIcon from '@mui/icons-material/Badge';
import ShieldIcon from '@mui/icons-material/Shield';
import DateRangeIcon from '@mui/icons-material/DateRange';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WorkIcon from '@mui/icons-material/Work';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CategoryIcon from '@mui/icons-material/Category';

import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../Layouts/dashboard/ViewDetailsLayout';

const P = '#0d4689';

const TABS = [
  { label: 'Overview', icon: <AssignmentIndIcon sx={{ fontSize: 15 }} /> },
  { label: 'Role & Access', icon: <SecurityIcon sx={{ fontSize: 15 }} /> },
  { label: 'Activity Logs', icon: <HistoryIcon sx={{ fontSize: 15 }} /> },
];

export default function UserManagementViewDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const activeTabLabel = TABS[tab]?.label;

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 8 }}>
      <ViewDetailsHeader
        title="Ramesh Joshi"
        breadcrumbs={`Super Admin / Users / View`}
        statusLabel="Active"
        statusColor={{ bg: '#ecfdf5', color: '#065f46' }}
        onClose={() => navigate('/super-admin/users')}
        extraChips={[{ label: `${id}` }, { label: 'Agency Manager' }]}
        extraActions={
          <Stack direction="row" spacing={1}>
            <Button size="small" variant="outlined" startIcon={<EditIcon />} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#e2e8f0', color: '#475569', fontSize: 12 }}>Edit Profile</Button>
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
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
            <SectionCard title="Basic Details" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={BadgeIcon} label="User ID" value={id} />
                <DetailItem icon={ShieldIcon} label="Status" value="Active" />
                <DetailItem icon={DateRangeIcon} label="Created Date" value="2026-01-15" />
                <DetailItem icon={PersonIcon} label="Full Name" value="Ramesh Joshi" />
                <DetailItem icon={EmailIcon} label="Email Address" value="ramesh@fastcheck.com" />
                <DetailItem icon={PhoneIcon} label="Mobile" value="+91 9876543210" />
              </Stack>
            </SectionCard>
            
            <SectionCard title="Mapping Information" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={BusinessIcon} label="Agency" value="FastCheck Pvt Ltd" />
                <DetailItem icon={AccountBalanceIcon} label="Bank" value="SBI" />
                <DetailItem icon={WorkIcon} label="Department" value="FI" />
                <DetailItem icon={LocationOnIcon} label="Location Coverage" value="Mumbai, India" />
              </Stack>
            </SectionCard>
          </Stack>
        )}

        {activeTabLabel === 'Role & Access' && (
          <SectionCard title="Role Information">
            <Stack spacing={4}>
              <DetailItem icon={CategoryIcon} label="Stakeholder Type" value="AGENCY_MANAGER" />
              <DetailItem icon={BadgeIcon} label="Role" value="Agency Manager" />
              <DetailItem icon={SecurityIcon} label="Permissions" value="Dashboard Access, Case View" />
            </Stack>
          </SectionCard>
        )}

        {activeTabLabel === 'Activity Logs' && (
          <SectionCard title="Recent Logins">
            <Typography sx={{ fontSize: 14, color: '#64748b', fontFamily: '"Poppins",sans-serif', py: 4, textAlign: 'center' }}>Last login: 2026-05-30</Typography>
          </SectionCard>
        )}
      </Box>
    </Box>
  );
}
