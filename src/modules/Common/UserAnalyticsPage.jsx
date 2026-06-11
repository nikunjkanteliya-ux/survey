import { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Chip,
  Stack,
  LinearProgress,
  Avatar,
  Divider,
} from '@mui/material';
import {
  TrendingUp,
  CheckCircle,
  AccessTime,
  Star,
  Assignment,
  Speed,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import SuperAdminPageHeader from '../SuperAdmin/components/SuperAdminPageHeader';

export default function UserAnalyticsPage() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Performance metrics
  const metrics = {
    totalCases: 145,
    completedCases: 132,
    pendingCases: 13,
    avgTAT: '2.3 days',
    accuracy: 94,
    avgRating: 4.7,
  };

  // Monthly performance data
  const monthlyData = [
    { month: 'Aug', completed: 18, pending: 3, accuracy: 92 },
    { month: 'Sep', completed: 22, pending: 2, accuracy: 93 },
    { month: 'Oct', completed: 20, pending: 4, accuracy: 91 },
    { month: 'Nov', completed: 25, pending: 3, accuracy: 94 },
    { month: 'Dec', completed: 23, pending: 2, accuracy: 95 },
    { month: 'Jan', completed: 24, pending: 1, accuracy: 94 },
  ];

  // Case status distribution
  const statusData = [
    { name: 'Completed', value: 132, color: '#059669' },
    { name: 'Pending', value: 10, color: '#D97706' },
    { name: 'In Progress', value: 3, color: '#0d4689' },
  ];

  // Recent performance
  const recentActivity = [
    { date: '28 Jan', cases: 5, tat: '2.1 days', accuracy: 96 },
    { date: '27 Jan', cases: 4, tat: '2.3 days', accuracy: 94 },
    { date: '26 Jan', cases: 6, tat: '2.0 days', accuracy: 95 },
    { date: '25 Jan', cases: 3, tat: '2.5 days', accuracy: 92 },
    { date: '24 Jan', cases: 5, tat: '2.2 days', accuracy: 94 },
  ];

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="User Performance Analytics"
        subtitle="Visual representation of your performance and task completion rates"
        icon={<TrendingUp />}
        breadcrumbs={[
          { label: user.stakeholder === 'BANK_ADMIN' || user.roleKey === 'COE' ? 'Bank Admin' : 'Super Admin', href: user.stakeholder === 'BANK_ADMIN' || user.roleKey === 'COE' ? '/bank-admin/dashboard' : '/super-admin/dashboard' },
          { label: 'Analytics' }
        ]}
      />
      <Container maxWidth="xl" sx={{ mt: 4 }}>
        {/* User Info */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
            <Avatar sx={{ width: 48, height: 48, bgcolor: '#0d4689', fontSize: 20, fontWeight: 900 }}>
              {user.name?.split(' ').map(n => n[0]).join('') || 'U'}
            </Avatar>
            <Stack direction="row" spacing={1.5}>
                <Chip label={user.roleKey || 'User'} size="small" sx={{ bgcolor: '#DBEAFE', color: '#0d4689', fontWeight: 700 }} />
                <Chip label={user.stakeholder || 'Stakeholder'} size="small" sx={{ bgcolor: '#EDE9FE', color: '#7C3AED', fontWeight: 700 }} />
            </Stack>
        </Stack>

        {/* Key Metrics - CSS Grid */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3, mb: 4 }}>
          {/* Total Cases */}
          <Paper sx={{ p: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Total Cases
                </Typography>
                <Typography variant="h3" fontWeight={900} sx={{ color: '#0d4689', mt: 1 }}>
                  {metrics.totalCases}
                </Typography>
                <Typography variant="caption" sx={{ color: '#059669', fontWeight: 700, mt: 1, display: 'block' }}>
                  ↑ 12% from last month
                </Typography>
              </Box>
              <Box sx={{ bgcolor: '#DBEAFE', borderRadius: 2, p: 1.5 }}>
                <Assignment sx={{ fontSize: 32, color: '#0d4689' }} />
              </Box>
            </Stack>
          </Paper>

          {/* Completed Cases */}
          <Paper sx={{ p: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Completed
                </Typography>
                <Typography variant="h3" fontWeight={900} sx={{ color: '#059669', mt: 1 }}>
                  {metrics.completedCases}
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, mt: 1, display: 'block' }}>
                  {Math.round((metrics.completedCases / metrics.totalCases) * 100)}% completion rate
                </Typography>
              </Box>
              <Box sx={{ bgcolor: '#D1FAE5', borderRadius: 2, p: 1.5 }}>
                <CheckCircle sx={{ fontSize: 32, color: '#059669' }} />
              </Box>
            </Stack>
          </Paper>

          {/* Accuracy */}
          <Paper sx={{ p: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Accuracy Rate
                </Typography>
                <Typography variant="h3" fontWeight={900} sx={{ color: '#7C3AED', mt: 1 }}>
                  {metrics.accuracy}%
                </Typography>
                <Box sx={{ mt: 2, width: '100%' }}>
                  <LinearProgress variant="determinate" value={metrics.accuracy} sx={{ height: 8, borderRadius: 2, bgcolor: '#F3F4F6', '& .MuiLinearProgress-bar': { bgcolor: '#7C3AED' } }} />
                </Box>
              </Box>
              <Box sx={{ bgcolor: '#EDE9FE', borderRadius: 2, p: 1.5 }}>
                <Star sx={{ fontSize: 32, color: '#7C3AED' }} />
              </Box>
            </Stack>
          </Paper>

          {/* Average TAT */}
          <Paper sx={{ p: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Average TAT
                </Typography>
                <Typography variant="h3" fontWeight={900} sx={{ color: '#D97706', mt: 1 }}>
                  {metrics.avgTAT}
                </Typography>
                <Typography variant="caption" sx={{ color: '#059669', fontWeight: 700, mt: 1, display: 'block' }}>
                  ↓ 0.4 days improved
                </Typography>
              </Box>
              <Box sx={{ bgcolor: '#FEF3C7', borderRadius: 2, p: 1.5 }}>
                <AccessTime sx={{ fontSize: 32, color: '#D97706' }} />
              </Box>
            </Stack>
          </Paper>

          {/* Pending Cases */}
          <Paper sx={{ p: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Pending Cases
                </Typography>
                <Typography variant="h3" fontWeight={900} sx={{ color: '#DC2626', mt: 1 }}>
                  {metrics.pendingCases}
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, mt: 1, display: 'block' }}>
                  Requires attention
                </Typography>
              </Box>
              <Box sx={{ bgcolor: '#FEE2E2', borderRadius: 2, p: 1.5 }}>
                <TrendingUp sx={{ fontSize: 32, color: '#DC2626' }} />
              </Box>
            </Stack>
          </Paper>

          {/* Average Rating */}
          <Paper sx={{ p: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Average Rating
                </Typography>
                <Typography variant="h3" fontWeight={900} sx={{ color: '#F59E0B', mt: 1 }}>
                  {metrics.avgRating}
                </Typography>
                <Stack direction="row" spacing={0.5} sx={{ mt: 1 }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} sx={{ fontSize: 20, color: i < Math.floor(metrics.avgRating) ? '#F59E0B' : '#E5E7EB' }} />
                  ))}
                </Stack>
              </Box>
              <Box sx={{ bgcolor: '#FEF3C7', borderRadius: 2, p: 1.5 }}>
                <Speed sx={{ fontSize: 32, color: '#F59E0B' }} />
              </Box>
            </Stack>
          </Paper>
        </Box>

        {/* Charts - CSS Grid */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, gap: 3, mb: 4 }}>
          {/* Monthly Performance */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 3 }}>
              Monthly Performance Trend
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="#059669" strokeWidth={3} name="Completed Cases" />
                <Line type="monotone" dataKey="accuracy" stroke="#7C3AED" strokeWidth={3} name="Accuracy %" />
              </LineChart>
            </ResponsiveContainer>
          </Paper>

          {/* Case Distribution */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 3 }}>
              Case Status Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Box>

        {/* Recent Activity */}
        <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
          <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 3 }}>
            Recent Daily Performance
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={recentActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Legend />
              <Bar dataKey="cases" fill="#0d4689" name="Cases Completed" radius={[8, 8, 0, 0]} />
              <Bar dataKey="accuracy" fill="#7C3AED" name="Accuracy %" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </Container>
    </Box>
  );
}
