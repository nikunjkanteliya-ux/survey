import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Stack, Button, IconButton, Divider, Tabs, Tab, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Alert, Snackbar, MenuItem } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import SecurityIcon from '@mui/icons-material/Security';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import HistoryIcon from '@mui/icons-material/History';
import BusinessIcon from '@mui/icons-material/Business';
import BadgeIcon from '@mui/icons-material/Badge';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import DateRangeIcon from '@mui/icons-material/DateRange';
import ShieldIcon from '@mui/icons-material/Shield';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import PersonIcon from '@mui/icons-material/Person';

import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../Layouts/dashboard/ViewDetailsLayout';

const P = '#0d4689';

const TABS = [
  { label: 'Overview', icon: <AssignmentIndIcon sx={{ fontSize: 15 }} /> },
  { label: 'Access & Role', icon: <SecurityIcon sx={{ fontSize: 15 }} /> },
  { label: 'Activity Logs', icon: <HistoryIcon sx={{ fontSize: 15 }} /> },
];

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);

  const activeTabLabel = TABS[tab]?.label;

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 8 }}>
      {/* ViewDetails Header */}
      <ViewDetailsHeader
        title="Amit Legal"
        breadcrumbs={`Super Admin / Employee / View`}
        statusLabel="Active"
        statusColor={{ bg: '#D1FAE5', color: '#059669' }}
        onClose={() => navigate('/super-admin/employee')}
        extraChips={[{ label: `${id}` }, { label: 'Legal Agent' }]}
        extraActions={null}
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
            <SectionCard title="Profile Information" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={BadgeIcon} label="Employee ID" value={id} />
                <DetailItem icon={ShieldIcon} label="Status" value="Active" />
                <DetailItem icon={DateRangeIcon} label="Joining Date" value="2024-01-15" />
                <DetailItem icon={PersonIcon} label="Full Name" value="Amit Legal" />
                <DetailItem icon={EmailIcon} label="Email Address" value="amit.legal@verifypro.com" />
                <DetailItem icon={PhoneIcon} label="Phone Number" value="+91 9876543210" />
              </Stack>
            </SectionCard>
            
            <SectionCard title="Current Assignment" sx={{ flex: 1 }}>
              <Stack spacing={4}>
                <DetailItem icon={WorkIcon} label="Department" value="Legal" />
                <DetailItem icon={BusinessIcon} label="Assigned Agency" value="Legal Verify Pro" />
                <DetailItem icon={PeopleIcon} label="Reporting Manager" value="Neha Gupta" />
              </Stack>
            </SectionCard>
          </Stack>
        )}

        {activeTabLabel === 'Access & Role' && (
          <SectionCard title="Access Configurations">
            <Alert severity="info" sx={{ mb: 4, borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>This employee has limited access to legal cases.</Alert>
            <Stack spacing={4}>
              <DetailItem icon={SecurityIcon} label="Cases Visibility" value="Legal cases only" />
              <DetailItem icon={WorkIcon} label="Allowed Work" value="Legal Opinion, Title Verification" />
              <DetailItem icon={BadgeIcon} label="System Role" value="Legal Agent" />
            </Stack>
          </SectionCard>
        )}

        {activeTabLabel === 'Activity Logs' && (
          <SectionCard title="Recent Activity">
            <Typography sx={{ fontSize: 14, color: '#64748b', fontFamily: '"Poppins",sans-serif', py: 4, textAlign: 'center' }}>No recent activity to display.</Typography>
          </SectionCard>
        )}
      </Box>
    </Box>
  );
}
