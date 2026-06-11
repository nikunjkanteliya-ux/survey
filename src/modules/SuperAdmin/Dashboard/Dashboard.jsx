import { Box, Grid, Button } from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import AssessmentIcon from '@mui/icons-material/Assessment';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import RefreshIcon from '@mui/icons-material/Refresh';
import KpiCard from '../../../Layouts/dashboard/KpiCard';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';

export default function Dashboard() {
  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="Super Admin Dashboard"
        subtitle="Platform-wide onboarding, payout, and compliance metrics at a glance"
        icon={<SpeedIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Dashboard' }]}
        actions={
          <Button
            variant="outlined"
            size="small"
            startIcon={<RefreshIcon />}
            sx={{
              borderColor: '#0d4689',
              color: '#0d4689',
              textTransform: 'none',
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 700,
              borderRadius: 2,
              fontSize: 13,
            }}
          >
            Refresh
          </Button>
        }
      />

      <Box sx={{ px: 4, pt: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Total Users"
              value="1,245"
              icon={<PeopleAltIcon sx={{ fontSize: 28 }} />}
              trend="+12%"
              trendLabel="vs last month"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Active Partners"
              value="84"
              icon={<VerifiedUserIcon sx={{ fontSize: 28 }} />}
              trend="+3"
              trendLabel="new this week"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Total Payouts"
              value="₹45.2M"
              icon={<AccountBalanceWalletIcon sx={{ fontSize: 28 }} />}
              trend="+8.4%"
              trendLabel="vs last month"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Applications"
              value="8,902"
              icon={<AssessmentIcon sx={{ fontSize: 28 }} />}
              trend="+15%"
              trendLabel="processing rate"
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
