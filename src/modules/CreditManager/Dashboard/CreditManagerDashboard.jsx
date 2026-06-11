import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Card, CardContent, Stack, Chip, FormControl, InputLabel, Select, MenuItem, Grid, LinearProgress, Table, TableHead, TableRow, TableCell, TableBody, IconButton, Popover
} from '@mui/material';
import { Assignment, PendingActions, Warning, FactCheck, Dashboard as DashboardIcon, FilterList } from '@mui/icons-material';
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import CreditManagerAnalytics from '../Analytics/CreditManagerAnalytics';
import KpiCard from '../../../Layouts/dashboard/KpiCard';

export default function CreditManagerDashboard() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ date: '30d', branch: 'All', region: 'All', dept: 'All' });
  const [filterAnchor, setFilterAnchor] = useState(null);

  const kpis = [
    { title: 'Total Cases', value: '1,247', icon: <Assignment />, color: '#3B82F6', bg: '#EFF6FF' },
    { title: 'Open Cases', value: '342', icon: <PendingActions />, color: '#F59E0B', bg: '#FFFBEB' },
    { title: 'Overdue Cases', value: '89', icon: <Warning />, color: '#EF4444', bg: '#FEF2F2' },
    { title: 'QC / Approval Pending', value: '156', icon: <FactCheck />, color: '#8B5CF6', bg: '#F5F3FF' },
  ];

  const statusData = [
    { name: 'Open', value: 342, color: '#F59E0B' },
    { name: 'Overdue', value: 89, color: '#EF4444' },
    { name: 'Closed', value: 660, color: '#10B981' },
    { name: 'QC Pending', value: 98, color: '#8B5CF6' },
    { name: 'Approval Pending', value: 58, color: '#3B82F6' },
  ];

  const moduleData = [
    { name: 'FI', cases: 487 },
    { name: 'FCU', cases: 172 },
    { name: 'PD', cases: 156 },
    { name: 'Legal', cases: 198 },
    { name: 'Valuation', cases: 234 },
  ];

  const tatTrendData = [
    { date: 'Oct', withinSLA: 420, breachedSLA: 67, avgTAT: 2.1 },
    { date: 'Nov', withinSLA: 480, breachedSLA: 54, avgTAT: 1.9 },
    { date: 'Dec', withinSLA: 510, breachedSLA: 76, avgTAT: 2.3 },
    { date: 'Jan', withinSLA: 560, breachedSLA: 42, avgTAT: 1.8 },
  ];

  const branchData = [
    { branch: 'Mumbai Central', total: 340, open: 85, overdue: 12, closed: 243, sla: 92 },
    { branch: 'Delhi South', total: 280, open: 65, overdue: 18, closed: 197, sla: 88 },
    { branch: 'Bangalore East', total: 240, open: 55, overdue: 22, closed: 163, sla: 85 },
    { branch: 'Pune West', total: 190, open: 40, overdue: 8, closed: 142, sla: 95 },
  ];

  const qcTrendData = [
    { date: 'Oct', passed: 410, failed: 35, rework: 25 },
    { date: 'Nov', passed: 465, failed: 42, rework: 30 },
    { date: 'Dec', passed: 490, failed: 55, rework: 41 },
    { date: 'Jan', passed: 540, failed: 28, rework: 22 },
  ];

  const allocationLoadData = [
    { name: 'Ramesh Singh', assigned: 45, open: 12, overdue: 2, capacity: 85 },
    { name: 'Sneha Patil', assigned: 89, open: 24, overdue: 5, capacity: 95 },
    { name: 'Amit Sharma', assigned: 12, open: 12, overdue: 0, capacity: 40 },
    { name: 'Neha Gupta', assigned: 156, open: 45, overdue: 8, capacity: 110 },
  ];

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
      <SuperAdminPageHeader
        title="Bank Manager Dashboard"
        subtitle="Decision Center - Control workload, track delays, and monitor approvals"
        icon={<DashboardIcon />}
        breadcrumbs={[{ label: 'Bank Manager' }, { label: 'Decision Dashboard' }]}
        actions={
          <>
            <IconButton onClick={(e) => setFilterAnchor(e.currentTarget)} sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2 }}>
              <FilterList />
            </IconButton>
            <Popover
              open={Boolean(filterAnchor)}
              anchorEl={filterAnchor}
              onClose={() => setFilterAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{ sx: { p: 3, width: 280, mt: 1, borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' } }}
            >
              <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 2, color: '#0F172A', fontFamily: '"Poppins",sans-serif' }}>
                Filter Dashboard
              </Typography>
              <Stack spacing={2}>
                <FormControl size="small" fullWidth>
                  <InputLabel>Date Range</InputLabel>
                  <Select value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} label="Date Range" sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>
                    <MenuItem value="7d">Last 7 Days</MenuItem>
                    <MenuItem value="30d">Last 30 Days</MenuItem>
                    <MenuItem value="90d">Last 90 Days</MenuItem>
                  </Select>
                </FormControl>
                <FormControl size="small" fullWidth>
                  <InputLabel>Branch</InputLabel>
                  <Select value={filters.branch} onChange={(e) => setFilters({ ...filters, branch: e.target.value })} label="Branch" sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>
                    <MenuItem value="All">All Branches</MenuItem>
                    <MenuItem value="Mumbai Central">Mumbai Central</MenuItem>
                    <MenuItem value="Delhi South">Delhi South</MenuItem>
                  </Select>
                </FormControl>
                <FormControl size="small" fullWidth>
                  <InputLabel>Region</InputLabel>
                  <Select value={filters.region} onChange={(e) => setFilters({ ...filters, region: e.target.value })} label="Region" sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>
                    <MenuItem value="All">All Regions</MenuItem>
                    <MenuItem value="West">West Region</MenuItem>
                    <MenuItem value="North">North Region</MenuItem>
                  </Select>
                </FormControl>
                <FormControl size="small" fullWidth>
                  <InputLabel>Dept</InputLabel>
                  <Select value={filters.dept} onChange={(e) => setFilters({ ...filters, dept: e.target.value })} label="Dept" sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>
                    <MenuItem value="All">All Depts</MenuItem>
                    <MenuItem value="Lending">Lending</MenuItem>
                    <MenuItem value="Operations">Operations</MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            </Popover>
          </>
        }
      />
      <Container maxWidth="xl" sx={{ pt: 3 }}>
        {/* Row 1: KPI Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
          {kpis.map((kpi, idx) => (
            <KpiCard 
              key={idx}
              title={kpi.title}
              value={kpi.value}
              icon={kpi.icon}
              colorPrimary={kpi.color}
            />
          ))}
        </Box>

        {/* Row 2: Case Status & Modules */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' }, gap: 3, mb: 3 }}>
          <Card elevation={0} sx={{ borderRadius: '12px', border: '1px solid #E2E8F0', height: 420 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 3, fontFamily: '"Poppins",sans-serif' }}>Case Status Distribution</Typography>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={5} dataKey="value">
                    {statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontFamily: '"Poppins",sans-serif', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 600 }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card elevation={0} sx={{ borderRadius: '12px', border: '1px solid #E2E8F0', height: 420 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 3, fontFamily: '"Poppins",sans-serif' }}>Cases by Module</Typography>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={moduleData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" style={{ fontWeight: 700, fontSize: 12, fontFamily: '"Poppins",sans-serif' }} />
                  <YAxis stroke="#64748b" style={{ fontWeight: 700, fontSize: 12, fontFamily: '"Poppins",sans-serif' }} />
                  <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ fontFamily: '"Poppins",sans-serif', borderRadius: 8 }} />
                  <Bar dataKey="cases" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        {/* Row 3: TAT Trend & Branch Performance */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 3 }}>
          <Card elevation={0} sx={{ borderRadius: '12px', border: '1px solid #E2E8F0', height: 420 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 3, fontFamily: '"Poppins",sans-serif' }}>TAT & SLA Trend</Typography>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={tatTrendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontWeight: 700, fontSize: 12, fontFamily: '"Poppins",sans-serif' }} />
                  <YAxis yAxisId="left" stroke="#64748b" style={{ fontWeight: 700, fontSize: 12, fontFamily: '"Poppins",sans-serif' }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#64748b" style={{ fontWeight: 700, fontSize: 12, fontFamily: '"Poppins",sans-serif' }} />
                  <Tooltip contentStyle={{ fontFamily: '"Poppins",sans-serif', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 600 }} />
                  <Line yAxisId="left" type="monotone" dataKey="withinSLA" name="Within SLA" stroke="#10B981" strokeWidth={3} />
                  <Line yAxisId="left" type="monotone" dataKey="breachedSLA" name="Breached SLA" stroke="#EF4444" strokeWidth={3} />
                  <Line yAxisId="right" type="monotone" dataKey="avgTAT" name="Avg TAT (Days)" stroke="#8B5CF6" strokeWidth={3} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card elevation={0} sx={{ borderRadius: '12px', border: '1px solid #E2E8F0', height: 420 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 3, fontFamily: '"Poppins",sans-serif' }}>Branch / Region Performance</Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Branch</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Total</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Open</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Overdue</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>SLA %</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {branchData.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{row.branch}</TableCell>
                      <TableCell sx={{ fontFamily: '"Poppins",sans-serif' }}>{row.total}</TableCell>
                      <TableCell sx={{ color: '#F59E0B', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{row.open}</TableCell>
                      <TableCell sx={{ color: row.overdue > 15 ? '#EF4444' : '#64748b', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{row.overdue}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <LinearProgress variant="determinate" value={row.sla} sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: row.sla > 90 ? '#10B981' : row.sla > 85 ? '#F59E0B' : '#EF4444' } }} />
                          <Typography variant="caption" fontWeight={800} sx={{ fontFamily: '"Poppins",sans-serif' }}>{row.sla}%</Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Box>

        {/* Row 4: QC Trend & Allocation */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          <Card elevation={0} sx={{ borderRadius: '12px', border: '1px solid #E2E8F0', height: 420 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 3, fontFamily: '"Poppins",sans-serif' }}>QC & Rework Trend</Typography>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={qcTrendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontWeight: 700, fontSize: 12, fontFamily: '"Poppins",sans-serif' }} />
                  <YAxis stroke="#64748b" style={{ fontWeight: 700, fontSize: 12, fontFamily: '"Poppins",sans-serif' }} />
                  <Tooltip contentStyle={{ fontFamily: '"Poppins",sans-serif', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 600 }} />
                  <Bar dataKey="passed" stackId="a" fill="#10B981" name="QC Passed" />
                  <Bar dataKey="rework" stackId="a" fill="#F59E0B" name="Rework" />
                  <Bar dataKey="failed" stackId="a" fill="#EF4444" name="QC Failed" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card elevation={0} sx={{ borderRadius: '12px', border: '1px solid #E2E8F0', height: 420 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 3, fontFamily: '"Poppins",sans-serif' }}>Allocation Load</Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Staff Name</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Assigned</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Open</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Capacity</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {allocationLoadData.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{row.name}</TableCell>
                      <TableCell sx={{ fontFamily: '"Poppins",sans-serif' }}>{row.assigned}</TableCell>
                      <TableCell sx={{ color: '#F59E0B', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{row.open}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <LinearProgress variant="determinate" value={Math.min(row.capacity, 100)} sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: row.capacity > 100 ? '#EF4444' : row.capacity > 80 ? '#F59E0B' : '#3B82F6' } }} />
                          <Typography variant="caption" fontWeight={800} color={row.capacity > 100 ? '#EF4444' : 'inherit'} sx={{ fontFamily: '"Poppins",sans-serif' }}>{row.capacity}%</Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Box>

        {/* Merged Analytics Charts */}
        <CreditManagerAnalytics />
      </Container>
    </Box>
  );
}

