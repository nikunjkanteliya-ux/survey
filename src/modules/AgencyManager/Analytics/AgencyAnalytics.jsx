import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Chip,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  LinearProgress,
  Divider,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Speed,
  CheckCircle,
  Person,
  Category,
  MapOutlined,
  BarChart,
  Timeline,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart as RechartsBarChart,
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
} from 'recharts';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

export default function AgencyAnalytics() {
  const [timeRange, setTimeRange] = useState('7d');

  // Mock Analytics Data
  const caseVolumeData = [
    { date: '24 Jan', cases: 12 },
    { date: '25 Jan', cases: 18 },
    { date: '26 Jan', cases: 15 },
    { date: '27 Jan', cases: 22 },
    { date: '28 Jan', cases: 19 },
    { date: '29 Jan', cases: 25 },
    { date: '30 Jan', cases: 21 },
  ];

  const tatPerformanceData = [
    { fiType: 'FI', avgTAT: 2.3, sla: 3.0, status: 'Good' },
    { fiType: 'Legal', avgTAT: 4.5, sla: 5.0, status: 'Good' },
    { fiType: 'Valuation', avgTAT: 3.2, sla: 4.0, status: 'Good' },
    { fiType: 'PD', avgTAT: 1.8, sla: 2.0, status: 'Excellent' },
    { fiType: 'FCU', avgTAT: 3.8, sla: 3.5, status: 'At Risk' },
  ];

  const completionData = [
    { name: 'Completed', value: 78, color: '#10B981' },
    { name: 'Rework', value: 15, color: '#F59E0B' },
    { name: 'Rejected', value: 7, color: '#EF4444' },
  ];

  const agentProductivityData = [
    { agent: 'Ramesh Kumar', cases: 28, completed: 24, avgTAT: 2.1, completionRate: 85.7 },
    { agent: 'Priya Sharma', cases: 32, completed: 30, avgTAT: 1.9, completionRate: 93.8 },
    { agent: 'Vikram Singh', cases: 25, completed: 20, avgTAT: 2.5, completionRate: 80.0 },
    { agent: 'Arun Legal', cases: 18, completed: 16, avgTAT: 4.2, completionRate: 88.9 },
    { agent: 'Sandeep Valuer', cases: 22, completed: 19, avgTAT: 3.0, completionRate: 86.4 },
  ];

  const fiTypeEfficiencyData = [
    { type: 'FI - Residence', avgDays: 2.3, caseCount: 45 },
    { type: 'FI - Business', avgDays: 3.1, caseCount: 28 },
    { type: 'Legal', avgDays: 4.5, caseCount: 15 },
    { type: 'Valuation', avgDays: 3.2, caseCount: 22 },
    { type: 'PD', avgDays: 1.8, caseCount: 18 },
    { type: 'FCU', avgDays: 3.8, caseCount: 12 },
  ];

  const overdueHeatmapData = [
    { city: 'Mumbai', overdue: 3, total: 45, percentage: 6.7 },
    { city: 'Delhi', overdue: 5, total: 38, percentage: 13.2 },
    { city: 'Bangalore', overdue: 2, total: 32, percentage: 6.3 },
    { city: 'Pune', overdue: 1, total: 28, percentage: 3.6 },
    { city: 'Chennai', overdue: 4, total: 25, percentage: 16.0 },
    { city: 'Hyderabad', overdue: 0, total: 22, percentage: 0 },
  ];

  const summaryStats = [
    {
      title: 'Total Cases',
      value: '140',
      change: '+12%',
      trend: 'up',
      icon: <BarChart sx={{ fontSize: 32 }} />,
      color: '#3B82F6',
    },
    {
      title: 'Avg TAT',
      value: '2.8 days',
      change: '-15%',
      trend: 'down',
      icon: <Speed sx={{ fontSize: 32 }} />,
      color: '#10B981',
    },
    {
      title: 'Completion Rate',
      value: '78%',
      change: '+5%',
      trend: 'up',
      icon: <CheckCircle sx={{ fontSize: 32 }} />,
      color: '#8B5CF6',
    },
    {
      title: 'Quality Score',
      value: '92.3%',
      change: '+2%',
      trend: 'up',
      icon: <TrendingUp sx={{ fontSize: 32 }} />,
      color: '#F59E0B',
    },
  ];

  const getHeatColor = (percentage) => {
    if (percentage === 0) return '#D1FAE5';
    if (percentage < 5) return '#FEF3C7';
    if (percentage < 10) return '#FED7AA';
    if (percentage < 15) return '#FECACA';
    return '#FEE2E2';
  };

  const getHeatTextColor = (percentage) => {
    if (percentage === 0) return '#059669';
    if (percentage < 5) return '#D97706';
    if (percentage < 10) return '#EA580C';
    if (percentage < 15) return '#DC2626';
    return '#B91C1C';
  };

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
          title="Performance Intelligence"
          subtitle="How is my agency performing?"
          icon={<Timeline />}
          breadcrumbs={[
            { label: 'Agency Manager' },
            { label: 'Analytics' }
          ]}
          actions={
            <FormControl sx={{ minWidth: 200 }} size="small">
              <InputLabel>Time Range</InputLabel>
              <Select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                label="Time Range"
                sx={{ fontWeight: 700, bgcolor: 'white' }}
              >
                <MenuItem value="7d">Last 7 Days</MenuItem>
                <MenuItem value="30d">Last 30 Days</MenuItem>
                <MenuItem value="90d">Last 90 Days</MenuItem>
                <MenuItem value="ytd">Year to Date</MenuItem>
              </Select>
            </FormControl>
          }
        />
      <Container maxWidth="xl" sx={{ py: 4 }}>

        {/* Summary Stats */}
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)'
          },
          gap: 2,
          mb: 4
        }}>
          {summaryStats.map((stat, idx) => (
            <Box
              key={idx}
              sx={{
                p: 2.5,
                bgcolor: stat.color + '15',
                borderRadius: '12px',
                border: `2px solid ${stat.color}30`,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
                <Box sx={{ color: stat.color, display: 'flex' }}>
                  {stat.icon}
                </Box>
                <Typography variant="caption" sx={{ color: stat.color, fontWeight: 800, fontSize: '0.7rem' }}>
                  {stat.title.toUpperCase()}
                </Typography>
              </Stack>
              <Typography variant="h4" fontWeight={900} sx={{ color: stat.color, mb: 1 }}>
                {stat.value}
              </Typography>
              <Stack direction="row" spacing={0.5} alignItems="center">
                {stat.trend === 'up' ? (
                  <TrendingUp sx={{ fontSize: 16, color: '#10B981' }} />
                ) : (
                  <TrendingDown sx={{ fontSize: 16, color: '#10B981' }} />
                )}
                <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 900 }}>
                  {stat.change}
                </Typography>
              </Stack>
            </Box>
          ))}
        </Box>

        {/* Main Charts - CSS Grid */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr', gap: 3 }}>
          {/* Row 1: Case Volume Trends + Completion Rate */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
            gap: 3
          }}>
            {/* Case Volume Trends */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
                  <BarChart sx={{ color: '#3B82F6' }} />
                  <Typography variant="h6" fontWeight={900}>
                    Case Volume Trends
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
                  Shows growth or slowdown in incoming cases
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={caseVolumeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px', fontWeight: 700 }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px', fontWeight: 700 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        fontWeight: 700,
                      }}
                    />
                    <Legend wrapperStyle={{ fontWeight: 700 }} />
                    <Line
                      type="monotone"
                      dataKey="cases"
                      stroke="#3B82F6"
                      strokeWidth={3}
                      dot={{ fill: '#3B82F6', r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Completion Rate Pie */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
                  <CheckCircle sx={{ color: '#10B981' }} />
                  <Typography variant="h6" fontWeight={900}>
                    Completion Rate
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: '#64748b', mb: 2, display: 'block' }}>
                  Measures investigation quality
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={completionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {completionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        fontWeight: 700,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Box>

          {/* Row 2: TAT Performance Table */}
          <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
                <Speed sx={{ color: '#8B5CF6' }} />
                <Typography variant="h6" fontWeight={900}>
                  TAT Performance by FI Type
                </Typography>
              </Stack>
              <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
                Compare average turnaround time vs SLA commitments
              </Typography>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>FI Type</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Avg TAT (days)</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>SLA (days)</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Performance</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tatPerformanceData.map((row, idx) => {
                    const percentage = (row.avgTAT / row.sla) * 100;
                    return (
                      <TableRow key={idx}>
                        <TableCell sx={{ fontWeight: 700 }}>{row.fiType}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{row.avgTAT}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{row.sla}</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={Math.min(percentage, 100)}
                              sx={{
                                flex: 1,
                                height: 8,
                                borderRadius: 4,
                                bgcolor: '#E2E8F0',
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: percentage <= 75 ? '#10B981' :  percentage <= 90 ? '#F59E0B' : '#EF4444',
                                  borderRadius: 4,
                                },
                              }}
                            />
                            <Typography variant="caption" fontWeight={900} sx={{ width: 45 }}>
                              {percentage.toFixed(0)}%
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={row.status}
                            size="small"
                            sx={{
                              fontWeight: 900,
                              bgcolor: row.status === 'Excellent' ? '#D1FAE5' : row.status === 'Good' ? '#DBEAFE' : '#FEE2E2',
                              color: row.status === 'Excellent' ? '#059669' : row.status === 'Good' ? '#2563EB' : '#DC2626',
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Row 3: Agent Productivity Table */}
          <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
                <Person sx={{ color: '#F59E0B' }} />
                <Typography variant="h6" fontWeight={900}>
                  Agent Productivity
                </Typography>
              </Stack>
              <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
                Per agent performance metrics - used for rewards or warnings
              </Typography>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Agent Name</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Cases Handled</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Completed</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Avg TAT (days)</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Completion Rate</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Rating</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {agentProductivityData.map((agent, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontWeight: 700 }}>{agent.agent}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{agent.cases}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{agent.completed}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{agent.avgTAT}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LinearProgress
                            variant="determinate"
                            value={agent.completionRate}
                            sx={{
                              flex: 1,
                              height: 8,
                              borderRadius: 4,
                              bgcolor: '#E2E8F0',
                              '& .MuiLinearProgress-bar': {
                                bgcolor: agent.completionRate >= 90 ? '#10B981' : agent.completionRate >= 80 ? '#3B82F6' : '#F59E0B',
                                borderRadius: 4,
                              },
                            }}
                          />
                          <Typography variant="caption" fontWeight={900} sx={{ width: 50 }}>
                            {agent.completionRate.toFixed(1)}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={agent.completionRate >= 90 ? '⭐ Top' : agent.completionRate >= 85 ? '✓ Good' : '⚠ Watch'}
                          size="small"
                          sx={{
                            fontWeight: 900,
                            bgcolor: agent.completionRate >= 90 ? '#DCFCE7' : agent.completionRate >= 85 ? '#DBEAFE' : '#FEF3C7',
                            color: agent.completionRate >= 90 ? '#059669' : agent.completionRate >= 85 ? '#2563EB' : '#D97706',
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Row 4: FI Type Efficiency + Overdue Heatmap */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' },
            gap: 3
          }}>
            {/* FI Type Efficiency */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
                  <Category sx={{ color: '#EC4899' }} />
                  <Typography variant="h6" fontWeight={900}>
                    FI Type Efficiency
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
                  Which FI type takes longest? Helps planning resources
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsBarChart data={fiTypeEfficiencyData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" stroke="#64748b" style={{ fontSize: '12px', fontWeight: 700 }} />
                    <YAxis  dataKey="type" type="category" stroke="#64748b" style={{ fontSize: '12px', fontWeight: 700 }} width={120} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        fontWeight: 700,
                      }}
                    />
                    <Legend wrapperStyle={{ fontWeight: 700 }} />
                    <Bar dataKey="avgDays" fill="#EC4899" radius={[0, 8, 8, 0]} />
                  </RechartsBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Overdue Heatmap */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
                  <MapOutlined sx={{ color: '#DC2626' }} />
                  <Typography variant="h6" fontWeight={900}>
                    Overdue Heatmap
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
                  City-based delay analysis
                </Typography>
                <Stack spacing={2}>
                  {overdueHeatmapData.map((city, idx) => (
                    <Paper
                      key={idx}
                      elevation={0}
                      sx={{
                        p: 2,
                        bgcolor: getHeatColor(city.percentage),
                        borderRadius: '12px',
                        border: '2px solid',
                        borderColor: getHeatTextColor(city.percentage) + '40',
                      }}
                    >
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                          <Typography variant="body2" fontWeight={900} sx={{ color: getHeatTextColor(city.percentage) }}>
                            {city.city}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>
                            {city.overdue} overdue of {city.total} cases
                          </Typography>
                        </Box>
                        <Chip
                          label={`${city.percentage.toFixed(1)}%`}
                          sx={{
                            fontWeight: 900,
                            bgcolor: getHeatTextColor(city.percentage),
                            color: 'white',
                          }}
                        />
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
