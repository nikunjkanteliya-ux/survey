import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Card,
  Stack,
  Chip,
  Button,
  LinearProgress,
  Divider,
  IconButton,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar
} from '@mui/material';
import {
  Assignment,
  CheckCircle,
  Schedule,
  Warning,
  PersonAdd,
  PendingActions,
  RateReview,
  Groups,
  Refresh,
  AccountBalanceWallet,
  ReportProblem,
  FilterList
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { mockCases } from '../../../los/mockCases';
import { getUser } from '../../../los/rbac';
import { getModuleFromRole, getModuleDisplayName, getModuleColors } from '../../../los/agencyUtils';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import KpiCard from '../../../Layouts/dashboard/KpiCard';

const CHART_HEIGHT = 320;
const PIE_COLORS = ['#3B82F6', '#F59E0B', '#10B981', '#EF4444', '#8B5CF6', '#64748B'];

function SectionContainer({ title, children }) {
  return (
    <Paper sx={{ p: 3, borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', height: '100%', display: 'flex', flexDirection: 'column', border: '1px solid #e2e8f0' }}>
      <Typography variant="h6" fontWeight={800} sx={{ color: '#1e293b', mb: 3, fontFamily: '"Poppins", sans-serif' }}>
        {title}
      </Typography>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {children}
      </Box>
    </Paper>
  );
}

export default function AgencyManagerDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  
  const managerModule = getModuleFromRole(user?.roleKey);
  const moduleColors = getModuleColors(managerModule);
  const moduleDisplayName = getModuleDisplayName(managerModule);

  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: 'this_month',
    module: managerModule,
    branch: 'all',
    agent: 'all',
    status: 'all'
  });

  const managedCases = useMemo(() => {
    return mockCases.filter((c) => c.module === managerModule);
  }, [managerModule]);

  const metrics = useMemo(() => {
    const total = managedCases.length;
    const pending = managedCases.filter((c) => c.status === 'Pending' || c.status === 'Unclaimed').length;
    const allocated = managedCases.filter((c) => c.status === 'Agent Allocated').length;
    const wip = managedCases.filter((c) => c.status === 'WIP' || c.status === 'In-Progress' || c.status === 'Sampled').length;
    const submitted = managedCases.filter((c) => c.status === 'Submitted').length;
    const completed = managedCases.filter((c) => c.status === 'Completed').length;
    const rejected = managedCases.filter((c) => c.status === 'Rejected').length;

    const now = new Date();
    const tatBreached = managedCases.filter((c) => {
      if (c.status === 'Completed' || c.status === 'Rejected') return false;
      const dueDate = new Date(c.tatDueAt);
      return dueDate < now;
    }).length;

    const statusDistribution = [
      { name: 'Pending', value: pending },
      { name: 'Allocated', value: allocated },
      { name: 'WIP', value: wip },
      { name: 'Submitted', value: submitted },
      { name: 'Completed', value: completed },
      { name: 'Rejected', value: rejected }
    ].filter(s => s.value > 0);

    const agentStats = [];
    managedCases.forEach((c) => {
      if (c.assignedTo) {
        let ast = agentStats.find(a => a.name === c.assignedTo);
        if (!ast) {
          ast = { name: c.assignedTo, Total: 0, Completed: 0, Active: 0 };
          agentStats.push(ast);
        }
        ast.Total += 1;
        if (c.status === 'Completed') ast.Completed += 1;
        if (c.status === 'WIP' || c.status === 'In-Progress' || c.status === 'Pending') ast.Active += 1;
      }
    });

    const tatTrend = [
      { month: 'Jan', Compliance: 92, Breach: 8 },
      { month: 'Feb', Compliance: 94, Breach: 6 },
      { month: 'Mar', Compliance: 89, Breach: 11 },
      { month: 'Apr', Compliance: 96, Breach: 4 },
      { month: 'May', Compliance: 95, Breach: 5 },
    ];

    const qcTrend = [
      { month: 'Jan', Reworks: 15, Failures: 3 },
      { month: 'Feb', Reworks: 12, Failures: 2 },
      { month: 'Mar', Reworks: 18, Failures: 5 },
      { month: 'Apr', Reworks: 9, Failures: 1 },
      { month: 'May', Reworks: 10, Failures: 2 },
    ];

    const payoutSummary = [
      { partner: 'KreditOne', amount: '₹1,24,000', status: 'Paid', date: '01 Jun 2026' },
      { partner: 'FinServe', amount: '₹85,500', status: 'Pending', date: '05 Jun 2026' },
      { partner: 'LendCorp', amount: '₹2,10,000', status: 'Hold', date: '10 Jun 2026' }
    ];

    const escalations = [
      { id: 'FI-8821', issue: 'Customer unavailable multiple times', priority: 'High', date: '2 hrs ago' },
      { id: 'FCU-9102', issue: 'Document clarity rejected by Bank QC', priority: 'High', date: '5 hrs ago' },
      { id: 'PD-4411', issue: 'Address tracing failed', priority: 'Medium', date: '1 day ago' },
    ];

    // Added from Analytics
    const agingBuckets = { '0-24h': 0, '24-48h': 0, '48-72h': 0, '72-96h': 0, '>96h': 0 };
    managedCases.forEach((c) => {
      if (c.status === 'Completed' || c.status === 'Rejected') return;
      const created = new Date(c.createdAt || Date.now());
      const ageInHours = (now - created) / (1000 * 60 * 60);
      if (ageInHours <= 24) agingBuckets['0-24h']++;
      else if (ageInHours <= 48) agingBuckets['24-48h']++;
      else if (ageInHours <= 72) agingBuckets['48-72h']++;
      else if (ageInHours <= 96) agingBuckets['72-96h']++;
      else agingBuckets['>96h']++;
    });
    const agingData = Object.entries(agingBuckets).map(([age, count]) => ({ age, count }));

    const priorityData = {
      High: managedCases.filter((c) => c.priority === 'High' || c.priority === 'Escalated').length,
      Normal: managedCases.filter((c) => c.priority === 'Normal').length,
      Low: managedCases.filter((c) => c.priority === 'Low').length,
    };
    const priorityChartData = Object.entries(priorityData).map(([name, value]) => ({ name, value }));

    const agentData = agentStats.map(ast => ({
      agent: ast.name,
      total: ast.Total,
      completed: ast.Completed,
      pending: ast.Total - ast.Completed,
      completionRate: ast.Total > 0 ? ((ast.Completed / ast.Total) * 100).toFixed(1) : 0
    }));
    const leaderboard = [...agentData].sort((a, b) => parseFloat(b.completionRate) - parseFloat(a.completionRate));

    const completedCases = managedCases.filter((c) => c.status === 'Completed');
    const onTime = completedCases.filter((c) => {
      const dueDate = new Date(c.tatDueAt || Date.now());
      const completedDate = new Date(c.createdAt || Date.now());
      completedDate.setDate(completedDate.getDate() + 3);
      return completedDate <= dueDate;
    }).length;

    const monthlyPerformanceTrend = [
      { month: 'Oct', cases: Math.floor(total * 0.7), completed: Math.floor(completedCases.length * 0.6), tatCompliance: 82 },
      { month: 'Nov', cases: Math.floor(total * 0.8), completed: Math.floor(completedCases.length * 0.75), tatCompliance: 85 },
      { month: 'Dec', cases: Math.floor(total * 0.9), completed: Math.floor(completedCases.length * 0.85), tatCompliance: 88 },
      { month: 'Jan', cases: total, completed: completedCases.length, tatCompliance: completedCases.length > 0 ? Math.floor((onTime / completedCases.length) * 100) : 0 },
    ];

    return {
      total, pending, allocated, wip, submitted, completed, rejected, tatBreached,
      statusDistribution, agentStats, tatTrend, qcTrend, payoutSummary, escalations,
      agingData, priorityChartData, agentData, leaderboard, monthlyPerformanceTrend
    };
  }, [managedCases]);

  const kpiCards = [
    {
      title: 'Total Cases',
      value: metrics.total,
      icon: <Assignment sx={{ fontSize: 24 }} />,
      colorPrimary: moduleColors.primary,
      helperText: 'Overall volume in queue',
    },
    {
      title: 'Active Workload (WIP)',
      value: metrics.wip + metrics.allocated,
      icon: <Schedule sx={{ fontSize: 24 }} />,
      colorPrimary: '#7C3AED',
      helperText: 'Currently being processed',
    },
    {
      title: 'Pending QC / Review',
      value: metrics.submitted,
      icon: <RateReview sx={{ fontSize: 24 }} />,
      colorPrimary: '#D97706',
      helperText: 'Submitted by agents',
    },
    {
      title: 'TAT Breached',
      value: metrics.tatBreached,
      icon: <Warning sx={{ fontSize: 24 }} />,
      colorPrimary: '#EF4444',
      helperText: 'SLA exceeded, act immediately',
      trend: '+2',
      trendLabel: 'since yesterday',
    },
  ];

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 8 }}>
      <SuperAdminPageHeader
          title={`${moduleDisplayName} Manager Dashboard`}
          subtitle="Real-time analytics and operational control center"
          icon={<Assignment />}
          breadcrumbs={[{ label: 'Agency Manager' }, { label: 'Dashboard' }]}
          actions={
            <Tooltip title="Filter Dashboard">
              <IconButton onClick={() => setFilterOpen(true)} sx={{ border: `1px solid ${moduleColors.primary}40`, borderRadius: '8px', color: moduleColors.primary, bgcolor: '#fff' }}>
                <FilterList />
              </IconButton>
            </Tooltip>
          }
      />

      {/* ── FILTER DIALOG ── */}
      <Dialog open={filterOpen} onClose={() => setFilterOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins", sans-serif' }}>Dashboard Filters</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ pt: 1 }}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ fontSize: 13 }}>Date Range</InputLabel>
              <Select value={filters.dateRange} label="Date Range" onChange={(e) => setFilters({...filters, dateRange: e.target.value})} sx={{ fontSize: 13, fontWeight: 600 }}>
                <MenuItem value="today">Today</MenuItem>
                <MenuItem value="this_week">This Week</MenuItem>
                <MenuItem value="this_month">This Month</MenuItem>
                <MenuItem value="ytd">Year to Date</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ fontSize: 13 }}>Branch</InputLabel>
              <Select value={filters.branch} label="Branch" onChange={(e) => setFilters({...filters, branch: e.target.value})} sx={{ fontSize: 13, fontWeight: 600 }}>
                <MenuItem value="all">All Branches</MenuItem>
                <MenuItem value="mumbai">Mumbai</MenuItem>
                <MenuItem value="delhi">Delhi NCR</MenuItem>
                <MenuItem value="bangalore">Bangalore</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ fontSize: 13 }}>Agent</InputLabel>
              <Select value={filters.agent} label="Agent" onChange={(e) => setFilters({...filters, agent: e.target.value})} sx={{ fontSize: 13, fontWeight: 600 }}>
                <MenuItem value="all">All Agents</MenuItem>
                <MenuItem value="a1">Ravi Kumar</MenuItem>
                <MenuItem value="a2">Priya Singh</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ fontSize: 13 }}>Status</InputLabel>
              <Select value={filters.status} label="Status" onChange={(e) => setFilters({...filters, status: e.target.value})} sx={{ fontSize: 13, fontWeight: 600 }}>
                <MenuItem value="all">All Statuses</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="wip">WIP</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, px: 3 }}>
          <Button onClick={() => setFilters({ dateRange: 'this_month', module: managerModule, branch: 'all', agent: 'all', status: 'all' })} sx={{ mr: 'auto', textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Reset</Button>
          <Button onClick={() => setFilterOpen(false)} variant="contained" sx={{ bgcolor: moduleColors.primary, borderRadius: '8px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Apply Filters</Button>
        </DialogActions>
      </Dialog>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
          {kpiCards.map((card, idx) => (
            <KpiCard key={idx} {...card} />
          ))}
        </Box>

        {/* ── ROW 2: Case Status Distribution & Agent Workload ── */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' }, gap: 3, mb: 4 }}>
          <Box>
            <SectionContainer title="Case Status Distribution">
              <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
                <PieChart>
                  <Pie data={metrics.statusDistribution} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={2} dataKey="value">
                    {metrics.statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </SectionContainer>
          </Box>
          <Box>
            <SectionContainer title="Agent Workload (Active vs Completed)">
              <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
                <BarChart data={metrics.agentStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <RechartsTooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                  <Legend verticalAlign="top" align="right" iconType="circle" />
                  <Bar dataKey="Active" stackId="a" fill={moduleColors.primary} radius={[0, 0, 4, 4]} barSize={32} />
                  <Bar dataKey="Completed" stackId="a" fill="#10B981" radius={[4, 4, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </SectionContainer>
          </Box>
        </Box>

        {/* ── ROW 3: TAT / SLA Trend & Rework & QC Failure ── */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3, mb: 4 }}>
          <Box>
            <SectionContainer title="TAT / SLA Trend (Monthly)">
              <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
                <LineChart data={metrics.tatTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                  <Legend verticalAlign="top" align="right" iconType="circle" />
                  <Line type="monotone" dataKey="Compliance" stroke="#10B981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="Breach" stroke="#EF4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </SectionContainer>
          </Box>
          <Box>
            <SectionContainer title="Rework & QC Failures">
              <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
                <BarChart data={metrics.qcTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <RechartsTooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                  <Legend verticalAlign="top" align="right" iconType="circle" />
                  <Bar dataKey="Reworks" fill="#F59E0B" radius={[4, 4, 0, 0]} barSize={24} />
                  <Bar dataKey="Failures" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </SectionContainer>
          </Box>
        </Box>

        {/* ── ROW 4: Payout Summary & Recent Queries / Escalations ── */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3 }}>
          <Box>
            <SectionContainer title="Recent Queries & Escalations">
              <Box sx={{ flex: 1, overflowY: 'auto', pr: 1 }}>
                {metrics.escalations.map((esc, idx) => (
                  <Box key={idx} sx={{ p: 2, mb: 2, borderRadius: '12px', border: '1px solid #FEE2E2', bgcolor: '#FEF2F2', '&:last-child': { mb: 0 } }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                      <Typography sx={{ fontWeight: 800, color: '#991B1B', fontSize: 13 }}>{esc.id}</Typography>
                      <Chip label={esc.priority} size="small" sx={{ bgcolor: '#DC2626', color: '#fff', fontSize: '0.65rem', fontWeight: 800, height: 20 }} />
                    </Stack>
                    <Typography sx={{ fontSize: 13, color: '#7F1D1D', mb: 1.5, fontWeight: 600 }}>{esc.issue}</Typography>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: '#B91C1C' }}>
                        <ReportProblem sx={{ fontSize: 14 }} />
                        <Typography sx={{ fontSize: 11, fontWeight: 600 }}>Action Required</Typography>
                      </Stack>
                      <Typography sx={{ fontSize: 11, color: '#B91C1C', fontWeight: 600 }}>{esc.date}</Typography>
                    </Stack>
                  </Box>
                ))}
                <Button fullWidth variant="outlined" sx={{ mt: 2, borderRadius: '8px', fontWeight: 700, color: '#64748b', borderColor: '#e2e8f0', '&:hover': { bgcolor: '#f1f5f9' } }}>View All Escalations</Button>
              </Box>
            </SectionContainer>
          </Box>
          <Box>
            <SectionContainer title="Payout Summary">
              <Box sx={{ flex: 1 }}>
                <Box sx={{ p: 3, borderRadius: '16px', bgcolor: `${moduleColors.primary}10`, border: `1px solid ${moduleColors.primary}20`, mb: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', mb: 0.5 }}>Estimated Monthly Payout</Typography>
                      <Typography sx={{ fontSize: '1.8rem', fontWeight: 900, color: moduleColors.primary, lineHeight: 1 }}>₹4,19,500</Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: moduleColors.primary, width: 48, height: 48 }}>
                      <AccountBalanceWallet />
                    </Avatar>
                  </Stack>
                </Box>
                
                <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', mb: 2, px: 1 }}>Recent Payout Cycles</Typography>
                <Stack spacing={1}>
                  {metrics.payoutSummary.map((p, idx) => (
                    <Box key={idx} sx={{ p: 1.5, borderRadius: '8px', '&:hover': { bgcolor: '#f8fafc' }, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: idx < metrics.payoutSummary.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                      <Box>
                        <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#1e293b' }}>{p.partner}</Typography>
                        <Typography sx={{ fontSize: 11, color: '#64748b', mt: 0.25 }}>{p.date}</Typography>
                      </Box>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ fontSize: 14, fontWeight: 800, color: '#1e293b' }}>{p.amount}</Typography>
                        <Chip label={p.status} size="small" sx={{ width: 60, height: 22, fontSize: '0.65rem', fontWeight: 700, bgcolor: p.status === 'Paid' ? '#d1fae5' : p.status === 'Hold' ? '#fee2e2' : '#fef3c7', color: p.status === 'Paid' ? '#059669' : p.status === 'Hold' ? '#dc2626' : '#d97706' }} />
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </SectionContainer>
          </Box>
        </Box>

      </Container>
    </Box>
  );
}

