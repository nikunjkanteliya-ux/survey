import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Chip,
  IconButton,
  Stack,
  Tabs,
  Tab,
  Tooltip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Grid,
  Card,
  CardContent,
  Avatar,
  Paper,
  Divider,
} from '@mui/material';
import {
  Visibility,
  CheckCircle,
  Cancel,
  FileDownload,
  PictureAsPdf,
  TableChart,
  Description,
  History,
  TrendingUp,
  Assessment,
  AssignmentTurnedIn,
} from '@mui/icons-material';
import { MaterialReactTable } from 'material-react-table';
import { mockCases } from '../../../los/mockCases';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import Allocation from './Allocation/Allocation';

export default function CreditManagerAllCases() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState(0);
  const [rowSelection, setRowSelection] = useState({});
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);

  // Business Logic: Credit Manager reviews all verification reports
  const [allCases, setAllCases] = useState(() => 
    mockCases.filter((c) => ['FI', 'FCU', 'PD'].includes(c.module))
  );

  const handleAuditPass = (caseId) => {
    setAllCases(prev => prev.map(c => c.id === caseId ? { ...c, status: 'Completed' } : c));
    alert(`Case ${caseId} audit passed successfully!`);
  };

  const stats = useMemo(() => {
    return {
      total: allCases.length,
      completed: allCases.filter(c => c.status === 'Completed').length,
      fi: allCases.filter(c => c.module === 'FI').length,
      accuracy: 94.2,
    };
  }, [allCases]);

  const tabFilters = ['All Reports', 'FI Only', 'FCU Only', 'PD Only', 'Completed', 'Allocation'];

  const filteredCases = useMemo(() => {
    let filtered = allCases;
    if (selectedTab === 1) filtered = filtered.filter((c) => c.module === 'FI');
    if (selectedTab === 2) filtered = filtered.filter((c) => c.module === 'FCU');
    if (selectedTab === 3) filtered = filtered.filter((c) => c.module === 'PD');
    if (selectedTab === 4) filtered = filtered.filter((c) => c.status === 'Completed');
    return filtered;
  }, [allCases, selectedTab]);

  // Export functions
  const handleExportCSV = (data) => {
    const headers = ['Case ID', 'Borrower', 'Module', 'Loan Type', 'Amount', 'Status', 'City'];
    const csvContent = [headers.join(','), ...data.map(r => [r.id, r.borrowerName, r.module, r.loanType, r.amount, r.status, r.city].join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'all_verification_reports.csv'; link.click();
    setExportMenuAnchor(null);
  };

  const handleExportExcel = (data) => {
    const headers = ['Case ID', 'Borrower', 'Module', 'Loan Type', 'Amount', 'Status', 'City'];
    const content = [headers.join('\t'), ...data.map(r => [r.id, r.borrowerName, r.module, r.loanType, r.amount, r.status, r.city].join('\t'))].join('\n');
    const blob = new Blob([content], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'all_verification_reports.xls'; link.click();
    setExportMenuAnchor(null);
  };

  const statusMap = {
    Pending: { color: '#D97706', bg: '#FEF3C7' },
    'Agent Allocated': { color: '#7C3AED', bg: '#EDE9FE' },
    WIP: { color: '#0d4689', bg: '#DBEAFE' },
    Submitted: { color: '#DC2626', bg: '#FEE2E2' },
    Completed: { color: '#059669', bg: '#D1FAE5' },
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Case ID',
        size: 140,
        Cell: ({ cell }) => (
          <Typography sx={{ fontWeight: 700, fontSize: 12, color: '#0d4689', fontFamily: '"Poppins",sans-serif' }}>
            {cell.getValue()}
          </Typography>
        ),
      },
      {
        accessorKey: 'borrowerName',
        header: 'Borrower',
        size: 180,
        Cell: ({ cell }) => (
          <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>
            {cell.getValue()}
          </Typography>
        ),
      },
      {
        accessorKey: 'module',
        header: 'Module',
        size: 100,
        Cell: ({ cell }) => (
          <Chip
            label={cell.getValue()}
            size="small"
            sx={{
              bgcolor: cell.getValue() === 'FI' ? '#DBEAFE' : cell.getValue() === 'FCU' ? '#FEE2E2' : '#FEF3C7',
              color: cell.getValue() === 'FI' ? '#0d4689' : cell.getValue() === 'FCU' ? '#DC2626' : '#D97706',
              fontWeight: 800,
              fontSize: '0.65rem'
            }}
          />
        ),
      },
      {
        accessorKey: 'loanType',
        header: 'Loan Type',
        size: 160,
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        size: 130,
        Cell: ({ cell }) => (
          <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#059669' }}>
            ₹{(cell.getValue() / 100000).toFixed(2)}L
          </Typography>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 150,
        Cell: ({ cell }) => (
          <Chip
            label={cell.getValue()}
            size="small"
            sx={{
              bgcolor: statusMap[cell.getValue()]?.bg || '#F1F5F9',
              color: statusMap[cell.getValue()]?.color || '#64748b',
              fontWeight: 700,
            }}
          />
        ),
      },
      {
        accessorKey: 'actions',
        header: 'Actions',
        size: 100,
        enableSorting: false,
        Cell: ({ row }) => (
          <Stack direction="row" spacing={1}>
            <Tooltip title="View History">
              <IconButton size="small" sx={{ color: '#64748b' }}>
                <History sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="View Details">
              <IconButton
                size="small"
                onClick={() => navigate(`/credit-manager/all-cases/${row.original.id}`)}
                sx={{ bgcolor: '#F1F5F9', color: '#0d4689' }}
              >
                <Visibility sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Approve Report">
              <IconButton
                size="small"
                onClick={() => handleAuditPass(row.original.id)}
                sx={{ bgcolor: '#D1FAE5', color: '#059669', '&:hover': { bgcolor: '#A7F3D0' } }}
              >
                <CheckCircle sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        ),
      },
    ],
    [navigate, handleAuditPass]
  );

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
      <SuperAdminPageHeader
        title="Verification Repository"
        subtitle="Search and audit all agency verification reports across all stages"
        icon={<AssignmentTurnedIn />}
        breadcrumbs={[
          { label: 'Bank Manager' },
          { label: 'All Cases' }
        ]}
      />
      <Container maxWidth="xl" sx={{ pt: 3 }}>

        {/* Sticky Tabs */}
        <Box sx={{ 
          position: 'sticky', 
          top: 0, 
          zIndex: 10, 
          bgcolor: '#F8FAFC', 
          pb: 2,
          borderBottom: '2px solid #e5e7eb',
          mb: 4
        }}>
          <Paper sx={{ borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Tabs
              value={selectedTab}
              onChange={(e, v) => setSelectedTab(v)}
              sx={{
                px: 2,
                '& .MuiTab-root': {
                  fontWeight: 800,
                  textTransform: 'none',
                  fontSize: '0.9rem',
                  minHeight: 64,
                },
                '& .Mui-selected': {
                  color: '#0d4689 !important',
                },
                '& .MuiTabs-indicator': {
                  bgcolor: '#0d4689',
                  height: 3,
                }
              }}
            >
              {tabFilters.map((f, i) => <Tab key={i} label={f} />)}
            </Tabs>
          </Paper>
        </Box>

        {/* Stats Section with CSS Grid */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, 
          gap: 3, 
          mb: 4 
        }}>
          {[
            { label: 'Total Reports', value: stats.total, icon: <Assessment />, color: '#0d4689', bg: '#EFF6FF' },
            { label: 'Audit Passed', value: stats.completed, icon: <AssignmentTurnedIn />, color: '#059669', bg: '#ECFDF5' },
            { label: 'FI Analysis', value: stats.fi, icon: <Description />, color: '#D97706', bg: '#FFFBEB' },
            { label: 'Accuracy', value: `${stats.accuracy}%`, icon: <TrendingUp />, color: '#7C3AED', bg: '#F5F3FF' },
          ].map((stat, idx) => (
            <Card key={idx} elevation={0} sx={{ borderRadius: '8px', border: '1px solid #E2E8F0', height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
                  <Box sx={{ width: 40, height: 40, display: 'grid', placeItems: 'center', color: stat.color, bgcolor: stat.bg, borderRadius: '8px' }}>
                    {stat.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 900, textTransform: 'uppercase' }}>
                      {stat.label}
                    </Typography>
                  </Box>
                </Stack>
                <Typography variant="h5" fontWeight={900} sx={{ color: '#0F172A', mt: 1 }}>
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Main Content Area */}
        {selectedTab === 5 ? (
          <Allocation />
        ) : (
        <Paper sx={{ borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.04)', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
          <MaterialReactTable
            columns={columns}
            data={filteredCases}
            enableRowSelection
            enableGlobalFilter
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnOrdering={false}
            enableColumnActions={false}
            enableStickyHeader
            initialState={{ density: 'comfortable', pagination: { pageSize: 15, pageIndex: 0 } }}
            muiTableContainerProps={{ sx: { height: 'calc(100vh - 280px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } }}
            muiTopToolbarProps={{ sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } }}
            muiTableHeadCellProps={{ sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } }}
            muiTableBodyCellProps={{ sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } }}
            muiTableBodyRowProps={{ sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' } } }}
            muiTablePaperProps={{ elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } }}
            renderTopToolbarCustomActions={({ table }) => (
              <Stack direction="row" spacing={2} alignItems="center">
                <Tooltip title="Export Options">
                  <IconButton
                    onClick={(e) => setExportMenuAnchor(e.currentTarget)}
                    sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689' }}
                  >
                    <FileDownload sx={{ fontSize: 20 }} />
                  </IconButton>
                </Tooltip>
                
                <Menu
                  anchorEl={exportMenuAnchor}
                  open={Boolean(exportMenuAnchor)}
                  onClose={() => setExportMenuAnchor(null)}
                  PaperProps={{ sx: { mt: 1, borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' } }}
                >
                  <MenuItem onClick={() => handleExportExcel(table.getFilteredRowModel().rows.map(r => r.original))} sx={{ py: 1.5 }}>
                    <ListItemIcon><TableChart sx={{ color: '#059669' }} /></ListItemIcon>
                    <ListItemText primary="Export as Excel" primaryTypographyProps={{ fontWeight: 600 }} />
                  </MenuItem>
                  <MenuItem onClick={() => handleExportCSV(table.getFilteredRowModel().rows.map(r => r.original))} sx={{ py: 1.5 }}>
                    <ListItemIcon><Description sx={{ color: '#0d4689' }} /></ListItemIcon>
                    <ListItemText primary="Export as CSV" primaryTypographyProps={{ fontWeight: 600 }} />
                  </MenuItem>
                </Menu>

                <Divider orientation="vertical" flexItem sx={{ height: 24, alignSelf: 'center' }} />
                <Typography variant="body2" fontWeight={800} color="#64748b">
                  Repository Audit
                </Typography>
              </Stack>
            )}
          />
        </Paper>
        )}
      </Container>
    </Box>
  );
}
