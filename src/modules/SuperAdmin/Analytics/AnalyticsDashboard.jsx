import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Stack, Paper, Button, IconButton, Tooltip,
  MenuItem, Select, FormControl, InputLabel, Chip, Divider, Table,
  TableHead, TableRow, TableCell, TableBody, TableContainer, Popover
} from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import AssessmentIcon from '@mui/icons-material/Assessment';
import RefreshIcon from '@mui/icons-material/Refresh';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import FilterListIcon from '@mui/icons-material/FilterList';
import CasesIcon from '@mui/icons-material/Cases';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import WarningIcon from '@mui/icons-material/Warning';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import GroupIcon from '@mui/icons-material/Group';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip as RTooltip, Legend, ResponsiveContainer, PieChart, Pie,
  Cell, FunnelChart, Funnel, LabelList
} from 'recharts';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

/* ── Mock Data ── */
const caseTrendData = [
  { date: 'May 1', created: 42, completed: 38, rejected: 2, breached: 3 },
  { date: 'May 5', created: 55, completed: 47, rejected: 3, breached: 5 },
  { date: 'May 10', created: 61, completed: 52, rejected: 4, breached: 6 },
  { date: 'May 15', created: 49, completed: 44, rejected: 2, breached: 4 },
  { date: 'May 20', created: 73, completed: 65, rejected: 5, breached: 7 },
  { date: 'May 25', created: 68, completed: 60, rejected: 3, breached: 5 },
  { date: 'May 30', created: 80, completed: 71, rejected: 4, breached: 6 },
];

const moduleData = [
  { module: 'FI', total: 180, completed: 155, pending: 18, breached: 7 },
  { module: 'FCU', total: 120, completed: 98, pending: 17, breached: 5 },
  { module: 'PD', total: 90, completed: 74, pending: 12, breached: 4 },
  { module: 'Legal', total: 60, completed: 52, pending: 6, breached: 2 },
  { module: 'Valuation', total: 45, completed: 39, pending: 5, breached: 1 },
];

const agencyData = [
  { agency: 'FastCheck Pvt Ltd', assigned: 95, completed: 82, rework: 4, breached: 3, rate: '86%' },
  { agency: 'VeriPro Solutions', assigned: 78, completed: 65, rework: 6, breached: 5, rate: '83%' },
  { agency: 'QuickVerify', assigned: 54, completed: 45, rework: 3, breached: 2, rate: '83%' },
  { agency: 'SureCheck India', assigned: 38, completed: 30, rework: 5, breached: 4, rate: '79%' },
];

const payoutData = [
  { name: 'Paid', value: 4200000, color: '#059669' },
  { name: 'Approved', value: 1800000, color: '#0d4689' },
  { name: 'Pending', value: 900000, color: '#f59e0b' },
  { name: 'On Hold', value: 300000, color: '#64748b' },
  { name: 'Disputed', value: 120000, color: '#ef4444' },
];

const onboardingFunnelData = [
  { name: 'Draft', value: 240, fill: '#94a3b8' },
  { name: 'QR Sent', value: 195, fill: '#60a5fa' },
  { name: 'KYC Pending', value: 148, fill: '#f59e0b' },
  { name: 'Under Review', value: 110, fill: '#8b5cf6' },
  { name: 'Approved', value: 88, fill: '#059669' },
  { name: 'Rejected', value: 22, fill: '#ef4444' },
];

const agentData = [
  { name: 'Rajesh Kumar', assigned: 38, completed: 34, avg: '2.1 days', rework: 1, breached: 2 },
  { name: 'Sunita Rao', assigned: 31, completed: 28, avg: '1.8 days', rework: 2, breached: 1 },
  { name: 'Mohan Lal', assigned: 27, completed: 22, avg: '2.5 days', rework: 3, breached: 3 },
  { name: 'Priya Singh', assigned: 24, completed: 23, avg: '1.5 days', rework: 0, breached: 0 },
  { name: 'Anil Verma', assigned: 20, completed: 16, avg: '3.2 days', rework: 4, breached: 4 },
];

const slaBreachData = [
  { id: 'CS-4803', borrower: 'Anil Kapoor', module: 'PD', bank: 'ICICI', agency: 'QuickVerify', dueDate: '2026-05-10', breachedBy: '3 days' },
  { id: 'CS-4810', borrower: 'Ravi Sharma', module: 'FI', bank: 'SBI', agency: 'FastCheck', dueDate: '2026-05-14', breachedBy: '1 day' },
  { id: 'CS-4815', borrower: 'Meena Patel', module: 'FCU', bank: 'HDFC', agency: 'VeriPro', dueDate: '2026-05-16', breachedBy: '5 days' },
];

/* ── Sub-components ── */
import KpiCard from '../../../Layouts/dashboard/KpiCard';

function ChartCard({ title, children, action }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: `1px solid ${BORDER}`, bgcolor: '#fff' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
        <Typography sx={{ fontWeight: 800, fontSize: 14, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>{title}</Typography>
        {action}
      </Stack>
      {children}
    </Paper>
  );
}

const INR = (v) => `₹${(v / 100000).toFixed(1)}L`;

export function AnalyticsChartsSection() {
  const navigate = useNavigate();
  return (
    <Box>
      {/* ── Charts Row 1 ── */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3, mb: 3 }}>
        <ChartCard title="Case Trend" action={<Chip label="Daily" size="small" sx={{ fontSize: 10, bgcolor: `${P}12`, color: P, fontWeight: 700 }} />}>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={caseTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fontFamily: 'Poppins' }} />
              <YAxis tick={{ fontSize: 10, fontFamily: 'Poppins' }} />
              <RTooltip contentStyle={{ fontFamily: 'Poppins', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontFamily: 'Poppins', fontSize: 11 }} />
              <Line type="monotone" dataKey="created" stroke={P} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="completed" stroke="#059669" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="rejected" stroke="#ef4444" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="breached" stroke="#f59e0b" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Module-Wise Performance">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={moduleData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="module" tick={{ fontSize: 11, fontFamily: 'Poppins' }} />
              <YAxis tick={{ fontSize: 10, fontFamily: 'Poppins' }} />
              <RTooltip contentStyle={{ fontFamily: 'Poppins', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontFamily: 'Poppins', fontSize: 11 }} />
              <Bar dataKey="completed" name="Completed" fill="#059669" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="breached" name="Breached" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </Box>

      {/* ── Charts Row 2 ── */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 3, mb: 3 }}>
        <ChartCard title="Agency Performance">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={agencyData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 10, fontFamily: 'Poppins' }} />
              <YAxis dataKey="agency" type="category" tick={{ fontSize: 10, fontFamily: 'Poppins' }} width={120} />
              <RTooltip contentStyle={{ fontFamily: 'Poppins', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontFamily: 'Poppins', fontSize: 11 }} />
              <Bar dataKey="assigned" name="Assigned" fill={`${P}40`} radius={[0, 4, 4, 0]} />
              <Bar dataKey="completed" name="Completed" fill={P} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Payout Status">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={payoutData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {payoutData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <RTooltip formatter={(v) => INR(v)} contentStyle={{ fontFamily: 'Poppins', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <Stack spacing={0.5} sx={{ mt: 1 }}>
            {payoutData.map(d => (
              <Stack key={d.name} direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: d.color }} />
                  <Typography sx={{ fontSize: 10, fontFamily: '"Poppins",sans-serif', color: '#475569' }}>{d.name}</Typography>
                </Stack>
                <Typography sx={{ fontSize: 10, fontWeight: 700, fontFamily: '"Poppins",sans-serif', color: '#1e293b' }}>{INR(d.value)}</Typography>
              </Stack>
            ))}
          </Stack>
        </ChartCard>
      </Box>

      {/* ── Charts Row 3 ── */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3, mb: 3 }}>
        <ChartCard title="Onboarding Funnel">
          <Stack spacing={1}>
            {onboardingFunnelData.map((d) => (
              <Box key={d.name}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{d.name}</Typography>
                  <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', color: '#64748b' }}>{d.value}</Typography>
                </Stack>
                <Box sx={{ height: 8, bgcolor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                  <Box sx={{ height: '100%', width: `${(d.value / 240) * 100}%`, bgcolor: d.fill, borderRadius: 4, transition: 'width 0.5s' }} />
                </Box>
              </Box>
            ))}
          </Stack>
        </ChartCard>

        <ChartCard title="Agent Productivity">
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {['Agent', 'Done', 'Avg Time', 'Breached'].map(h => (
                    <TableCell key={h} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', borderBottom: `2px solid ${BORDER}` }}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {agentData.map((a, i) => (
                  <TableRow key={i} sx={{ '&:hover': { bgcolor: '#f8fafc' } }}>
                    <TableCell sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 600, color: '#1e293b' }}>{a.name}</TableCell>
                    <TableCell sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>{a.completed}/{a.assigned}</TableCell>
                    <TableCell sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>{a.avg}</TableCell>
                    <TableCell><Chip label={a.breached} size="small" sx={{ fontSize: 10, bgcolor: a.breached > 2 ? '#fef2f2' : '#f0fdf4', color: a.breached > 2 ? '#ef4444' : '#059669', fontWeight: 700 }} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </ChartCard>
      </Box>

      {/* ── SLA Breach Table ── */}
      <ChartCard title="SLA / TAT Breach Cases">
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                {['Case ID', 'Borrower', 'Module', 'Bank', 'Agency', 'Due Date', 'Breached By'].map(h => (
                  <TableCell key={h} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', borderBottom: `2px solid ${BORDER}` }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {slaBreachData.map((r, i) => (
                <TableRow key={i} sx={{ '&:hover': { bgcolor: '#f8fafc' } }}>
                  <TableCell sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 700, color: P }}>{r.id}</TableCell>
                  <TableCell sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>{r.borrower}</TableCell>
                  <TableCell><Chip label={r.module} size="small" sx={{ fontSize: 10, bgcolor: `${P}12`, color: P, fontWeight: 700 }} /></TableCell>
                  <TableCell sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>{r.bank}</TableCell>
                  <TableCell sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>{r.agency}</TableCell>
                  <TableCell sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, color: '#64748b' }}>{r.dueDate}</TableCell>
                  <TableCell><Chip label={r.breachedBy} size="small" sx={{ fontSize: 10, bgcolor: '#fef2f2', color: '#ef4444', fontWeight: 700 }} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </ChartCard>
    </Box>
  );
}

/* ── Main Component ── */
export default function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState('last30');
  const [bank, setBank] = useState('all');
  const [module, setModule] = useState('all');
  const [status, setStatus] = useState('all');
  const [filterAnchor, setFilterAnchor] = useState(null);

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8 }}>
      <SuperAdminPageHeader
        title="Analytics"
        subtitle="Complete platform performance across bank, agency, agent, cases, onboarding, payout, and SLA/TAT"
        icon={<AssessmentIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Analytics' }]}
        actions={
          <Stack direction="row" spacing={1}>
            <Tooltip title="Refresh">
              <IconButton sx={{ border: `1px solid ${BORDER}`, borderRadius: 2, color: P }}>
                <RefreshIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Export Report">
              <IconButton sx={{ border: `1px solid ${BORDER}`, borderRadius: 2, color: '#475569' }}>
                <FileDownloadIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Filters">
              <IconButton onClick={(e) => setFilterAnchor(e.currentTarget)} sx={{ border: `1px solid ${BORDER}`, borderRadius: 2, color: '#475569', bgcolor: filterAnchor ? '#f1f5f9' : 'transparent' }}>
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
        PaperProps={{ sx: { p: 2.5, mt: 1, borderRadius: 3, width: 280, border: `1px solid ${BORDER}`, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' } }}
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

      <Box sx={{ px: 4, pt: 3, pb: 0 }}>
        {/* ── KPI Cards ── */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
          <KpiCard title="Total Cases" value="495" icon={<CasesIcon />} colorPrimary={P} helperText="Cases created in selected period" />
          <KpiCard title="Completed Cases" value="418" icon={<CheckCircleIcon />} colorPrimary="#059669" helperText="84.4% completion rate" />
          <KpiCard title="Pending Cases" value="62" icon={<PendingIcon />} colorPrimary="#f59e0b" helperText="WIP + Submitted + Pending QC" />
          <KpiCard title="SLA / TAT Breached" value="25" icon={<WarningIcon />} colorPrimary="#ef4444" helperText="5.1% breach rate" />
        </Box>

        <AnalyticsChartsSection />
      </Box>
    </Box>
  );
}

