import { useMemo } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Card,
  CardContent,
  Stack,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
} from '@mui/material';
import {
  TrendingUp,
  Assessment,
  Speed,
  CheckCircle,
  Warning,
  Schedule,
  EmojiEvents,
  Timeline,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { mockCases } from '../../../los/mockCases';
import { getUser } from '../../../los/rbac';
import { getModuleFromRole, getModuleColors, getModuleDisplayName } from '../../../los/agencyUtils';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

export default function AgencyManagerAnalytics() {
  const user = getUser();
  
  // Dynamic module detection
  const managerModule = getModuleFromRole(user?.roleKey);
  const moduleColors = getModuleColors(managerModule);
  const moduleDisplayName = getModuleDisplayName(managerModule);

  // Filter cases based on manager's module
  const managedCases = useMemo(() => {
    return mockCases.filter((c) => c.module === managerModule);
  }, [managerModule]);

  // Analytics calculations
  const analytics = useMemo(() => {
    // Status distribution
    const statusCounts = managedCases.reduce((acc, c) => {
      acc[c.status] = (acc[c.status] || 0) + 1;
      return acc;
    }, {});

    const statusData = Object.entries(statusCounts).map(([status, count]) => ({
      name: status,
      value: count,
    }));

    // TAT Performance
    const now = new Date();
    const completedCases = managedCases.filter((c) => c.status === 'Completed');
    const onTime = completedCases.filter((c) => {
      const dueDate = new Date(c.tatDueAt);
      const completedDate = new Date(c.createdAt);
      completedDate.setDate(completedDate.getDate() + 3); // Assume 3 days to complete
      return completedDate <= dueDate;
    }).length;

    const late = completedCases.length - onTime;

    // Aging Analysis - Cases by age in days
    const agingBuckets = {
      '0-24h': 0,
      '24-48h': 0,
      '48-72h': 0,
      '72-96h': 0,
      '>96h': 0,
    };

    managedCases.forEach((c) => {
      if (c.status === 'Completed' || c.status === 'Rejected') return;
      const created = new Date(c.createdAt);
      const ageInHours = (now - created) / (1000 * 60 * 60);
      
      if (ageInHours <= 24) agingBuckets['0-24h']++;
      else if (ageInHours <= 48) agingBuckets['24-48h']++;
      else if (ageInHours <= 72) agingBuckets['48-72h']++;
      else if (ageInHours <= 96) agingBuckets['72-96h']++;
      else agingBuckets['>96h']++;
    });

    const agingData = Object.entries(agingBuckets).map(([age, count]) => ({
      age,
      count,
    }));

    // Agent productivity and leaderboard
    const agentStats = {};
    managedCases.forEach((c) => {
      if (c.assignedTo) {
        if (!agentStats[c.assignedTo]) {
          agentStats[c.assignedTo] = { total: 0, completed: 0, wip: 0 };
        }
        agentStats[c.assignedTo].total += 1;
        if (c.status === 'Completed') agentStats[c.assignedTo].completed += 1;
        if (c.status === 'WIP' || c.status === 'In-Progress') agentStats[c.assignedTo].wip += 1;
      }
    });

    const agentData = Object.entries(agentStats).map(([agent, stats]) => ({
      agent,
      total: stats.total,
      completed: stats.completed,
      pending: stats.total - stats.completed,
      completionRate: stats.total > 0 ? ((stats.completed / stats.total) * 100).toFixed(1) : 0,
    }));

    // Sort by completion rate for leaderboard
    const leaderboard = [...agentData].sort((a, b) => parseFloat(b.completionRate) - parseFloat(a.completionRate));

    // Monthly trend (mock data for demo)
    const monthlyTrend = [
      { month: 'Oct', cases: Math.floor(managedCases.length * 0.7), completed: Math.floor(completedCases.length * 0.6), tatCompliance: 82 },
      { month: 'Nov', cases: Math.floor(managedCases.length * 0.8), completed: Math.floor(completedCases.length * 0.75), tatCompliance: 85 },
      { month: 'Dec', cases: Math.floor(managedCases.length * 0.9), completed: Math.floor(completedCases.length * 0.85), tatCompliance: 88 },
      { month: 'Jan', cases: managedCases.length, completed: completedCases.length, tatCompliance: completedCases.length > 0 ? Math.floor((onTime / completedCases.length) * 100) : 0 },
    ];

    // Priority distribution
    const priorityData = {
      High: managedCases.filter((c) => c.priority === 'High' || c.priority === 'Escalated').length,
      Normal: managedCases.filter((c) => c.priority === 'Normal').length,
      Low: managedCases.filter((c) => c.priority === 'Low').length,
    };

    const priorityChartData = Object.entries(priorityData).map(([priority, count]) => ({
      name: priority,
      value: count,
    }));

    return {
      statusData,
      tatOnTime: onTime,
      tatLate: late,
      agentData,
      leaderboard,
      monthlyTrend,
      agingData,
      priorityChartData,
    };
  }, [managedCases]);

  const COLORS = [moduleColors.primary, '#059669', '#D97706', '#7C3AED', '#DC2626', '#64748b'];
  const PRIORITY_COLORS = {
    High: '#DC2626',
    Normal: '#059669',
    Low: '#64748b',
  };

  const kpiCards = [
    {
      title: 'Total Cases',
      value: managedCases.length,
      icon: <Assessment sx={{ fontSize: 40 }} />,
      color: moduleColors.light,
      borderColor: moduleColors.primary,
    },
    {
      title: 'Completion Rate',
      value: `${managedCases.length > 0 ? ((managedCases.filter((c) => c.status === 'Completed').length / managedCases.length) * 100).toFixed(1) : 0}%`,
      icon: <CheckCircle sx={{ fontSize: 40 }} />,
      color: '#D1FAE5',
      borderColor: '#059669',
    },
    {
      title: 'TAT On-Time',
      value: `${analytics.tatOnTime}/${analytics.tatOnTime + analytics.tatLate}`,
      icon: <Schedule sx={{ fontSize: 40 }} />,
      color: '#EDE9FE',
      borderColor: '#7C3AED',
    },
    {
      title: 'TAT Violations',
      value: analytics.tatLate,
      icon: <Warning sx={{ fontSize: 40 }} />,
      color: '#FEE2E2',
      borderColor: '#DC2626',
    },
  ];

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
          title={`${moduleDisplayName} Performance Analytics`}
          subtitle="Track team performance, TAT compliance, and operational efficiency"
          icon={<Assessment />}
          breadcrumbs={[
            { label: 'Agency Manager' },
            { label: 'Analytics' }
          ]}
        />
      <Container maxWidth="xl" sx={{ py: 4 }}>

        {/* CSS GRID: KPI Cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: 3,
            mb: 5,
          }}
        >
          {kpiCards.map((card, idx) => (
            <Card
              key={idx}
              sx={{
                borderRadius: '20px',
                bgcolor: card.color,
                border: `2px solid ${card.borderColor}`,
                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                transition: '0.3s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ mb: 2, color: card.borderColor }}>{card.icon}</Box>
                <Typography variant="h3" fontWeight={900} sx={{ color: '#1e293b', mb: 1 }}>
                  {card.value}
                </Typography>
                <Typography variant="caption" fontWeight={800} sx={{ color: '#64748b', textTransform: 'uppercase' }}>
                  {card.title}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* CSS GRID: Charts Section */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              lg: 'repeat(2, 1fr)',
            },
            gap: 4,
            mb: 4,
          }}
        >
          {/* Aging Analysis */}
          <Paper sx={{ p: 4, borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Case Aging Analysis
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Pending cases by age
                </Typography>
              </Box>
              <Timeline sx={{ color: moduleColors.primary }} />
            </Stack>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.agingData}>
                <CartesianGrid strokeDasharray="3 3" horizontal vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="age" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="count" fill={moduleColors.primary} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>

          {/* Priority Distribution */}
          <Paper sx={{ p: 4, borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Priority Distribution
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Cases by priority level
                </Typography>
              </Box>
            </Stack>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.priorityChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analytics.priorityChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[entry.name] || '#64748b'} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>

          {/* Agent Productivity */}
          <Paper sx={{ p: 4, borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Agent Productivity
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Completed vs pending cases
                </Typography>
              </Box>
              <Speed sx={{ color: moduleColors.primary }} />
            </Stack>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.agentData.slice(0, 5)}>
                <CartesianGrid strokeDasharray="3 3" horizontal vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="agent" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip />
                <Legend verticalAlign="top" height={36} />
                <Bar dataKey="completed" fill="#059669" name="Completed" radius={[8, 8, 0, 0]} />
                <Bar dataKey="pending" fill="#D97706" name="Pending" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>

          {/* Agent Leaderboard */}
          <Paper sx={{ p: 4, borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Agent Leaderboard
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Top performers by completion rate
                </Typography>
              </Box>
              <EmojiEvents sx={{ color: '#D97706' }} />
            </Stack>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b', borderBottom: '2px solid #F1F5F9' }}>Rank</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b', borderBottom: '2px solid #F1F5F9' }}>Agent</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#64748b', borderBottom: '2px solid #F1F5F9' }}>Total</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#64748b', borderBottom: '2px solid #F1F5F9' }}>Done</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#64748b', borderBottom: '2px solid #F1F5F9' }}>Rate</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {analytics.leaderboard.slice(0, 5).map((agent, idx) => (
                    <TableRow key={idx} sx={{ '&:hover': { bgcolor: '#F8FAFC' } }}>
                      <TableCell>
                        <Chip
                          label={idx + 1}
                          size="small"
                          sx={{
                            bgcolor: idx === 0 ? '#D97706' : idx === 1 ? '#64748b' : idx === 2 ? '#D97706' : '#F1F5F9',
                            color: idx < 3 ? 'white' : '#64748b',
                            fontWeight: 900,
                            width: 32,
                            height: 24,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Avatar
                            sx={{
                              width: 28,
                              height: 28,
                              bgcolor: moduleColors.light,
                              color: moduleColors.primary,
                              fontSize: '0.75rem',
                              fontWeight: 900,
                            }}
                          >
                            {agent.agent.charAt(agent.agent.length - 1)}
                          </Avatar>
                          <Typography variant="caption" fontWeight={700}>
                            {agent.agent}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="caption" fontWeight={700}>
                          {agent.total}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={agent.completed}
                          size="small"
                          sx={{ bgcolor: '#D1FAE5', color: '#059669', fontWeight: 700, fontSize: '0.65rem' }}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" fontWeight={900} sx={{ color: moduleColors.primary }}>
                          {agent.completionRate}%
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            {analytics.leaderboard.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="body2" color="text.secondary">
                  No agent data available
                </Typography>
              </Box>
            )}
          </Paper>
        </Box>

        {/* CSS GRID: Full Width Chart */}
        <Box sx={{ mb: 4 }}>
          <Paper sx={{ p: 4, borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Monthly Performance Trend
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Case volume, completion rate, and TAT compliance over time
                </Typography>
              </Box>
              <TrendingUp sx={{ color: moduleColors.primary }} />
            </Stack>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" horizontal vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip />
                <Legend verticalAlign="top" height={36} />
                <Line type="monotone" dataKey="cases" stroke={moduleColors.primary} strokeWidth={3} dot={{ r: 6, fill: moduleColors.primary }} name="Total Cases" />
                <Line type="monotone" dataKey="completed" stroke="#059669" strokeWidth={3} dot={{ r: 6, fill: '#059669' }} name="Completed" />
                <Line type="monotone" dataKey="tatCompliance" stroke="#7C3AED" strokeWidth={3} dot={{ r: 6, fill: '#7C3AED' }} name="TAT Compliance %" />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
