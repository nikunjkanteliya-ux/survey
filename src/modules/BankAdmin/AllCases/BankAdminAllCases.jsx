import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import { 
  Visibility, 
  FileDownload,
  TableChart,
  PictureAsPdf,
  Description,
  Refresh,
  ListAlt as ListAltIcon
} from '@mui/icons-material';
import { MaterialReactTable } from 'material-react-table';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { mockCases } from '../../../los/mockCases';
import { listQueries, QueryStatus } from '../../../los/queries';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

const P = '#0d4689';

export default function BankAdminAllCases() {
  const navigate = useNavigate();
  const [rowSelection, setRowSelection] = useState({});
  const [exportAnchorEl, setExportAnchorEl] = useState(null);

  const allCases = useMemo(() => mockCases, []);

  const getStatusColor = (status) => {
    const colors = {
      Pending: '#D97706',
      'Agent Allocated': '#7C3AED',
      WIP: '#0d4689',
      Submitted: '#DC2626',
      Completed: '#059669',
      Rework: '#EF4444',
    };
    return colors[status] || '#64748b';
  };

  const getStatusBgColor = (status) => {
    const colors = {
      Pending: '#FEF3C7',
      'Agent Allocated': '#EDE9FE',
      WIP: '#DBEAFE',
      Submitted: '#FEE2E2',
      Completed: '#D1FAE5',
      Rework: '#FECACA',
    };
    return colors[status] || '#F1F5F9';
  };

  // Export handlers
  const handleExportClick = (event) => {
    setExportAnchorEl(event.currentTarget);
  };

  const handleExportClose = () => {
    setExportAnchorEl(null);
  };

  const handleExportCSV = () => {
    const csvConfig = mkConfig({
      fieldSeparator: ',',
      filename: `all-cases-${new Date().toISOString().split('T')[0]}`,
      useKeysAsHeaders: true,
    });

    const exportData = allCases.map(caseItem => ({
      'Case ID': caseItem.id,
      'Borrower Name': caseItem.borrowerName,
      'Module': caseItem.module,
      'Loan Type': caseItem.loanType,
      'Amount': caseItem.amount,
      'Status': caseItem.status,
      'Priority': caseItem.priority,
      'City': caseItem.city,
      'Assigned To': caseItem.assignedTo || 'Unassigned',
      'Created Date': new Date(caseItem.createdAt).toLocaleDateString('en-IN')
    }));

    const csv = generateCsv(csvConfig)(exportData);
    download(csvConfig)(csv);
    handleExportClose();
  };

  const handleExportExcel = () => {
    alert('Excel export functionality - Would integrate with library like xlsx');
    handleExportClose();
  };

  const handleExportPDF = () => {
    alert('PDF export functionality - Would integrate with library like jsPDF');
    handleExportClose();
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Case ID',
        size: 140,
        Cell: ({ cell }) => (
          <Typography sx={{ fontWeight: 700, fontSize: 12, color: P, fontFamily: '"Poppins",sans-serif' }}>
            {cell.getValue()}
          </Typography>
        ),
      },
      {
        accessorKey: 'borrowerName',
        header: 'Borrower Name',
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
        size: 130,
        filterVariant: 'select',
        filterSelectOptions: ['FI', 'Valuation', 'Legal', 'PD', 'FCU'],
        Cell: ({ cell }) => {
          const type = cell.getValue();
          const colors = {
            FI: { bg: '#DBEAFE', color: '#0d4689' },
            Valuation: { bg: '#F0FDF4', color: '#16a34a' },
            Legal: { bg: '#FDF2F8', color: '#db2777' },
            PD: { bg: '#FEF3C7', color: '#D97706' },
            FCU: { bg: '#FEE2E2', color: '#DC2626' },
          }[type] || { bg: '#F3F4F6', color: '#64748b' };

          return (
            <Chip
              label={type}
              size="small"
              sx={{
                bgcolor: colors.bg,
                color: colors.color,
                fontWeight: 800,
                fontSize: '0.65rem',
                fontFamily: '"Poppins",sans-serif',
                borderRadius: '8px',
              }}
            />
          );
        },
      },
      {
        accessorKey: 'loanType',
        header: 'Loan Type',
        size: 160,
        filterVariant: 'select',
        filterSelectOptions: ['Home Loan', 'Personal Loan', 'Business Loan', 'Vehicle Loan'],
        Cell: ({ cell }) => (
          <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>
            {cell.getValue()}
          </Typography>
        ),
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        size: 130,
        Cell: ({ cell }) => (
          <Typography sx={{ fontSize: 12, fontWeight: 700, fontFamily: '"Poppins",sans-serif', color: '#059669' }}>
            ₹{(cell.getValue() / 100000).toFixed(2)}L
          </Typography>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 150,
        filterVariant: 'select',
        filterSelectOptions: ['Pending', 'Agent Allocated', 'WIP', 'Submitted', 'Completed', 'Rework'],
        Cell: ({ cell }) => (
          <Chip
            label={cell.getValue()}
            size="small"
            sx={{
              bgcolor: getStatusBgColor(cell.getValue()),
              color: getStatusColor(cell.getValue()),
              fontWeight: 700,
              fontSize: '0.65rem',
              fontFamily: '"Poppins",sans-serif',
            }}
          />
        ),
      },
      {
        accessorKey: 'priority',
        header: 'Priority',
        size: 120,
        filterVariant: 'select',
        filterSelectOptions: ['Normal', 'High', 'Escalated'],
        Cell: ({ cell }) => (
          <Chip
            label={cell.getValue()}
            size="small"
            sx={{
              bgcolor: ['High', 'Escalated'].includes(cell.getValue()) ? '#FEE2E2' : '#F3F4F6',
              color: ['High', 'Escalated'].includes(cell.getValue()) ? '#DC2626' : '#64748b',
              fontWeight: 700,
              fontSize: '0.65rem',
              fontFamily: '"Poppins",sans-serif',
            }}
          />
        ),
      },
      {
        accessorKey: 'city',
        header: 'City',
        size: 130,
        filterVariant: 'text',
        Cell: ({ cell }) => (
          <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>
            {cell.getValue()}
          </Typography>
        ),
      },
      {
        accessorKey: 'assignedTo',
        header: 'Assigned To',
        size: 150,
        Cell: ({ cell }) => (
          <Typography sx={{ fontSize: 11, fontWeight: 600, fontFamily: '"Poppins",sans-serif', color: '#64748b' }}>
            {cell.getValue() || '—'}
          </Typography>
        ),
      },
      {
        accessorKey: 'createdAt',
        header: 'Created Date',
        size: 130,
        Cell: ({ cell }) => (
          <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', color: '#64748b' }}>
            {new Date(cell.getValue()).toLocaleDateString('en-IN')}
          </Typography>
        ),
      },
      {
        accessorKey: 'queries',
        header: 'Queries',
        size: 90,
        enableColumnFilter: false,
        Cell: ({ row }) => {
          const queries = listQueries().filter(q => q.caseId === row.original.id && (q.raisedTo?.includes('COE') || q.raisedTo === 'COE') && q.status === QueryStatus.OPEN);
          const count = queries.length;
          return count === 0 ? <Typography sx={{ fontSize: 11, color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>—</Typography> : <Chip label={`${count} Open`} size="small" sx={{ bgcolor: '#FEE2E2', color: '#DC2626', fontWeight: 800, fontSize: '0.65rem', fontFamily: '"Poppins",sans-serif' }} />;
        },
      },
      {
        accessorKey: 'actions',
        header: 'Actions',
        size: 100,
        enableSorting: false,
        enableHiding: false,
        enableColumnFilter: false,
        Cell: ({ row }) => (
          <Tooltip title="View Details">
            <IconButton
              size="small"
              onClick={(e) => { e.stopPropagation(); navigate(`/bank-admin/case-details/${row.original.id}`); }}
              sx={{ color: P }}
            >
              <Visibility sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        ),
      },
    ],
    [navigate]
  );

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="All Cases Repository"
        subtitle="Complete case audit trail across all modules"
        icon={<ListAltIcon />}
        breadcrumbs={[{ label: 'Bank Admin' }, { label: 'All Cases' }]}
      />

      <Box sx={{ mx: 3, mt: 2, bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
        <MaterialReactTable
          columns={columns}
          data={allCases}
          enableRowSelection
          enableGlobalFilter
          enableSorting
          enableHiding
          enableStickyHeader
          enableColumnFilters
          onRowSelectionChange={setRowSelection}
          state={{ 
            rowSelection
          }}
          initialState={{
            density: 'compact',
            showGlobalFilter: false,
            showColumnFilters: false,
            pagination: { pageSize: 15, pageIndex: 0 },
          }}
          enableColumnActions={false}
          enableDensityToggle={false}
          enableFullScreenToggle={false}
          enableColumnOrdering={false}
          enablePinning={false}
          layoutMode="grid"
          positionActionsColumn="last"
          renderTopToolbarCustomActions={() => (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title="Refresh Data">
                <IconButton
                  size="small"
                  onClick={() => window.location.reload()}
                  sx={{
                    bgcolor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 1,
                    color: P,
                    '&:hover': { bgcolor: `${P}12` },
                  }}
                >
                  <Refresh sx={{ fontSize: 20 }} />
                </IconButton>
              </Tooltip>

              <Tooltip title="Export Archive">
                <IconButton
                  size="small"
                  onClick={handleExportClick}
                  sx={{
                    bgcolor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 1,
                    color: P,
                    '&:hover': { bgcolor: `${P}12` },
                  }}
                >
                  <FileDownload sx={{ fontSize: 20 }} />
                </IconButton>
              </Tooltip>
              
              <Menu
                anchorEl={exportAnchorEl}
                open={Boolean(exportAnchorEl)}
                onClose={handleExportClose}
                PaperProps={{
                  sx: { 
                    borderRadius: '12px', 
                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                    minWidth: 200
                  }
                }}
              >
                <MenuItem onClick={handleExportCSV}>
                  <ListItemIcon>
                    <TableChart fontSize="small" sx={{ color: '#059669' }} />
                  </ListItemIcon>
                  <ListItemText>
                    <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Export as CSV</Typography>
                  </ListItemText>
                </MenuItem>
                <MenuItem onClick={handleExportExcel}>
                  <ListItemIcon>
                    <Description fontSize="small" sx={{ color: '#16a34a' }} />
                  </ListItemIcon>
                  <ListItemText>
                    <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Export as Excel</Typography>
                  </ListItemText>
                </MenuItem>
                <MenuItem onClick={handleExportPDF}>
                  <ListItemIcon>
                    <PictureAsPdf fontSize="small" sx={{ color: '#DC2626' }} />
                  </ListItemIcon>
                  <ListItemText>
                    <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Export as PDF</Typography>
                  </ListItemText>
                </MenuItem>
              </Menu>
            </Box>
          )}
          muiTableContainerProps={{
            sx: { height: 'calc(100vh - 280px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } }
          }}
          muiTablePaperProps={{
            elevation: 0, 
            sx: { boxShadow: 'none', border: 'none', borderRadius: 0 }
          }}
          muiTopToolbarProps={{
            sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' }
          }}
          muiTableHeadCellProps={{
            sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' }
          }}
          muiTableBodyCellProps={{
            sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' }
          }}
          muiTableBodyRowProps={({ row }) => ({
            sx: {
              '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' },
            },
            onClick: () => navigate(`/bank-admin/case-details/${row.original.id}`),
          })}
        />
      </Box>
    </Box>
  );
}
