import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Stack, Button, Tooltip, IconButton, Chip } from '@mui/material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import ListAltIcon from '@mui/icons-material/ListAlt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import RefreshIcon from '@mui/icons-material/Refresh';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import HistoryIcon from '@mui/icons-material/History';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import StatusChip from '../components/StatusChip';
import ActionMenu from '../components/ActionMenu';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

// Mock Data
export const MOCK_MASTER_CASES = [
  { id: 'CS-4801', borrower: 'Rahul Sharma', loanType: 'Home Loan', amount: 5000000, module: 'FI', bank: 'SBI', branch: 'Mumbai Main', agency: 'FastCheck Pvt Ltd', manager: 'Amit Verma', agent: 'Rajesh Kumar', city: 'Mumbai', state: 'MH', priority: 'High', status: 'Completed', qcStatus: 'Approved', payoutStatus: 'Calculated', invoiceStatus: 'Draft', tatStatus: 'Within TAT', createdDate: '2026-05-10', completedDate: '2026-05-12', updated: '2026-05-12', queries: 0 },
  { id: 'CS-4802', borrower: 'Priya Singh', loanType: 'LAP', amount: 7500000, module: 'FCU', bank: 'HDFC', branch: 'Pune Central', agency: 'VeriPro Solutions', manager: 'Neha Gupta', agent: 'Sunita Rao', city: 'Pune', state: 'MH', priority: 'Normal', status: 'Pending QC', qcStatus: 'Pending', payoutStatus: 'Not Eligible', invoiceStatus: 'Not Generated', tatStatus: 'Due Today', createdDate: '2026-05-14', completedDate: null, updated: '2026-05-15', queries: 2 },
  { id: 'CS-4803', borrower: 'Anil Kapoor', loanType: 'Business Loan', amount: 2000000, module: 'PD', bank: 'ICICI', branch: 'Delhi North', agency: 'QuickVerify', manager: 'Suresh Raina', agent: 'Mohan Lal', city: 'Delhi', state: 'DL', priority: 'High', status: 'WIP', qcStatus: 'Pending', payoutStatus: 'Not Eligible', invoiceStatus: 'Not Generated', tatStatus: 'Breached', createdDate: '2026-05-08', completedDate: null, updated: '2026-05-12', queries: 1 },
];

const STATUS_META = {
  'Completed': { bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' },
  'Pending QC': { bg: '#fef9c3', color: '#854d0e', border: '#fde047' },
  'WIP': { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
};

const PRIORITY_COLORS = { High: '#ef4444', Normal: '#64748b', Low: '#10b981' };

export default function MasterAllCasesPage() {
  const navigate = useNavigate();

  const columns = useMemo(() => [
    { id: 'id', header: 'CASE ID', size: 100, accessorKey: 'id', Cell: ({ row }) => <Typography sx={{ fontWeight: 700, fontSize: 12, color: P, fontFamily: '"Poppins",sans-serif' }}>{row.original.id}</Typography> },
    { id: 'borrower', header: 'BORROWER', size: 140, accessorKey: 'borrower', Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>{row.original.borrower}</Typography> },
    { id: 'module', header: 'MODULE', size: 80, accessorKey: 'module', Cell: ({ row }) => <Chip label={row.original.module} size="small" sx={{ fontSize: 10, fontWeight: 700, bgcolor: `${P}15`, color: P }} /> },
    { id: 'bank', header: 'BANK & BRANCH', size: 140, accessorFn: (r) => `${r.bank} - ${r.branch}`, Cell: ({ row }) => (
      <Box>
        <Typography sx={{ fontSize: 12, fontWeight: 600, fontFamily: '"Poppins",sans-serif', color: '#1e293b' }}>{row.original.bank}</Typography>
        <Typography sx={{ fontSize: 10, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{row.original.branch}</Typography>
      </Box>
    )},
    { id: 'agency', header: 'AGENCY & AGENT', size: 150, accessorFn: (r) => `${r.agency} - ${r.agent}`, Cell: ({ row }) => (
      <Box>
        <Typography sx={{ fontSize: 12, fontWeight: 600, fontFamily: '"Poppins",sans-serif', color: '#1e293b' }}>{row.original.agency}</Typography>
        <Typography sx={{ fontSize: 10, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{row.original.agent}</Typography>
      </Box>
    )},
    { id: 'priority', header: 'PRIORITY', size: 100, accessorKey: 'priority', Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontWeight: 700, color: PRIORITY_COLORS[row.original.priority], fontFamily: '"Poppins",sans-serif' }}>{row.original.priority}</Typography> },
    { id: 'status', header: 'STATUS', size: 120, accessorKey: 'status', Cell: ({ row }) => <StatusChip status={row.original.status} meta={STATUS_META[row.original.status] || { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' }} /> },
    { id: 'tatStatus', header: 'TAT STATUS', size: 120, accessorKey: 'tatStatus', Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontWeight: 600, color: row.original.tatStatus === 'Breached' ? '#ef4444' : row.original.tatStatus === 'Within TAT' ? '#059669' : '#d97706', fontFamily: '"Poppins",sans-serif' }}>{row.original.tatStatus}</Typography> },
    {
      id: 'actions', header: 'ACTIONS', size: 100, enableSorting: false, enableColumnFilter: false,
      Cell: ({ row }) => {
        const p = row.original;
        return (
          <Stack direction="row" spacing={0.5} alignItems="center" onClick={(e) => e.stopPropagation()}>
            <Tooltip title="View Details"><IconButton size="small" sx={{ color: P }} onClick={() => navigate(`/super-admin/master-cases/${p.id}`)}><VisibilityIcon sx={{ fontSize: 16 }} /></IconButton></Tooltip>
            <ActionMenu actions={[
              { label: 'View Timeline', icon: <HistoryIcon fontSize="small" />, onClick: () => navigate(`/super-admin/master-cases/${p.id}?tab=timeline`) },
              { label: 'Export Case', icon: <FileDownloadIcon fontSize="small" />, onClick: () => {} },
              { label: 'Mark Priority', icon: <PriorityHighIcon fontSize="small" />, onClick: () => {} },
            ]} />
          </Stack>
        );
      },
    },
  ], [navigate]);

  const table = useMaterialReactTable({
    columns, data: MOCK_MASTER_CASES, getRowId: (r) => r.id,
    enableRowSelection: true, enableColumnFilters: true, enablePagination: true,
    enableGlobalFilter: true, enableHiding: true, enableDensityToggle: false,
    enableFullScreenToggle: false, enableColumnActions: false, enableStickyHeader: true, layoutMode: 'grid',
    initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 15 } },
    renderTopToolbarCustomActions: () => (
      <Stack direction="row" spacing={1} alignItems="center">
        <Tooltip title="Refresh List"><IconButton sx={{ border: `1px solid ${BORDER}`, borderRadius: 2, color: P }}><RefreshIcon fontSize="small" /></IconButton></Tooltip>
        <Tooltip title="Bulk Export">
          <IconButton sx={{ border: `1px solid ${BORDER}`, borderRadius: 2, color: '#475569' }}>
            <FileDownloadIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    ),
    muiTableContainerProps: { sx: { height: 'calc(100vh - 200px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } },
    muiTablePaperProps: { elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } },
    muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } },
    muiTableHeadCellProps: { sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } },
    muiTableBodyCellProps: { sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } },
    muiTableBodyRowProps: ({ row }) => ({ onClick: () => navigate(`/super-admin/master-cases/${row.original.id}`), sx: { cursor: 'pointer', '&:hover': { bgcolor: '#f8fafc' } } }),
  });

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="Master All Cases"
        subtitle="Platform-wide case control center. Monitor, track, and manage all cases across all modules."
        icon={<ListAltIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Master All Cases' }]}
      />
      <Box sx={{ px: 4, pt: 3 }}>
        <Box sx={{ bgcolor: 'white', border: `1px solid ${BORDER}`, borderRadius: 2, overflow: 'hidden' }}>
          <MaterialReactTable table={table} />
        </Box>
      </Box>
    </Box>
  );
}
