import React, { useMemo } from 'react';
import { 
  Box, Container, Typography, Paper, Stack, Select, MenuItem, FormControl, Button
} from '@mui/material';
import { 
  Assignment, HourglassEmpty, WarningAmber, AccountBalanceWallet, Dashboard
} from '@mui/icons-material';
import { 
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, ComposedChart
} from 'recharts';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

function getSafeUser() {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      return JSON.parse(localStorage.getItem('user') || '{}');
    } catch {
      return {};
    }
  }
  return {};
}

import KpiCard from '../../../Layouts/dashboard/KpiCard';

export default function AgentDashboard() {
  const user = getSafeUser();
  const agentName = user.name || 'Rajesh Kumar';
  const role = user.roleKey || 'FI Agent';
  
  // --- MOCK DATA FOR CHARTS ---
  const taskStatusData = [
    { name: 'Assigned', value: 12, color: '#3B82F6' },
    { name: 'WIP', value: 8, color: '#F59E0B' },
    { name: 'Submitted', value: 24, color: '#6366F1' },
    { name: 'Rework', value: 3, color: '#EF4444' },
    { name: 'Completed', value: 45, color: '#10B981' },
    { name: 'Overdue', value: 5, color: '#991B1B' }
  ];

  const completionTrendData = [
    { date: 'Mon', completed: 4, submitted: 5 },
    { date: 'Tue', completed: 6, submitted: 7 },
    { date: 'Wed', completed: 8, submitted: 6 },
    { date: 'Thu', completed: 5, submitted: 8 },
    { date: 'Fri', completed: 10, submitted: 11 },
    { date: 'Sat', completed: 3, submitted: 4 },
    { date: 'Sun', completed: 0, submitted: 0 }
  ];

  const tatPerformanceData = [
    { category: 'Within SLA', count: 38, color: '#10B981' },
    { category: 'Near SLA', count: 12, color: '#F59E0B' },
    { category: 'SLA Breach', count: 5, color: '#EF4444' }
  ];

  const payoutTrendData = [
    { month: 'Jan', earned: 12000, paid: 12000, deductions: 0 },
    { month: 'Feb', earned: 15500, paid: 15000, deductions: 500 },
    { month: 'Mar', earned: 18000, paid: 18000, deductions: 0 },
    { month: 'Apr', earned: 14000, paid: 13000, deductions: 1000 },
    { month: 'May', earned: 21000, paid: 0, deductions: 0 } // Pending
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#EFF1F5', pb: 4 }}>
      <SuperAdminPageHeader 
        title="Agent Dashboard"
        subtitle={`Welcome back, ${agentName} | Role: ${role} | Branch: Mumbai Main`}
        icon={<Dashboard />}
        breadcrumbs={[]}
        actions={
          <FormControl size="small" sx={{ minWidth: 150, bgcolor: 'white' }}>
            <Select value="This Week" displayEmpty>
              <MenuItem value="Today">Today</MenuItem>
              <MenuItem value="This Week">This Week</MenuItem>
              <MenuItem value="This Month">This Month</MenuItem>
            </Select>
          </FormControl>
        }
      />

      <Container maxWidth="xl" sx={{ mt: 3 }}>
        
        {/* ROW 1: 4 KPI Cards using CSS Grid */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, 
          gap: 3, 
          mb: 3 
        }}>
          <KpiCard title="Assigned Tasks" value="12" icon={<Assignment />} colorPrimary="#3B82F6" />
          <KpiCard title="Open / WIP Tasks" value="8" icon={<HourglassEmpty />} colorPrimary="#F59E0B" />
          <KpiCard title="Overdue Tasks" value="5" icon={<WarningAmber />} colorPrimary="#EF4444" />
          <KpiCard title="Payout Earned" value="₹21,000" icon={<AccountBalanceWallet />} colorPrimary="#10B981" />
        </Box>

        {/* ROW 2: Task Status Distribution & TAT Performance */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, 
          gap: 3, 
          mb: 3 
        }}>
          {/* Chart 1: Donut */}
          <Paper sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', height: 350, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" fontWeight={700} color="#1e293b" mb={2}>Task Status Distribution</Typography>
            <Box sx={{ flex: 1, minHeight: 0, width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={taskStatusData} innerRadius="60%" outerRadius="80%" paddingAngle={2} dataKey="value">
                    {taskStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Chart 2: TAT Performance Bar */}
          <Paper sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', height: 350, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" fontWeight={700} color="#1e293b" mb={2}>TAT Performance</Typography>
            <Box sx={{ flex: 1, minHeight: 0, width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tatPerformanceData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="category" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <RechartsTooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {tatPerformanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Box>

        {/* ROW 3: Completion Trend & Payout Trend */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, 
          gap: 3, 
          mb: 3 
        }}>
          {/* Chart 3: Completion Line Chart */}
          <Paper sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', height: 350, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" fontWeight={700} color="#1e293b" mb={2}>Daily Completion Trend</Typography>
            <Box sx={{ flex: 1, minHeight: 0, width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={completionTrendData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <RechartsTooltip />
                  <Legend />
                  <Line type="monotone" dataKey="completed" name="Tasks Completed" stroke="#10B981" strokeWidth={3} dot={{r:4}} activeDot={{r: 6}} />
                  <Line type="monotone" dataKey="submitted" name="Tasks Submitted" stroke="#3B82F6" strokeWidth={3} dot={{r:4}} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Chart 4: Payout Composed Chart */}
          <Paper sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', height: 350, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" fontWeight={700} color="#1e293b" mb={2}>Payout Trend</Typography>
            <Box sx={{ flex: 1, minHeight: 0, width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={payoutTrendData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="paid" name="Paid Amount" fill="#10B981" radius={[4, 4, 0, 0]} barSize={40} />
                  <Line type="monotone" dataKey="earned" name="Total Earned" stroke="#3B82F6" strokeWidth={3} dot={{r:4}} />
                </ComposedChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Box>

        {/* ROW 4: Urgent Tasks & Query Status Summary */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, 
          gap: 3 
        }}>
          {/* Urgent Tasks Placeholder */}
          <Paper sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" fontWeight={700} color="#1e293b">Urgent / Overdue Tasks</Typography>
              <Button size="small" color="error" variant="outlined" sx={{ borderRadius: 2 }}>View All</Button>
            </Stack>
            <Box sx={{ display: 'grid', gap: 2 }}>
              {[1, 2, 3].map((i) => (
                <Box key={i} sx={{ p: 2, borderRadius: 2, bgcolor: '#FEF2F2', border: '1px solid #FECACA', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography fontWeight={700} color="#991B1B">FI-100{i} • SLA Breach</Typography>
                    <Typography variant="body2" color="#7F1D1D">Pending field report submission</Typography>
                  </Box>
                  <Button size="small" variant="contained" color="error" sx={{ borderRadius: 1 }}>Submit Now</Button>
                </Box>
              ))}
            </Box>
          </Paper>

          {/* Query Status Summary */}
          <Paper sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <Typography variant="h6" fontWeight={700} color="#1e293b" mb={3}>Query Status Summary</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#FEF3C7', textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={800} color="#92400E">14</Typography>
                <Typography variant="body2" fontWeight={600} color="#B45309">Open</Typography>
              </Box>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#DBEAFE', textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={800} color="#1E40AF">6</Typography>
                <Typography variant="body2" fontWeight={600} color="#1D4ED8">Responded</Typography>
              </Box>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#D1FAE5', textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={800} color="#065F46">42</Typography>
                <Typography variant="body2" fontWeight={600} color="#047857">Resolved</Typography>
              </Box>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#FEE2E2', textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={800} color="#991B1B">3</Typography>
                <Typography variant="body2" fontWeight={600} color="#B91C1C">Overdue</Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

      </Container>
    </Box>
  );
}
