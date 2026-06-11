import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Typography,
  IconButton, Popover, FormControl, InputLabel, Select, MenuItem, Tooltip, Paper
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import GroupsIcon from '@mui/icons-material/Groups';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import SpeedIcon from '@mui/icons-material/Speed';
import RefreshIcon from '@mui/icons-material/Refresh';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis
} from 'recharts';
import { mockCases } from '../../../los/mockCases';
import { AnalyticsChartsSection } from '../Analytics/AnalyticsDashboard';

const onboardingData = [
  { status: 'Draft', individual: 18, nonIndividual: 8 },
  { status: 'QR Sent', individual: 42, nonIndividual: 14 },
  { status: 'KYC Pending', individual: 26, nonIndividual: 11 },
  { status: 'Review', individual: 16, nonIndividual: 7 },
  { status: 'Approved', individual: 74, nonIndividual: 22 },
  { status: 'Rejected', individual: 6, nonIndividual: 3 },
  { status: 'Active', individual: 138, nonIndividual: 41 }
];

const payoutData = [
  { name: 'Pending', value: 18.4, color: '#D97706' },
  { name: 'Approved', value: 24.7, color: '#2563EB' },
  { name: 'Paid', value: 82.2, color: '#059669' },
  { name: 'On Hold', value: 6.8, color: '#7C3AED' },
  { name: 'Disputed', value: 2.9, color: '#DC2626' }
];

const trendData = [
  { day: 'Mon', created: 42, completed: 31, breached: 4 },
  { day: 'Tue', created: 55, completed: 39, breached: 6 },
  { day: 'Wed', created: 48, completed: 44, breached: 3 },
  { day: 'Thu', created: 61, completed: 52, breached: 5 },
  { day: 'Fri', created: 58, completed: 49, breached: 7 },
  { day: 'Sat', created: 36, completed: 34, breached: 2 },
  { day: 'Sun', created: 29, completed: 27, breached: 1 }
];

function formatCurrencyLakh(value) {
  return `Rs ${value.toFixed(1)}L`;
}

export default function SuperAdminDashboard() {
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [dateRange, setDateRange] = useState('last30');
  const [bank, setBank] = useState('all');
  const [module, setModule] = useState('all');
  const [status, setStatus] = useState('all');

  const metrics = useMemo(() => {
    const completed = mockCases.filter((caseItem) => caseItem.status === 'Completed').length;
    const rejected = mockCases.filter((caseItem) => caseItem.status === 'Rejected').length;
    const open = mockCases.length - completed - rejected;
    const breached = mockCases.filter((caseItem) => new Date(caseItem.tatDueAt) < new Date() && caseItem.status !== 'Completed').length;

    const moduleCounts = mockCases.reduce((acc, caseItem) => {
      acc[caseItem.module] = (acc[caseItem.module] || 0) + 1;
      return acc;
    }, {});

    return {
      cases: {
        total: mockCases.length,
        open,
        completed,
        rejected,
        breached
      },
      moduleData: Object.entries(moduleCounts).map(([module, count]) => ({ module, count })),
      onboarding: {
        total: 426,
        pending: 137,
        approved: 96,
        qrSent: 56
      },
      payout: {
        pending: 18.4,
        approved: 24.7,
        paid: 82.2,
        hold: 6.8
      },
      stakeholders: {
        total: 1248,
        agents: 812,
        agencies: 63,
        managers: 214,
        bankUsers: 159
      }
    };
  }, []);

  const kpis = [
    {
      title: 'Total Onboardings',
      value: metrics.onboarding.total,
      helper: `${metrics.onboarding.pending} pending, ${metrics.onboarding.qrSent} QR sent`,
      icon: <AssignmentTurnedInIcon />,
      accent: '#2563EB',
      bg: '#DBEAFE'
    },
    {
      title: 'Total Cases',
      value: metrics.cases.total,
      helper: `${metrics.cases.open} open, ${metrics.cases.breached} TAT breached`,
      icon: <FactCheckIcon />,
      accent: '#059669',
      bg: '#D1FAE5'
    },
    {
      title: 'Total Payout',
      value: formatCurrencyLakh(metrics.payout.pending + metrics.payout.approved + metrics.payout.paid + metrics.payout.hold),
      helper: `${formatCurrencyLakh(metrics.payout.pending)} pending`,
      icon: <AccountBalanceWalletIcon />,
      accent: '#7C3AED',
      bg: '#EDE9FE'
    },
    {
      title: 'Active Stakeholders',
      value: metrics.stakeholders.total,
      helper: `${metrics.stakeholders.agents} agents, ${metrics.stakeholders.agencies} agencies`,
      icon: <GroupsIcon />,
      accent: '#D97706',
      bg: '#FEF3C7'
    }
  ];

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
      <SuperAdminPageHeader
        title="Super Admin Dashboard"
        subtitle="Platform-wide onboarding, cases, payout, and stakeholder health"
        icon={<SpeedIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Dashboard' }]}
        actions={
          <Stack direction="row" spacing={1}>
            <Tooltip title="Refresh">
              <IconButton sx={{ border: `1px solid #E2E8F0`, borderRadius: 2, color: '#0d4689' }}>
                <RefreshIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Export Report">
              <IconButton sx={{ border: `1px solid #E2E8F0`, borderRadius: 2, color: '#475569' }}>
                <FileDownloadIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Filters">
              <IconButton onClick={(e) => setFilterAnchor(e.currentTarget)} sx={{ border: `1px solid #E2E8F0`, borderRadius: 2, color: '#475569', bgcolor: filterAnchor ? '#f1f5f9' : 'transparent' }}>
                <FilterListIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        }
      />
      
      <Popover
        open={Boolean(filterAnchor)}
        anchorEl={filterAnchor}
        onClose={() => setFilterAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{ sx: { p: 2.5, mt: 1, borderRadius: 3, width: 280, border: `1px solid #E2E8F0`, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' } }}
      >
        <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Filters</Typography>
        <Stack spacing={2.5}>
          {[
            { label: 'Date Range', value: dateRange, setter: setDateRange, options: [{ v: 'today', l: 'Today' }, { v: 'last7', l: 'Last 7 Days' }, { v: 'last30', l: 'Last 30 Days' }, { v: 'month', l: 'This Month' }] },
            { label: 'Bank', value: bank, setter: setBank, options: [{ v: 'all', l: 'All Banks' }, { v: 'sbi', l: 'SBI' }, { v: 'hdfc', l: 'HDFC' }, { v: 'icici', l: 'ICICI' }] },
            { label: 'Module', value: module, setter: setModule, options: [{ v: 'all', l: 'All Modules' }, { v: 'fi', l: 'FI' }, { v: 'fcu', l: 'FCU' }, { v: 'pd', l: 'PD' }, { v: 'legal', l: 'Legal' }, { v: 'valuation', l: 'Valuation' }] },
            { label: 'Status', value: status, setter: setStatus, options: [{ v: 'all', l: 'All Status' }, { v: 'completed', l: 'Completed' }, { v: 'pending', l: 'Pending' }, { v: 'breached', l: 'SLA Breached' }] },
          ].map(f => (
            <FormControl key={f.label} size="small" fullWidth>
              <InputLabel sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>{f.label}</InputLabel>
              <Select value={f.value} onChange={e => f.setter(e.target.value)} label={f.label} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>
                {f.options.map(o => <MenuItem key={o.v} value={o.v} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>{o.l}</MenuItem>)}
              </Select>
            </FormControl>
          ))}
        </Stack>
      </Popover>

      
      <Container maxWidth="xl" sx={{ pt: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
          {kpis.map((kpi) => (
            <Paper key={kpi.title} elevation={0} sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', bgcolor: '#fff', transition: 'all 0.2s', '&:hover': { borderColor: kpi.accent, boxShadow: `0 8px 24px ${kpi.accent}15`, transform: 'translateY(-2px)' } }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                <Box>
                  <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 0.5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{kpi.title}</Typography>
                  <Typography sx={{ fontSize: '1.8rem', fontWeight: 900, color: '#1e293b', fontFamily: '"Poppins",sans-serif', lineHeight: 1.1 }}>{kpi.value}</Typography>
                </Box>
                <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: kpi.bg, color: kpi.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {kpi.icon}
                </Box>
              </Stack>
              <Box sx={{ mt: 'auto' }}>
                <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 2, pt: 2, borderTop: '1px solid #f1f5f9' }}>{kpi.helper}</Typography>
              </Box>
            </Paper>
          ))}
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3, mb: 3 }}>
          <Card elevation={0} sx={{ borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={900} sx={{ mb: 2 }}>Onboarding Status</Typography>
              <Box sx={{ height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={onboardingData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="status" tick={{ fontSize: 11 }} />
                    <YAxis />
                    <RTooltip />
                    <Legend />
                    <Bar dataKey="individual" name="Individual" stackId="a" fill="#2563EB" radius={[0, 0, 4, 4]} />
                    <Bar dataKey="nonIndividual" name="Non-Individual" stackId="a" fill="#7C3AED" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card elevation={0} sx={{ borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={900} sx={{ mb: 2 }}>Cases Trend</Typography>
              <Box sx={{ height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <RTooltip />
                    <Legend />
                    <Area type="monotone" dataKey="created" name="Created" stroke="#2563EB" fill="#DBEAFE" />
                    <Area type="monotone" dataKey="completed" name="Completed" stroke="#059669" fill="#D1FAE5" />
                    <Area type="monotone" dataKey="breached" name="TAT Breached" stroke="#DC2626" fill="#FEE2E2" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card elevation={0} sx={{ borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={900} sx={{ mb: 2 }}>Payout Status</Typography>
              <Box sx={{ height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={payoutData} dataKey="value" nameKey="name" outerRadius={105} label={({ name, value }) => `${name}: ${value}L`}>
                      {payoutData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                    </Pie>
                    <RTooltip formatter={(value) => formatCurrencyLakh(value)} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card elevation={0} sx={{ borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={900} sx={{ mb: 2 }}>Module-Wise Cases</Typography>
              <Box sx={{ height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics.moduleData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="module" />
                    <YAxis />
                    <RTooltip />
                    <Bar dataKey="count" name="Cases" fill="#0D4689" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Merged Analytics Charts */}
        <AnalyticsChartsSection />
      </Container>
    </Box>
  );
}

