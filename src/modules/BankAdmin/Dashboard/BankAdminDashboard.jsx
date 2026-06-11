import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Stack,
  IconButton,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  AccountBalance,
  Business,
  People,
  Assessment,
  Build,
  CheckCircle,
  Warning,
  ArrowForward,
  Refresh,
  TrendingUp,
} from '@mui/icons-material';
import { mockCases } from '../../../los/mockCases';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

const P = '#0d4689';

import KpiCard from '../../../Layouts/dashboard/KpiCard';

export default function BankAdminDashboard() {
  const navigate = useNavigate();

  // System-wide metrics
  const metrics = useMemo(() => {
    const total = mockCases.length;
    const active = mockCases.filter((c) => c.status !== 'Completed').length;
    const completed = mockCases.filter((c) => c.status === 'Completed').length;
    const tatBreach = mockCases.filter((c) => new Date(c.tatDueAt) < new Date() && c.status !== 'Completed').length;
    
    return {
      total,
      active,
      completed,
      tatBreach,
      agencies: 12, // Mock: Total partner agencies
      users: 45, // Mock: Total system users
      forms: 8, // Mock: Active form templates
      successRate: total > 0 ? ((completed / total) * 100).toFixed(1) : 0,
    };
  }, []);

  const quickActions = [
    {
      title: 'Partner Agencies',
      value: metrics.agencies,
      description: 'FI, FCU, PD Agencies',
      icon: <Business />,
      color: '#7C3AED',
      bgColor: '#EDE9FE',
      action: () => navigate('/bank-admin/onboard'),
    },
    {
      title: 'System Users',
      value: metrics.users,
      description: 'Agents, Managers, Staff',
      icon: <People />,
      color: '#059669',
      bgColor: '#D1FAE5',
      action: () => navigate('/bank-admin/users'),
    },
    {
      title: 'Form Templates',
      value: metrics.forms,
      description: 'Active Forms',
      icon: <Build />,
      color: '#DC2626',
      bgColor: '#FEE2E2',
      action: () => navigate('/bank-admin/form-builder'),
    },
  ];

  const recentActivities = [
    { type: 'Agency', description: 'New agency "VerifyPro Solutions" onboarded', time: '2 hours ago', color: '#0d4689' },
    { type: 'User', description: '5 new agents added to Fidelity Agencies', time: '4 hours ago', color: '#059669' },
    { type: 'Form', description: 'FI Form v2.1 updated with new fields', time: '6 hours ago', color: '#D97706' },
    { type: 'System', description: 'Weekly backup completed successfully', time: '1 day ago', color: '#64748b' },
  ];

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="Bank Admin Dashboard"
        subtitle="Complete system overview and administration"
        icon={<DashboardIcon />}
        breadcrumbs={[{ label: 'Bank Admin' }, { label: 'Dashboard' }]}
        actions={
          <Button
            variant="outlined"
            size="small"
            startIcon={<Refresh />}
            onClick={() => window.location.reload()}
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

      <Box sx={{ px: 4, pt: 4, pb: 6 }}>
        {/* KPI Cards section using CSS Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 3,
            mb: 4,
          }}
        >
          <KpiCard
            title="Total Cases"
            value={metrics.total}
            icon={<Assessment />}
            trend="+12%"
            trendLabel="system-wide volume"
            helperText="All cases generated across agencies"
            onClick={() => navigate('/bank-admin/all-cases')}
            colorPrimary={P}
          />
          <KpiCard
            title="Active Cases"
            value={metrics.active}
            icon={<AccountBalance />}
            trend="+5%"
            trendLabel="in progress"
            helperText="Cases currently under processing"
            onClick={() => navigate('/bank-admin/all-cases')}
            colorPrimary={P}
          />
          <KpiCard
            title="Completed"
            value={metrics.completed}
            icon={<CheckCircle />}
            trend="+8%"
            trendLabel="completion rate trend"
            helperText={`${metrics.successRate}% successful completion rate`}
            onClick={() => navigate('/bank-admin/all-cases')}
            colorPrimary={P}
          />
          <KpiCard
            title="TAT Breach"
            value={metrics.tatBreach}
            icon={<Warning />}
            trend="-3%"
            trendLabel="vs last month"
            helperText="Cases overdue on Service Level Agreement"
            onClick={() => navigate('/bank-admin/all-cases')}
            colorPrimary={P}
          />
        </Box>

        {/* Main Content section using CSS Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              lg: 'repeat(3, 1fr)',
            },
            gap: 4,
          }}
        >
          {/* Quick Actions (Spans 2 columns on large screens) */}
          <Box sx={{ gridColumn: { lg: 'span 2' } }}>
            <Paper sx={{ p: 4, borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9', height: '100%' }}>
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 4, display: 'flex', alignItems: 'center', gap: 1.5, fontFamily: '"Poppins",sans-serif' }}>
                <Box sx={{ width: 8, height: 24, bgcolor: '#0d4689', borderRadius: 1 }} />
                Administrative Controls
              </Typography>
              
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: '1fr',
                    sm: 'repeat(3, 1fr)',
                  },
                  gap: 3,
                }}
              >
                {quickActions.map((action, idx) => (
                  <Box
                    key={idx}
                    onClick={action.action}
                    sx={{
                      p: 3,
                      bgcolor: action.bgColor,
                      borderRadius: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      border: `1px solid transparent`,
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: `0 12px 24px -8px ${action.color}40`,
                        border: `1px solid ${action.color}30`,
                        bgcolor: 'white',
                      },
                    }}
                  >
                    <Box sx={{ color: action.color, mb: 2, bgcolor: action.bgColor === 'white' ? '#f8fafc' : 'rgba(255,255,255,0.5)', p: 1.5, borderRadius: '14px', width: 'fit-content' }}>
                      {action.icon}
                    </Box>
                    <Typography variant="h4" fontWeight={900} sx={{ color: action.color, mb: 0.5, fontFamily: '"Poppins",sans-serif' }}>
                      {action.value}
                    </Typography>
                    <Typography variant="body1" fontWeight={800} sx={{ color: '#1e293b', mb: 0.5, fontFamily: '"Poppins",sans-serif' }}>
                      {action.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600, display: 'block', lineHeight: 1.4, fontFamily: '"Poppins",sans-serif' }}>
                      {action.description}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Button
                fullWidth
                variant="contained"
                endIcon={<ArrowForward />}
                onClick={() => navigate('/bank-admin/all-cases')}
                sx={{ 
                  mt: 4, 
                  borderRadius: '16px', 
                  py: 1.5,
                  fontWeight: 700, 
                  fontFamily: '"Poppins",sans-serif',
                  bgcolor: '#0d4689',
                  boxShadow: '0 8px 16px rgba(13, 70, 137, 0.15)',
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  '&:hover': {
                    bgcolor: '#0a3a72',
                    boxShadow: '0 12px 24px rgba(13, 70, 137, 0.25)',
                  }
                }}
              >
                Management Console (All Cases)
              </Button>
            </Paper>
          </Box>

          {/* Recent Activities (Spans 1 column) */}
          <Box sx={{ gridColumn: { lg: 'span 1' } }}>
            <Paper sx={{ p: 4, borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9', height: '100%' }}>
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 4, display: 'flex', alignItems: 'center', gap: 1.5, fontFamily: '"Poppins",sans-serif' }}>
                <Box sx={{ width: 8, height: 24, bgcolor: '#f59e0b', borderRadius: 1 }} />
                Real-time Audit Trail
              </Typography>
              <Stack spacing={2.5}>
                {recentActivities.map((activity, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      p: 2.5,
                      bgcolor: '#F8FAFC',
                      borderRadius: '18px',
                      border: '1px solid #f1f5f9',
                      position: 'relative',
                      transition: '0.2s',
                      '&:hover': { bgcolor: 'white', borderColor: activity.color, transform: 'translateX(4px)' },
                    }}
                  >
                    <Box sx={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 4, height: '60%', bgcolor: activity.color, borderRadius: '0 4px 4px 0' }} />
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                      <Chip 
                        label={activity.type} 
                        size="small" 
                        sx={{ 
                          bgcolor: `${activity.color}15`, 
                          color: activity.color,
                          fontWeight: 800, 
                          fontFamily: '"Poppins",sans-serif',
                          fontSize: '0.65rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.02em',
                          border: `1px solid ${activity.color}30`
                        }} 
                      />
                      <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>
                        {activity.time}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" fontWeight={700} sx={{ color: '#334155', lineHeight: 1.5, fontFamily: '"Poppins",sans-serif' }}>
                      {activity.description}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
