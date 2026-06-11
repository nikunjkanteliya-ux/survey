import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Stack,
  IconButton,
  Chip,
  Typography,
  Tooltip,
  Menu,
  MenuItem,
  Tabs,
  Tab,
} from '@mui/material';
import {
  Visibility as VisibilityIcon,
  Refresh as RefreshIcon,
  FileDownload as FileDownloadIcon,
  PictureAsPdf as PictureAsPdfIcon,
} from '@mui/icons-material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import TATTracker from './TATTracker';
import { listOpenQueriesCountByCaseId } from '../../los/queries';
import { exportToExcelAdvanced, exportToPDFAdvanced, exportToCSV } from '../../utils/reportingUtils';
import { useIsMobile, getMobileTableConfig } from '../../utils/mobileUtils';


const formatAmount = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;

export default function WorkQueue({
  title = 'WORK QUEUE',
  breadcrumb = 'Dashboard / Cases',
  bucketTabs,
  defaultBucket,
  cases,
  computeBucket,
  extraColumns = [],
  basePath = '/cases',
  enableColumnFilters = true,
  rowDensity = 'comfortable',
  renderAdditionalActions,
}) {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [exportAnchorEl, setExportAnchorEl] = useState(null);
  const [bucket, setBucket] = useState(defaultBucket);

  const data = useMemo(() => {
    const openQueriesCountByCaseId = listOpenQueriesCountByCaseId();
    return (cases || [])
      .map((c) => {
        const openQueries = openQueriesCountByCaseId.get(c.id) || 0;
        return { 
          ...c, 
          applicant: c.borrowerName || c.applicant || 'N/A', // Map borrowerName to applicant
          openQueries, 
          bucket: computeBucket(c, openQueries) 
        };
      })
      .filter((c) => bucket === 'ALL' || c.bucket === bucket);
  }, [bucket, cases, computeBucket]);

  const getStatusColor = (status) => {
    const colors = {
      Completed: { bgcolor: '#bbf7d0', color: '#166534' },
      Approved: { bgcolor: '#bbf7d0', color: '#166534' },
      Rejected: { bgcolor: '#fee2e2', color: '#dc2626' },
      Pending: { bgcolor: '#e5e7eb', color: '#374151' },
      Initiated: { bgcolor: '#e5e7eb', color: '#374151' },
      WIP: { bgcolor: '#fef3c7', color: '#92400e' },
      'In Progress': { bgcolor: '#fef3c7', color: '#92400e' },
      Submitted: { bgcolor: '#e0e7ff', color: '#3730a3' },
      'QC Review': { bgcolor: '#dbeafe', color: '#1e40af' },
      Unclaimed: { bgcolor: '#e5e7eb', color: '#374151' },
      Sampled: { bgcolor: '#fef3c7', color: '#92400e' },
      'In-Progress': { bgcolor: '#fef3c7', color: '#92400e' },
    };
    return colors[status] || { bgcolor: '#e5e7eb', color: '#374151' };
  };

  const getPriorityColor = (priority) => {
    const colors = {
      High: { bgcolor: '#fee2e2', color: '#dc2626' },
      Normal: { bgcolor: '#dbeafe', color: '#1e40af' },
      Escalated: { bgcolor: '#fef3c7', color: '#92400e' },
    };
    return colors[priority] || { bgcolor: '#e5e7eb', color: '#374151' };
  };

  const columns = useMemo(() => {
    return [
      {
        accessorKey: 'id',
        header: 'CASE ID',
        size: 110,
        filterVariant: 'text',
        Cell: ({ cell }) => (
          <Typography variant="body2" sx={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700, color: '#1e40af', fontSize: '12px' }}>
            {cell.getValue()}
          </Typography>
        ),
      },
      { accessorKey: 'applicant', header: 'APPLICANT', size: 170, filterVariant: 'text' },
      { accessorKey: 'loanType', header: 'LOAN TYPE', size: 140, filterVariant: 'text' },
      {
        accessorKey: 'amount',
        header: 'AMOUNT',
        size: 130,
        filterVariant: 'range',
        filterFn: 'between',
        Cell: ({ cell }) => (
          <Typography variant="body2" sx={{ fontFamily: '"Poppins", sans-serif', fontSize: '12px', fontWeight: 700 }}>
            {formatAmount(cell.getValue())}
          </Typography>
        ),
      },
      {
        accessorKey: 'status',
        header: 'STATUS',
        size: 120,
        filterVariant: 'multi-select',
        Cell: ({ cell }) => {
          const status = cell.getValue();
          const colors = getStatusColor(status);
          return (
            <Chip
              label={status}
              size="small"
              sx={{ ...colors, fontFamily: '"Poppins", sans-serif', fontSize: '11px', fontWeight: 700, height: 22 }}
            />
          );
        },
      },
      {
        accessorKey: 'priority',
        header: 'PRIORITY',
        size: 110,
        filterVariant: 'multi-select',
        Cell: ({ cell }) => {
          const priority = cell.getValue();
          const colors = getPriorityColor(priority);
          return (
            <Chip
              label={priority}
              size="small"
              sx={{ ...colors, fontFamily: '"Poppins", sans-serif', fontSize: '11px', fontWeight: 700, height: 22, borderRadius: '4px' }}
            />
          );
        },
      },
      ...extraColumns.filter(ec => !['id', 'applicant', 'loanType', 'amount', 'status', 'priority', 'tatDueAt', 'openQueries', 'assignedTo', 'vendor'].includes(ec.accessorKey)),
      {
        accessorKey: 'tatDueAt',
        header: 'TAT',
        size: 170,
        enableColumnFilter: false,
        enableSorting: false,
        Cell: ({ cell, row }) => (
          <TATTracker tatDueAt={cell.getValue()} paused={(row.original.openQueries || 0) > 0} compact />
        ),
      },
      {
        accessorKey: 'openQueries',
        header: 'QUERIES',
        size: 110,
        enableColumnFilter: false,
        enableSorting: false,
        Cell: ({ cell }) => {
          const n = cell.getValue();
          return n > 0 ? (
            <Chip label={`${n} Open`} color="warning" size="small" sx={{ fontFamily: '"Poppins", sans-serif', fontSize: '11px', fontWeight: 800 }} />
          ) : (
            <Chip label="None" variant="outlined" size="small" sx={{ fontFamily: '"Poppins", sans-serif', fontSize: '11px' }} />
          );
        },
      },
      { accessorKey: 'assignedTo', header: 'ASSIGNED TO', size: 140, filterVariant: 'text' },
      { accessorKey: 'vendor', header: 'VENDOR', size: 170, filterVariant: 'text' },
      {
        id: 'actions',
        header: 'ACTION',
        size: 80,
        enableColumnFilter: false,
        enableSorting: false,
        enableHiding: false,
        Cell: ({ row }) => (
          <Tooltip title="View Details">
            <IconButton
              size="small"
              onClick={() => navigate(`${basePath}/${row.original.id}`)}
              sx={{ color: '#0d4689', '&:hover': { bgcolor: '#ECFDF5', color: '#059669' } }}
            >
              <VisibilityIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        ),
      },
    ];
  }, [navigate, extraColumns]);

  const table = useMaterialReactTable({
    columns,
    data,
    enableRowVirtualization: data.length > 50,
    rowVirtualizerProps: { overscan: 5 },
    enableColumnFilterModes: false, // Disable filter mode selection
    enableColumnActions: false, // Disable 3-dot menu on columns
    enableRowSelection: false,
    enableStickyHeader: true,
    enableDensityToggle: false, // Disabled as requested
    enableFullScreenToggle: false, // Disabled as requested
    enableHiding: true, // Keep show/hide columns
    enableGlobalFilter: true, // Search enabled
    enableSorting: true, // Keep sorting
    enableColumnFilters: enableColumnFilters, // Configurable filters (removes filter row when false)
    enablePagination: true,
    enableRowDragging: false,
    enableRowOrdering: false,
    enableColumnDragging: false,
    enableColumnOrdering: false,
    enableColumnResizing: true,
    layoutMode: isMobile ? 'grid' : 'grid',
    ...getMobileTableConfig(isMobile),
    initialState: { 
      density: rowDensity, // Use prop value for row density
      showColumnFilters: false // Don't show filter row by default
    },
    muiTablePaperProps: {
      elevation: 0,
      sx: {
        borderRadius: '8px',
        border: '1px solid #e0e4e8',
        overflow: 'hidden'
      },
    },
    muiTableHeadCellProps: {
      sx: {
        bgcolor: '#f1f5f9', // Professional light-blue grey background
        color: '#475467',
        fontWeight: 700,
        fontSize: '0.75rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        borderBottom: '2px solid #e2e8f0',
        py: 2,
      },
    },
    muiTableBodyCellProps: {
      sx: {
        fontSize: '0.875rem',
        color: '#344054',
        borderBottom: '1px solid #f2f4f7',
        py: 1.5,
      },
    },
    muiTableBodyRowProps: {
      sx: {
        '&:hover': {
          bgcolor: '#f9fafb',
        },
        height: '60px', // Increased height for better readability
        transition: 'background-color 0.2s ease',
      },
    },
    muiTableContainerProps: {
      sx: {
        maxHeight: 'calc(100vh - 280px)', // Industry-standard: Dynamic height based on viewport
        overflow: 'auto', // Natural scroll when content exceeds max-height
      },
    },

    muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: '48px', p: '8px 16px' } },
    renderTopToolbarCustomActions: () => (
      <Stack direction="row" spacing={1}>
        {renderAdditionalActions && renderAdditionalActions()}
        <Tooltip title="Refresh">
          <IconButton
            size="small"
            onClick={() => window.location.reload()}
            sx={{
              bgcolor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              width: 36,
              height: 36,
              color: '#64748b',
              '&:hover': { bgcolor: '#ECFDF5', borderColor: '#059669', color: '#059669' },
            }}
          >
            <RefreshIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
        <Tooltip title="Export">
          <IconButton
            size="small"
            onClick={(e) => setExportAnchorEl(e.currentTarget)}
            sx={{
              bgcolor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              width: 36,
              height: 36,
              color: '#64748b',
              '&:hover': { bgcolor: '#ECFDF5', borderColor: '#059669', color: '#059669' },
            }}
          >
            <FileDownloadIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      </Stack>
    ),
  });

  const handleExportExcel = () => {
    exportToExcelAdvanced(data, {
      filename: `${title.replace(/\s+/g, '_')}_Cases`,
      sheetName: 'Active Cases',
      columns: columns.filter(c => c.accessorKey && c.accessorKey !== 'actions').map(c => ({
        header: c.header,
        accessorKey: c.accessorKey
      }))
    });
  };

  const handleExportPDF = () => {
    exportToPDFAdvanced(data, {
      filename: `${title.replace(/\s+/g, '_')}_Cases`,
      title: `${title} Report`,
      columns: columns.filter(c => c.accessorKey && c.accessorKey !== 'actions').map(c => ({
        header: c.header,
        dataKey: c.accessorKey
      }))
    });
  };

  const handleExportCSV = () => {
    exportToCSV(data, {
      filename: `${title.replace(/\s+/g, '_')}_Cases`,
      columns: columns.filter(c => c.accessorKey && c.accessorKey !== 'actions').map(c => ({
        header: c.header,
        accessorKey: c.accessorKey
      }))
    });
  };

  return (
    <Box sx={{ bgcolor: '#f5f7fa', py: 2 }}>
      <Box sx={{ px: 2 }}>
        <Box
          sx={{
            width: '100%',
            bgcolor: 'white',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
            border: '1px solid #e2e8f0',
          }}
        >
          <Box sx={{ bgcolor: 'white', borderBottom: '1px solid #e2e8f0', py: 1.5, px: 2.5 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: '#212B36',
                  fontFamily: '"Poppins", sans-serif',
                  fontSize: '18px',
                  textTransform: 'uppercase',
                }}
              >
                {title}
              </Typography>
              <Typography variant="body2" sx={{ color: '#9CA3AF', fontFamily: '"Poppins", sans-serif', fontSize: '12px', fontWeight: 400 }}>
                {breadcrumb}
              </Typography>
            </Stack>
          </Box>

          <Box sx={{ px: 2.5, pt: 1, borderBottom: '1px solid #e2e8f0' }}>
            <Tabs value={bucket} onChange={(_, v) => setBucket(v)} variant="scrollable" scrollButtons="auto" sx={{ minHeight: 44, '& .MuiTab-root': { minHeight: 44 } }}>
              {(bucketTabs || []).map((t) => (
                <Tab key={t.value} value={t.value} label={t.label} />
              ))}
            </Tabs>
          </Box>

          <MaterialReactTable table={table} />
        </Box>
      </Box>

      <Menu anchorEl={exportAnchorEl} open={Boolean(exportAnchorEl)} onClose={() => setExportAnchorEl(null)}>
        <MenuItem
          onClick={() => {
            handleExportExcel();
            setExportAnchorEl(null);
          }}
        >
          <FileDownloadIcon sx={{ fontSize: 18, mr: 1.5, color: '#065f46' }} />
          Export as Excel
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleExportPDF();
            setExportAnchorEl(null);
          }}
        >
          <PictureAsPdfIcon sx={{ fontSize: 18, mr: 1.5, color: '#991b1b' }} />
          Export as PDF
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleExportCSV();
            setExportAnchorEl(null);
          }}
        >
          <FileDownloadIcon sx={{ fontSize: 18, mr: 1.5, color: '#1e293b' }} />
          Export as CSV
        </MenuItem>
      </Menu>
    </Box>
  );
}


