import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Stack,
  Chip,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  LinearProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Avatar,
  Divider,
  Alert,
} from '@mui/material';
import {
  Timeline,
  TrendingUp,
  TrendingDown,
  Speed,
  CheckCircle,
  Business,
  Warning,
  Security,
  People,
  Assessment,
  Assignment,
  Category,
  Flag,
  LocationOn,
  AutoAwesome,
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
  ScatterChart,
  Scatter,
} from 'recharts';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

export default function CreditManagerAnalytics() {
  const navigate = useNavigate();

  // 1. Analytics Overview Data
  const overviewStats = [
    { title: 'Total Cases', value: '1,247', change: '+12%', trend: 'up', icon: <Assignment sx={{ fontSize: 28 }} />, color: '#3B82F6' },
    { title: 'Completion Rate', value: '78.5%', change: '+5%', trend: 'up', icon: <CheckCircle sx={{ fontSize: 28 }} />, color: '#10B981' },
    { title: 'Rework Rate', value: '8.2%', change: '-3%', trend: 'down', icon: <Warning sx={{ fontSize: 28 }} />, color: '#F59E0B' },
    { title: 'SLA Compliance', value: '92.1%', change: '+2%', trend: 'up', icon: <Speed sx={{ fontSize: 28 }} />, color: '#8B5CF6' },
    { title: 'Avg TAT', value: '2.8d', change: '-15%', trend: 'down', icon: <Timeline sx={{ fontSize: 28 }} />, color: '#EC4899' },
    { title: 'Approval Rate', value: '85.3%', change: '+4%', trend: 'up', icon: <AutoAwesome sx={{ fontSize: 28 }} />, color: '#059669' },
  ];

  const monthlyTrendData = [
    { month: 'Oct', cases: 980, completed: 765, rework: 78 },
    { month: 'Nov', cases: 1050, completed: 819, rework: 84 },
    { month: 'Dec', cases: 1180, completed: 920, rework: 94 },
    { month: 'Jan', cases: 1247, completed: 979, rework: 102 },
  ];

  const volumeByFIType = [
    { name: 'FI', value: 487, color: '#3B82F6' },
    { name: 'Legal', value: 198, color: '#EC4899' },
    { name: 'Valuation', value: 234, color: '#F59E0B' },
    { name: 'PD', value: 156, color: '#10B981' },
    { name: 'FCU', value: 172, color: '#8B5CF6' },
  ];

  // 2. Agency Performance Data
  const agencyPerformanceData = [
    { agency: 'Mumbai Verification Services', assigned: 342, completed: 298, rework: 18, avgTAT: 2.3, slaCompliance: 94.5, overall: 92 },
    { agency: 'Delhi Field Experts', assigned: 267, completed: 235, rework: 22, avgTAT: 2.8, slaCompliance: 88.2, overall: 85 },
    { agency: 'Bangalore Investigation Hub', assigned: 289, completed: 245, rework: 31, avgTAT: 3.1, slaCompliance: 84.8, overall: 80 },
    { agency: 'Chennai Legal Associates', assigned: 198, completed: 175, rework: 12, avgTAT: 4.2, slaCompliance: 91.3, overall: 88 },
    { agency: 'Pune Valuation Partners', assigned: 151, completed: 126, rework: 15, avgTAT: 3.5, slaCompliance: 83.4, overall: 78 },
  ];

  // 3. SLA & TAT Data
  const tatByFIType = [
    { type: 'FI', avgTAT: 2.3, sla: 3.0, breach: 12 },
    { type: 'Legal', avgTAT: 4.5, sla: 5.0, breach: 8 },
    { type: 'Valuation', avgTAT: 3.2, sla: 4.0, breach: 15 },
    { type: 'PD', avgTAT: 1.8, sla: 2.0, breach: 5 },
    { type: 'FCU', avgTAT: 3.8, sla: 3.5, breach: 22 },
  ];

  const slaBreachTrend = [
    { week: 'W1', breach: 28 },
    { week: 'W2', breach: 32 },
    { week: 'W3', breach: 24 },
    { week: 'W4', breach: 19 },
  ];

  const delayHeatmap = [
    { city: 'Mumbai', cases: 342, delayed: 18, percentage: 5.3 },
    { city: 'Delhi', cases: 267, delayed: 28, percentage: 10.5 },
    { city: 'Bangalore', cases: 289, delayed: 31, percentage: 10.7 },
    { city: 'Chennai', cases: 198, delayed: 12, percentage: 6.1 },
    { city: 'Pune', cases: 151, delayed: 15, percentage: 9.9 },
  ];

  // 4. FI Type Intelligence Data
  const fiTypeComparisonData = [
    { type: 'FI', volume: 487, avgTime: 2.3, rework: 6.2, qcFailure: 4.8, risk: 'Low' },
    { type: 'Legal', volume: 198, avgTime: 4.5, rework: 8.1, qcFailure: 5.2, risk: 'Medium' },
    { type: 'Valuation', volume: 234, avgTime: 3.2, rework: 9.4, qcFailure: 7.1, risk: 'Medium' },
    { type: 'PD', volume: 156, avgTime: 1.8, rework: 5.8, qcFailure: 3.9, risk: 'Low' },
    { type: 'FCU', volume: 172, avgTime: 3.8, rework: 12.3, qcFailure: 9.8, risk: 'High' },
  ];

  // 5. QC & Rework Data
  const qcReturnRate = [
    { month: 'Oct', rate: 9.8 },
    { month: 'Nov', rate: 8.9 },
    { month: 'Dec', rate: 8.5 },
    { month: 'Jan', rate: 8.2 },
  ];

  const reworkReasons = [
    { reason: 'Incomplete Documentation', count: 42, color: '#EF4444' },
    { reason: 'Poor Photo Quality', count: 31, color: '#F59E0B' },
    { reason: 'Missing Verification', count: 18, color: '#3B82F6' },
    { reason: 'Data Mismatch', count: 11, color: '#8B5CF6' },
  ];

  const agencyQCFailure = [
    { agency: 'Mumbai VS', failure: 4.2 },
    { agency: 'Delhi FE', failure: 8.3 },
    { agency: 'Bangalore IH', failure: 10.7 },
    { agency: 'Chennai LA', failure: 6.1 },
    { agency: 'Pune VP', failure: 9.9 },
  ];

  // 6. Risk & Fraud Data
  const fcuFlagsTrend = [
    { month: 'Oct', flags: 23 },
    { month: 'Nov', flags: 28 },
    { month: 'Dec', flags: 19 },
    { month: 'Jan', flags: 25 },
  ];

  const riskHeatmap = [
    { region: 'North Delhi', risk: 'High', cases: 45, flags: 12 },
    { region: 'South Mumbai', risk: 'Medium', cases: 67, flags: 5 },
    { region: 'East Bangalore', risk: 'High', cases: 52, flags: 9 },
    { region: 'West Chennai', risk: 'Low', cases: 38, flags: 2 },
    { region: 'Central Pune', risk: 'Medium', cases: 41, flags: 6 },
  ];

  // 7. Productivity Data
  const topPerformers = [
    { name: 'Mumbai Verification Services', casesPerAgent: 28, speed: 2.1, accuracy: 95.2 },
    { name: 'Chennai Legal Associates', casesPerAgent: 22, speed: 4.0, accuracy: 93.8 },
    { name: 'Delhi Field Experts', casesPerAgent: 26, speed: 2.6, accuracy: 88.9 },
  ];

  const getHeatColor = (percentage) => {
    if (percentage < 5) return '#D1FAE5';
    if (percentage < 8) return '#FEF3C7';
    if (percentage < 10) return '#FED7AA';
    return '#FEE2E2';
  };

  const getHeatTextColor = (percentage) => {
    if (percentage < 5) return '#059669';
    if (percentage < 8) return '#D97706';
    if (percentage < 10) return '#EA580C';
    return '#DC2626';
  };

  const getRiskColor = (risk) => {
    if (risk === 'Low') return { bg: '#D1FAE5', color: '#059669' };
    if (risk === 'Medium') return { bg: '#FEF3C7', color: '#D97706' };
    return { bg: '#FEE2E2', color: '#DC2626' };
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Container maxWidth="xl" sx={{ pt: 3 }}>
        
        {/* KPI Cards Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(6, 1fr)' }, gap: 2, mb: 4 }}>
          {overviewStats.map((stat, i) => (
            <Card 
              key={i} 
              sx={{ borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}
              onClick={() => navigate('/credit-manager/cases')}
            >
              <CardContent sx={{ p: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Box sx={{ p: 1, borderRadius: '12px', bgcolor: `${stat.color}15`, color: stat.color }}>
                    {stat.icon}
                  </Box>
                  <Chip 
                    label={stat.change} 
                    size="small" 
                    icon={stat.trend === 'up' ? <TrendingUp sx={{ fontSize: 16 }}/> : <TrendingDown sx={{ fontSize: 16 }}/>}
                    sx={{ bgcolor: stat.trend === 'up' ? '#D1FAE5' : '#FEE2E2', color: stat.trend === 'up' ? '#059669' : '#DC2626', fontWeight: 700, '& .MuiChip-icon': { color: 'inherit' } }}
                  />
                </Stack>
                <Typography sx={{ color: '#64748b', fontSize: 13, fontWeight: 600, fontFamily: '"Poppins",sans-serif', mb: 0.5 }}>{stat.title}</Typography>
                <Typography sx={{ fontSize: 24, fontWeight: 900, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>{stat.value}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Charts Row */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
            gap: 3
          }}>
            {/* Monthly Trend */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 1 }}>
                  Monthly Case Trend
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
                  Total cases vs completion
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px', fontWeight: 700 }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px', fontWeight: 700 }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="cases" stroke="#3B82F6" strokeWidth={3} name="Total Cases" />
                    <Line type="monotone" dataKey="completed" stroke="#10B981" strokeWidth={3} name="Completed" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Volume by FI Type */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 1 }}>
                  Volume by FI Type
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', mb: 2, display: 'block' }}>
                  Distribution across modules
                </Typography>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={volumeByFIType}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={70}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {volumeByFIType.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Box>

        {/* <Divider sx={{ my: 4 }} /> */}

        {/* 2. Agency Performance Analytics */}
        <Box sx={{ mb: 4 }}>
          {/* <Typography variant="h5" fontWeight={900} sx={{ mb: 2, color: '#1e293b' }}>
           Agency Performance  (Vendor Decisions)
          </Typography> */}
          <Alert  sx={{ mb: 3, fontWeight: 700 }}>
            
          </Alert>
          <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ mb: 3, fontWeight: 700 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Agency</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Assigned</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Completed</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Rework</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Avg TAT</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>SLA %</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Overall Score</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {agencyPerformanceData.map((agency, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontWeight: 700 }}>{agency.agency}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{agency.assigned}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{agency.completed}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{agency.rework}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{agency.avgTAT}d</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LinearProgress
                            variant="determinate"
                            value={agency.slaCompliance}
                            sx={{
                              flex: 1,
                              height: 8,
                              borderRadius: 4,
                              bgcolor: '#E2E8F0',
                              '& .MuiLinearProgress-bar': {
                                bgcolor: agency.slaCompliance >= 90 ? '#10B981' : agency.slaCompliance >= 85 ? '#F59E0B' : '#EF4444',
                                borderRadius: 4,
                              },
                            }}
                          />
                          <Typography variant="caption" fontWeight={900} sx={{ width: 45 }}>
                            {agency.slaCompliance.toFixed(1)}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={`${agency.overall}%`}
                          size="small"
                          sx={{
                            fontWeight: 900,
                            bgcolor: agency.overall >= 90 ? '#DCFCE7' : agency.overall >= 80 ? '#DBEAFE' : '#FEF3C7',
                            color: agency.overall >= 90 ? '#059669' : agency.overall >= 80 ? '#2563EB' : '#D97706',
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Box>

        {/* <Divider sx={{ my: 4 }} /> */}

        {/* 3. SLA & TAT Analytics */}
        <Box sx={{ mb: 4 }}>
          
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
            gap: 3,
            mb: 3
          }}>
            {/* TAT by FI Type Table */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>
                  TAT Performance by Type
                </Typography>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Type</TableCell>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Avg TAT</TableCell>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>SLA</TableCell>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Breaches</TableCell>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tatByFIType.map((row, idx) => {
                      const percentage = (row.avgTAT / row.sla) * 100;
                      return (
                        <TableRow key={idx}>
                          <TableCell sx={{ fontWeight: 700 }}>{row.type}</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{row.avgTAT}d</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{row.sla}d</TableCell>
                          <TableCell sx={{ fontWeight: 600, color: row.breach > 15 ? '#DC2626' : '#64748b' }}>
                            {row.breach}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={percentage <= 75 ? 'Excellent' : percentage <= 90 ? 'Good' : 'At Risk'}
                              size="small"
                              sx={{
                                fontWeight: 900,
                                bgcolor: percentage <= 75 ? '#D1FAE5' : percentage <= 90 ? '#DBEAFE' : '#FEE2E2',
                                color: percentage <= 75 ? '#059669' : percentage <= 90 ? '#2563EB' : '#DC2626',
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

            {/* SLA Breach Trend */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>
                  SLA Breach Trend
                </Typography>
                <ResponsiveContainer width="100%" height={200}>
                  <RechartsBarChart data={slaBreachTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="week" stroke="#64748b" style={{ fontSize: '12px', fontWeight: 700 }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px', fontWeight: 700 }} />
                    <Tooltip />
                    <Bar dataKey="breach" fill="#EF4444" radius={[8, 8, 0, 0]} />
                  </RechartsBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Box>

          {/* Delay Heatmap */}
          <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={900} sx={{ mb: 1 }}>
                Regional Delay Heatmap
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
                Which cities are delaying the most?
              </Typography>
              <Stack spacing={2}>
                {delayHeatmap.map((city, idx) => (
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
                          {city.delayed} delayed of {city.cases} cases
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

        {/* 4. FI Type Intelligence */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" fontWeight={900} sx={{ mb: 2, color: '#1e293b' }}>
            FI Type Intelligence - Module Comparison
          </Typography>
          <Alert severity="success" sx={{ mb: 3, fontWeight: 700 }}>
            <strong>Helps:</strong> Resource allocation, staffing decisions, training focus
          </Alert>
          <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 3 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Type</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Volume</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Avg Time (days)</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Rework %</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>QC Failure %</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Risk Score</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {fiTypeComparisonData.map((row, idx) => {
                    const riskColors = getRiskColor(row.risk);
                    return (
                      <TableRow key={idx}>
                        <TableCell sx={{ fontWeight: 700 }}>{row.type}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{row.volume}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{row.avgTime}</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: row.rework > 10 ? '#DC2626' : '#64748b' }}>
                          {row.rework.toFixed(1)}%
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, color: row.qcFailure > 7 ? '#DC2626' : '#64748b' }}>
                          {row.qcFailure.toFixed(1)}%
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={row.risk}
                            size="small"
                            sx={{
                              fontWeight: 900,
                              bgcolor: riskColors.bg,
                              color: riskColors.color,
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
        </Box>

       

        {/* 5. QC & Rework Analytics */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" fontWeight={900} sx={{ mb: 2, color: '#1e293b' }}>
           Quality Measurement
          </Typography>
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: 'repeat(3, 1fr)' },
            gap: 3
          }}>
            {/* QC Return Rate Trend */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>
                  QC Return Rate Trend
                </Typography>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={qcReturnRate}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="#F59E0B" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Rework Reasons */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>
                  Rework Reasons
                </Typography>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={reworkReasons}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="count"
                      label={({ reason }) => reason.split(' ')[0]}
                    >
                      {reworkReasons.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Agency QC Failure */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>
                  Agency QC Failure %
                </Typography>
                <ResponsiveContainer width="100%" height={200}>
                  <RechartsBarChart data={agencyQCFailure} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" stroke="#64748b" style={{ fontSize: '12px' }} />
                    <YAxis dataKey="agency" type="category" stroke="#64748b" style={{ fontSize: '10px' }} width={80} />
                    <Tooltip />
                    <Bar dataKey="failure" fill="#DC2626" radius={[0, 8, 8, 0]} />
                  </RechartsBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Box>
        </Box>

   

        {/* 6. Risk & Fraud Analytics */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" fontWeight={900} sx={{ mb: 2, color: '#1e293b' }}>
            Risk & Fraud Analytics - Early Warning System
          </Typography>
          <Alert severity="warning" sx={{ mb: 3, fontWeight: 700 }}>
            <strong>Intelligence Layer:</strong> FCU flags, fraud detection, regional risk patterns
          </Alert>
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 2fr' },
            gap: 3
          }}>
            {/* FCU Flags Trend */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>
                  FCU Flags Trend
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={fcuFlagsTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip />
                    <Line type="monotone" dataKey="flags" stroke="#DC2626" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Regional Risk Heatmap */}
            <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 1 }}>
                  Regional Risk Heatmap
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
                  High-risk zones requiring attention
                </Typography>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Region</TableCell>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Cases</TableCell>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Flags</TableCell>
                      <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Risk Level</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {riskHeatmap.map((row, idx) => {
                      const riskColors = getRiskColor(row.risk);
                      return (
                        <TableRow key={idx}>
                          <TableCell sx={{ fontWeight: 700 }}>{row.region}</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{row.cases}</TableCell>
                          <TableCell sx={{ fontWeight: 600, color: row.flags > 8 ? '#DC2626' : '#64748b' }}>
                            {row.flags}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={row.risk}
                              size="small"
                              sx={{
                                fontWeight: 900,
                                bgcolor: riskColors.bg,
                                color: riskColors.color,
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
          </Box>
        </Box>



        {/* 7. Productivity Analytics */}
        <Box sx={{ mb: 4 }}>
          {/* <Typography variant="h5" fontWeight={900} sx={{ mb: 2, color: '#1e293b' }}>
            Productivity Workforce Planning
          </Typography> */}
          <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>
                Top Performing Agencies
              </Typography>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Agency</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Cases per Agent</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Completion Speed (days)</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Accuracy %</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Rating</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topPerformers.map((perf, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontWeight: 700 }}>{perf.name}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{perf.casesPerAgent}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{perf.speed}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LinearProgress
                            variant="determinate"
                            value={perf.accuracy}
                            sx={{
                              flex: 1,
                              height: 8,
                              borderRadius: 4,
                              bgcolor: '#E2E8F0',
                              '& .MuiLinearProgress-bar': {
                                bgcolor: perf.accuracy >= 93 ? '#10B981' : '#3B82F6',
                                borderRadius: 4,
                              },
                            }}
                          />
                          <Typography variant="caption" fontWeight={900} sx={{ width: 50 }}>
                            {perf.accuracy.toFixed(1)}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={idx === 0 ? '⭐ #1' : `#${idx + 1}`}
                          size="small"
                          sx={{
                            fontWeight: 900,
                            bgcolor: idx === 0 ? '#DCFCE7' : '#DBEAFE',
                            color: idx === 0 ? '#059669' : '#2563EB',
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

