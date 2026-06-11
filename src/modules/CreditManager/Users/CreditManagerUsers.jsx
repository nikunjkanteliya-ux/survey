import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Stack,
  Chip,
  IconButton,
  Tooltip,
  Paper,
  Container,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Person,
  Visibility,
  FolderOpen,
  Assignment,
  SwapHoriz,
  FilterList,
  MoreVert,
  FileDownload,
  Refresh,
} from '@mui/icons-material';
import { MaterialReactTable } from 'material-react-table';

export default function CreditManagerUsers() {
  const navigate = useNavigate();
  const [rowSelection, setRowSelection] = useState({});
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);
  const [bulkMenuAnchor, setBulkMenuAnchor] = useState(null);

  // Mock Hierarchical User Data for Bank Manager
  const users = useMemo(() => [
    {
      id: 'EMP-401',
      name: 'Ramesh Singh',
      role: 'Branch Manager',
      department: 'Retail Banking',
      branch: 'Mumbai Central',
      region: 'West Region',
      zone: 'HO - Mumbai',
      reportingManager: 'Vikram Mehta (Zonal Head)',
      status: 'Active',
      assignedCases: 45,
      openCases: 12,
      overdueCases: 2,
      lastActive: '10 mins ago',
    },
    {
      id: 'EMP-402',
      name: 'Sneha Patil',
      role: 'Credit Officer',
      department: 'Loans',
      branch: 'Andheri West',
      region: 'West Region',
      zone: 'HO - Mumbai',
      reportingManager: 'Ramesh Singh',
      status: 'Active',
      assignedCases: 89,
      openCases: 24,
      overdueCases: 5,
      lastActive: 'Just now',
    },
    {
      id: 'EMP-403',
      name: 'Amit Sharma',
      role: 'Field Agent',
      department: 'Verification',
      branch: 'Delhi South',
      region: 'North Region',
      zone: 'HO - Delhi',
      reportingManager: 'Priya Kapoor',
      status: 'On Leave',
      assignedCases: 12,
      openCases: 12,
      overdueCases: 0,
      lastActive: '2 days ago',
    },
    {
      id: 'EMP-404',
      name: 'Neha Gupta',
      role: 'Risk Analyst',
      department: 'Risk Management',
      branch: 'HO - Mumbai',
      region: 'National',
      zone: 'HO - Mumbai',
      reportingManager: 'Anil Desai',
      status: 'Active',
      assignedCases: 156,
      openCases: 45,
      overdueCases: 8,
      lastActive: '1 hour ago',
    },
    {
      id: 'EMP-405',
      name: 'Karan Malhotra',
      role: 'Credit Officer',
      department: 'Loans',
      branch: 'Delhi South',
      region: 'North Region',
      zone: 'HO - Delhi',
      reportingManager: 'Priya Kapoor',
      status: 'Inactive',
      assignedCases: 0,
      openCases: 0,
      overdueCases: 0,
      lastActive: '1 month ago',
    },
  ], []);

  const getStatusColor = (status) => ({
    'Active': { bg: '#D1FAE5', color: '#059669' },
    'On Leave': { bg: '#FEF3C7', color: '#D97706' },
    'Inactive': { bg: '#FEE2E2', color: '#DC2626' },
  }[status] || { bg: '#F3F4F6', color: '#64748b' });

  const handleExportCSV = () => {
    setExportMenuAnchor(null);
    alert('Exported as CSV');
  };

  const handleExportExcel = () => {
    setExportMenuAnchor(null);
    alert('Exported as Excel');
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Emp ID',
        size: 100,
        Cell: ({ cell }) => <Typography sx={{ fontWeight: 700, fontSize: 12, color: '#0d4689', fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'name',
        header: 'User Name',
        size: 150,
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'role',
        header: 'Role',
        size: 140,
        filterVariant: 'select',
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'department',
        header: 'Department',
        size: 130,
        filterVariant: 'select',
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'branch',
        header: 'Branch',
        size: 130,
        filterVariant: 'select',
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'region',
        header: 'Region',
        size: 120,
        filterVariant: 'select',
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'zone',
        header: 'HO / Zone',
        size: 120,
        filterVariant: 'select',
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'reportingManager',
        header: 'Reporting Manager',
        size: 160,
        filterVariant: 'select',
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 100,
        filterVariant: 'select',
        Cell: ({ cell }) => {
          const colors = getStatusColor(cell.getValue());
          return <Chip label={cell.getValue()} size="small" sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700, fontSize: '0.7rem' }} />;
        },
      },
      {
        accessorKey: 'assignedCases',
        header: 'Assigned',
        size: 100,
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'openCases',
        header: 'Open',
        size: 80,
        Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#059669' }}>{cell.getValue()}</Typography>
      },
      {
        accessorKey: 'overdueCases',
        header: 'Overdue',
        size: 90,
        Cell: ({ cell }) => {
          const val = cell.getValue();
          return <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 700, color: val > 0 ? '#DC2626' : '#64748b' }}>{val}</Typography>;
        }
      },
      {
        accessorKey: 'lastActive',
        header: 'Last Active',
        size: 120,
        Cell: ({ cell }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', color: '#64748b' }}>{cell.getValue()}</Typography>
      },
      {
        id: 'actions',
        header: 'Actions',
        size: 100,
        enableSorting: false,
        enableColumnFilter: false,
        Cell: ({ row }) => (
          <Tooltip title="View Details">
            <IconButton
              size="small"
              onClick={() => navigate(`/credit-manager/users/${row.original.id}`)}
              sx={{ bgcolor: '#DBEAFE', color: '#0d4689', '&:hover': { bgcolor: '#BFDBFE' } }}
            >
              <Visibility sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        ),
      },
    ],
    []
  );

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
      {/* Header */}
      <Paper elevation={0} sx={{ bgcolor: '#fff', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 100 }}>
        <Box sx={{ px: 4, py: 2.5 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ p: 1.5, borderRadius: '10px', bgcolor: '#0d468912', color: '#0d4689', display: 'flex' }}>
                <Person />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', color: '#1e293b', fontFamily: '"Poppins",sans-serif', lineHeight: 1.2 }}>
                  Users & Access
                </Typography>
                <Typography sx={{ fontSize: '0.82rem', color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 0.3 }}>
                  Monitor workforce hierarchy, case workload, and regional accountability
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Box>
      </Paper>

      <Container maxWidth="xl" sx={{ pt: 4 }}>
        <Paper sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
          <MaterialReactTable
            columns={columns}
            data={users}
            enableRowSelection
            onRowSelectionChange={setRowSelection}
            state={{ rowSelection }}
            enableStickyHeader
            enableColumnResizing={false}
            enablePagination
            enableSorting
            enableColumnFilters={true}
            enableColumnActions={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnOrdering={false}
            enablePinning={false}
            initialState={{
              pagination: { pageSize: 20, pageIndex: 0 },
            }}
            renderTopToolbarCustomActions={({ table }) => (
              <Stack direction="row" spacing={1}>
                {/* Bulk Actions Menu Icon */}
                <Tooltip title={`Bulk Actions (${Object.keys(rowSelection).length} selected)`}>
                  <span>
                    <IconButton
                      onClick={(e) => setBulkMenuAnchor(e.currentTarget)}
                      disabled={Object.keys(rowSelection).length === 0}
                      sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689', '&:disabled': { color: '#cbd5e1' } }}
                    >
                      <MoreVert sx={{ fontSize: 20 }} />
                    </IconButton>
                  </span>
                </Tooltip>
                
                {/* Export Menu Icon */}
                <Tooltip title="Export Data">
                  <IconButton
                    onClick={(e) => setExportMenuAnchor(e.currentTarget)}
                    sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689' }}
                  >
                    <FileDownload sx={{ fontSize: 20 }} />
                  </IconButton>
                </Tooltip>

                {/* Refresh Icon */}
                <Tooltip title="Refresh Users">
                  <IconButton
                    onClick={() => window.location.reload()}
                    sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689' }}
                  >
                    <Refresh sx={{ fontSize: 20 }} />
                  </IconButton>
                </Tooltip>
              </Stack>
            )}
            muiTableContainerProps={{ sx: { height: 'calc(100vh - 250px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } }}
            muiTopToolbarProps={{ sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } }}
            muiTableHeadCellProps={{ sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } }}
            muiTableBodyCellProps={{ sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } }}
            muiTableBodyRowProps={{ sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' } } }}
            muiTablePaperProps={{ elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } }}
            muiFilterTextFieldProps={{
              sx: {
                '& .MuiInputBase-root': { fontSize: '11px', fontFamily: '"Poppins",sans-serif', minHeight: '24px' },
                '& .MuiInputLabel-root': { fontSize: '11px', fontFamily: '"Poppins",sans-serif' }
              }
            }}
          />
        </Paper>

        {/* Export Menu */}
        <Menu
          anchorEl={exportMenuAnchor}
          open={Boolean(exportMenuAnchor)}
          onClose={() => setExportMenuAnchor(null)}
        >
          <MenuItem onClick={handleExportCSV}>
            <FileDownload sx={{ mr: 1, fontSize: 18 }} /> Export CSV
          </MenuItem>
          <MenuItem onClick={handleExportExcel}>
            <FileDownload sx={{ mr: 1, fontSize: 18, color: '#059669' }} /> Export Excel
          </MenuItem>
        </Menu>

        {/* Bulk Actions Menu */}
        <Menu
          anchorEl={bulkMenuAnchor}
          open={Boolean(bulkMenuAnchor)}
          onClose={() => setBulkMenuAnchor(null)}
        >
          <MenuItem onClick={() => setBulkMenuAnchor(null)}>
            <SwapHoriz sx={{ mr: 1, fontSize: 18 }} /> Reassign Cases
          </MenuItem>
          <MenuItem onClick={() => setBulkMenuAnchor(null)}>
            <Assignment sx={{ mr: 1, fontSize: 18 }} /> Send Notification
          </MenuItem>
        </Menu>
      </Container>
    </Box>
  );
}
