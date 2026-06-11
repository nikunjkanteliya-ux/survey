import React, { useMemo } from 'react';
import { 
  Box, Container, Typography, Paper, 
  Chip, Stack, Tooltip, IconButton
} from '@mui/material';
import { 
  Payment, AccountBalanceWallet, PendingActions, WarningAmber,
  CheckCircle, ErrorOutline, Download
} from '@mui/icons-material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import toast from 'react-hot-toast';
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

// Custom KPI Card specifically for Payout
function PayoutKPICard({ title, amount, subtitle, icon, color }) {
  return (
    <Paper sx={{ 
      p: 3, 
      borderRadius: '16px', 
      border: '1px solid #e2e8f0', 
      display: 'flex', 
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <Box sx={{ 
        position: 'absolute', top: -15, right: -15, 
        width: 100, height: 100, 
        borderRadius: '50%', 
        bgcolor: `${color}10`,
        zIndex: 0
      }} />
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2, position: 'relative', zIndex: 1 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
          {title}
        </Typography>
        <Box sx={{ p: 1, borderRadius: '12px', bgcolor: `${color}15`, color: color, display: 'flex' }}>
          {icon}
        </Box>
      </Stack>
      <Typography sx={{ fontSize: '1.8rem', fontWeight: 900, color: '#1e293b', mb: 1, position: 'relative', zIndex: 1 }}>
        ₹{amount.toLocaleString('en-IN')}
      </Typography>
      <Typography sx={{ fontSize: 12, color: '#94a3b8', fontWeight: 600, position: 'relative', zIndex: 1 }}>
        {subtitle}
      </Typography>
    </Paper>
  );
}

export default function AgentPayoutDetailsPage() {
  const user = getSafeUser();
  const agentName = user.name || 'Rajesh Kumar';

  // Generate Mock Payout Records specifically for this agent
  const payoutRecords = useMemo(() => [
    { id: 'PAY-1001', caseId: 'FI-1001', module: 'FI', amount: 450, status: 'Paid', date: '2026-05-15', penalty: 0 },
    { id: 'PAY-1002', caseId: 'VAL-2055', module: 'Valuation', amount: 800, status: 'Paid', date: '2026-05-18', penalty: 0 },
    { id: 'PAY-1003', caseId: 'PD-3091', module: 'PD', amount: 1200, status: 'Pending Approval', date: '2026-05-28', penalty: 0 },
    { id: 'PAY-1004', caseId: 'FCU-4022', module: 'FCU', amount: 600, status: 'Paid', date: '2026-05-20', penalty: 100, reason: 'Late Submission (SLA Breach)' },
    { id: 'PAY-1005', caseId: 'FI-1089', module: 'FI', amount: 450, status: 'Pending Approval', date: '2026-06-01', penalty: 0 },
  ], []);

  // Calculate KPIs
  const totalEarned = payoutRecords.reduce((acc, curr) => acc + curr.amount, 0);
  const totalPaid = payoutRecords.filter(p => p.status === 'Paid').reduce((acc, curr) => acc + (curr.amount - curr.penalty), 0);
  const totalPending = payoutRecords.filter(p => p.status === 'Pending Approval').reduce((acc, curr) => acc + curr.amount, 0);
  const totalDeductions = payoutRecords.reduce((acc, curr) => acc + curr.penalty, 0);

  const getStatusColor = (status) => {
    if (status === 'Paid') return { bgcolor: '#D1FAE5', color: '#065F46' };
    if (status === 'Pending Approval') return { bgcolor: '#FEF3C7', color: '#92400E' };
    return { bgcolor: '#F3F4F6', color: '#374151' };
  };

  const columns = useMemo(() => [
    {
      accessorKey: 'id',
      header: 'Transaction ID',
      Cell: ({ cell }) => <Typography variant="subtitle2" fontWeight={700} color="#0d4689">{cell.getValue()}</Typography>,
    },
    {
      accessorKey: 'date',
      header: 'Date',
      Cell: ({ cell }) => <Typography variant="body2">{new Date(cell.getValue()).toLocaleDateString()}</Typography>,
    },
    {
      id: 'caseId_module',
      header: 'Case ID / Module',
      accessorFn: (row) => `${row.caseId} ${row.module}`,
      Cell: ({ row }) => (
        <Box>
          <Typography variant="body2" fontWeight={600}>{row.original.caseId}</Typography>
          <Typography variant="caption" color="text.secondary">{row.original.module}</Typography>
        </Box>
      ),
    },
    {
      accessorKey: 'amount',
      header: 'Gross Amount',
      Cell: ({ cell }) => <Typography variant="body2" fontWeight={600}>₹{cell.getValue()}</Typography>,
    },
    {
      accessorKey: 'penalty',
      header: 'Deductions',
      Cell: ({ row }) => {
        const { penalty, reason } = row.original;
        if (penalty > 0) {
          return (
            <Tooltip title={reason}>
              <Stack direction="row" spacing={0.5} alignItems="center">
                <ErrorOutline sx={{ fontSize: 14, color: '#EF4444' }} />
                <Typography variant="body2" fontWeight={700} color="error.main">-₹{penalty}</Typography>
              </Stack>
            </Tooltip>
          );
        }
        return <Typography variant="body2" color="text.secondary">₹0</Typography>;
      },
    },
    {
      id: 'netAmount',
      header: 'Net Amount',
      accessorFn: (row) => row.amount - row.penalty,
      Cell: ({ cell }) => <Typography variant="body2" fontWeight={800} color="#059669">₹{cell.getValue()}</Typography>,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      Cell: ({ cell }) => (
        <Chip 
          label={cell.getValue()} 
          size="small" 
          sx={{ ...getStatusColor(cell.getValue()), height: 24, fontSize: '0.7rem', fontWeight: 700 }}
        />
      ),
    },
  ], []);

  const table = useMaterialReactTable({
    columns,
    data: payoutRecords,
    enableRowSelection: true,
    enableColumnActions: false,
    enableRowActions: true,
    positionActionsColumn: 'last',
    renderRowActions: ({ row }) => (
      <Tooltip title="Download Pay Slip">
        <IconButton onClick={() => toast.success(`Downloading Pay Slip for ${row.original.id}`)}>
          <Download sx={{ color: '#0d4689' }} />
        </IconButton>
      </Tooltip>
    ),
    muiTablePaperProps: {
      elevation: 0,
      sx: { border: 'none' },
    },
    muiTableHeadCellProps: {
      sx: {
        bgcolor: '#F8FAFC',
        color: '#475569',
        fontWeight: 700,
      },
    },
    muiTableBodyCellProps: {
      sx: {
        borderBottom: '1px solid #f1f5f9',
      },
    },
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#EFF1F5', pb: 4 }}>
      <SuperAdminPageHeader 
        title="My Payout Details"
        subtitle={`Viewing commission and earnings for ${agentName}`}
        icon={<Payment />}
        breadcrumbs={[
          { label: 'Agent', href: '/fi/dashboard' },
          { label: 'Payout Details' }
        ]}
      />

      <Container maxWidth="xl" sx={{ mt: 4 }}>
        {/* KPI Cards Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
          <PayoutKPICard 
            title="Total Earned (Gross)" 
            amount={totalEarned} 
            subtitle="Overall earnings generated"
            icon={<AccountBalanceWallet />}
            color="#3B82F6"
          />
          <PayoutKPICard 
            title="Pending Approval" 
            amount={totalPending} 
            subtitle="Awaiting manager clearance"
            icon={<PendingActions />}
            color="#F59E0B"
          />
          <PayoutKPICard 
            title="Paid Amount (Net)" 
            amount={totalPaid} 
            subtitle="Successfully disbursed"
            icon={<CheckCircle />}
            color="#10B981"
          />
          <PayoutKPICard 
            title="Deductions / Penalties" 
            amount={totalDeductions} 
            subtitle="SLA breaches or rework fines"
            icon={<WarningAmber />}
            color="#EF4444"
          />
        </Box>

        {/* Payout Data Table */}
        <Paper sx={{ p: 0, borderRadius: '16px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
          <Box sx={{ p: 3, borderBottom: '1px solid #e2e8f0', bgcolor: 'white' }}>
            <Typography variant="h6" fontWeight={700} color="#1e293b">Recent Payout Records</Typography>
            <Typography variant="body2" color="text.secondary">Detailed breakdown of your completed cases and associated commissions.</Typography>
          </Box>
          <MaterialReactTable table={table} />
        </Paper>
      </Container>
    </Box>
  );
}
