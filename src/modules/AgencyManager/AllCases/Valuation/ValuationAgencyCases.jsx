import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  Tabs,
  Tab,
  Stack,
  Snackbar,
  Alert,
  Drawer,
  TextField,
  Button,
  Avatar,
  Paper
} from '@mui/material';
import {
  Visibility,
  AssignmentInd,
  SyncAlt,
  LiveHelp,
  Refresh,
  FileDownload as FileDownloadIcon,
  Forum as ForumIcon,
  Close as CloseIcon,
  Send as SendIcon
} from '@mui/icons-material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';

import { mockCases } from '../../../../los/mockCases';
import { getModuleColors } from '../../../../los/agencyUtils';
import AssignAgentDialog from '../components/AssignAgentDialog';
import ReassignAgentDialog from '../components/ReassignAgentDialog';
import DecisionThread from '../../../../components/DecisionThread';

const getCounts = (id) => {
  const sum = id.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  return { q: sum % 3, d: (sum % 5) + 1 };
};

export default function ValuationAgencyCases() {
  const moduleName = "Valuation";
  const navigate = useNavigate();
  const moduleColors = getModuleColors(moduleName);

  const [activeTab, setActiveTab] = useState('All');
  const [assignDialog, setAssignDialog] = useState(false);
  const [reassignDialog, setReassignDialog] = useState(false);
  const [selectedCases, setSelectedCases] = useState([]);
  const [toast, setToast] = useState('');
  const [queryDrawer, setQueryDrawer] = useState(null);

  const filteredCases = useMemo(() => {
    let cases = mockCases.filter(c => c.module === moduleName);
    switch (activeTab) {
      case 'Open': cases = cases.filter(c => ['Pending', 'WIP', 'In-Progress'].includes(c.status)); break;
      case 'Assigned': cases = cases.filter(c => c.assignedTo && !['Completed', 'Rejected', 'Submitted'].includes(c.status)); break;
      case 'Unassigned': cases = cases.filter(c => !c.assignedTo && !['Completed', 'Rejected', 'Submitted'].includes(c.status)); break;
      case 'Overdue': 
        cases = cases.filter(c => {
          if (['Completed', 'Rejected'].includes(c.status)) return false;
          return new Date(c.tatDueAt) < new Date();
        });
        break;
      case 'Submitted': cases = cases.filter(c => c.status === 'Submitted'); break;
      case 'Closed': cases = cases.filter(c => ['Completed', 'Rejected'].includes(c.status)); break;
      default: break;
    }
    return cases;
  }, [moduleName, activeTab]);

  const handleAssign = (agentId) => {
    setToast(`${selectedCases.length} case(s) assigned to ${agentId}. Audit log updated.`);
    setAssignDialog(false);
    setSelectedCases([]);
  };

  const handleReassign = (data) => {
    setToast(`${selectedCases.length} case(s) reassigned to ${data.agent}. Reason: ${data.reason}.`);
    setReassignDialog(false);
    setSelectedCases([]);
  };

  const columns = useMemo(() => [
    {
      id: 'id', header: 'CASE ID', size: 100,
      accessorFn: (r) => r.id,
      Cell: ({ row }) => (
        <Typography sx={{ fontWeight: 800, color: moduleColors.primary, fontSize: 13, fontFamily: '"Poppins", sans-serif' }}>
          {row.original.id}
        </Typography>
      )
    },
    {
      id: 'customer', header: 'CUSTOMER NAME', size: 150,
      accessorFn: (r) => r.borrowerName,
      Cell: ({ row }) => <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{row.original.borrowerName}</Typography>
    },
    {
      id: 'location', header: 'LOCATION', size: 120,
      accessorFn: (r) => r.location || 'Mumbai',
      Cell: ({ row }) => <Typography sx={{ fontSize: 12 }}>{row.original.location || 'Mumbai'}</Typography>
    },
    {
      id: 'loanType', header: 'LOAN TYPE', size: 120,
      accessorFn: (r) => r.type,
      Cell: ({ row }) => <Chip label={row.original.type} size="small" sx={{ bgcolor: '#f1f5f9', fontWeight: 600, fontSize: 11 }} />
    },
    {
      id: 'tatDue', header: 'TAT DUE', size: 140,
      accessorFn: (r) => r.tatDueAt,
      Cell: ({ row }) => {
        const isOverdue = new Date(row.original.tatDueAt) < new Date() && !['Completed', 'Rejected'].includes(row.original.status);
        return (
          <Typography sx={{ fontSize: 12, fontWeight: 700, color: isOverdue ? '#ef4444' : '#64748b' }}>
            {new Date(row.original.tatDueAt).toLocaleDateString()} {isOverdue && '⚠️'}
          </Typography>
        );
      }
    },
    {
      id: 'status', header: 'STATUS', size: 130,
      accessorFn: (r) => r.status,
      Cell: ({ row }) => (
        <Chip label={row.original.status} size="small" sx={{ fontWeight: 700, fontSize: '0.65rem' }} />
      )
    },
    {
      id: 'assignedAgent', header: 'ASSIGNED AGENT', size: 140,
      accessorFn: (r) => r.assignedTo,
      Cell: ({ row }) => (
        row.original.assignedTo ? 
          <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#334155' }}>{row.original.assignedTo}</Typography>
        : <Typography sx={{ fontSize: 12, fontStyle: 'italic', color: '#94a3b8' }}>Unassigned</Typography>
      )
    },
    {
      id: 'queries', header: 'QUERIES', size: 90,
      Cell: ({ row }) => {
        const c = getCounts(row.original.id);
        return c.q > 0 ? <Chip label={`${c.q} Open`} size="small" sx={{ bgcolor: '#fef3c7', color: '#d97706', fontWeight: 700, fontSize: '0.65rem' }} /> : '—';
      }
    },
    {
      id: 'docs', header: 'DOCS', size: 90,
      Cell: ({ row }) => {
        const c = getCounts(row.original.id);
        return <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#64748b' }}>{c.d} files</Typography>;
      }
    },
    {
      id: 'actions', header: 'ACTIONS', size: 180,
      enableSorting: false, enableColumnFilter: false,
      Cell: ({ row }) => {
        const c = row.original;
        const isUnassigned = !c.assignedTo;
        const isClosed = ['Completed', 'Rejected'].includes(c.status);
        
        return (
          <Stack direction="row" spacing={0.5} onClick={(e) => e.stopPropagation()}>
            <Tooltip title="View Details">
              <IconButton size="small" sx={{ color: moduleColors.primary }} onClick={() => navigate(`/${moduleName.toLowerCase()}/manager/cases/${c.id}`)}>
                <Visibility sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Discussion Thread">
              <IconButton size="small" sx={{ color: '#3b82f6' }} onClick={() => setQueryDrawer(c)}>
                <ForumIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            
            {!isClosed && isUnassigned && (
              <Tooltip title="Assign Agent">
                <IconButton size="small" sx={{ color: '#059669' }} onClick={() => { setSelectedCases([c.id]); setAssignDialog(true); }}>
                  <AssignmentInd sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            )}

            {!isClosed && !isUnassigned && (
              <Tooltip title="Reassign Agent">
                <IconButton size="small" sx={{ color: '#d97706' }} onClick={() => { setSelectedCases([c.id]); setReassignDialog(true); }}>
                  <SyncAlt sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        );
      }
    }
  ], [moduleColors, navigate, moduleName]);

  const table = useMaterialReactTable({
    columns,
    data: filteredCases,
    getRowId: (row) => row.id,
    enableRowSelection: true,
    enableGlobalFilter: true,
    enableSorting: true,
    enableHiding: true,
    enableStickyHeader: true,
    enableColumnFilters: true,
    initialState: { density: 'compact', showGlobalFilter: false, showColumnFilters: false, pagination: { pageIndex: 0, pageSize: 15 } },
    enableColumnActions: false,
    enableDensityToggle: false,
    enableFullScreenToggle: false,
    enableColumnOrdering: false,
    enablePinning: false,
    layoutMode: 'grid',
    positionActionsColumn: 'last',
    renderTopToolbarCustomActions: () => (
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Tooltip title="Refresh Data">
          <IconButton size="small" onClick={() => window.location.reload()} sx={{ bgcolor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 1, color: moduleColors.primary, '&:hover': { bgcolor: `${moduleColors.primary}12` } }}>
            <Refresh sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
        <Tooltip title="Export Archive">
          <IconButton size="small" sx={{ bgcolor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 1, color: moduleColors.primary, '&:hover': { bgcolor: `${moduleColors.primary}12` } }}>
            <FileDownloadIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    muiTableContainerProps: { sx: { height: 'calc(100vh - 280px)', '&::-webkit-scrollbar': { width: '6px', height: '6px' }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: '4px' } } },
    muiTablePaperProps: { elevation: 0, sx: { borderRadius: 0, border: 'none', boxShadow: 'none' } },
    muiTableHeadCellProps: {
        sx: {
            bgcolor: '#f8fafc', color: '#475569', fontFamily: '"Poppins", sans-serif',
            fontSize: '11px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', textTransform: 'uppercase'
        }
    },
    muiTableBodyCellProps: { sx: { fontSize: '13px', fontFamily: '"Poppins", sans-serif' } },
    muiTableBodyRowProps: { sx: { '&:hover td': { bgcolor: '#f8fafc' } } },
  });

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ bgcolor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, v) => setActiveTab(v)}
          sx={{ px: 2, borderBottom: '1px solid #e2e8f0', '& .MuiTab-root': { textTransform: 'none', fontWeight: 700, fontFamily: '"Poppins", sans-serif' }, '& .Mui-selected': { color: moduleColors.primary }, '& .MuiTabs-indicator': { bgcolor: moduleColors.primary } }}
        >
          {['All', 'Open', 'Assigned', 'Unassigned', 'Overdue', 'Submitted', 'Closed'].map(t => (
            <Tab key={t} label={t} value={t} />
          ))}
        </Tabs>
        <MaterialReactTable table={table} />
      </Box>

      {assignDialog && (
        <AssignAgentDialog
          open={assignDialog}
          onClose={() => { setAssignDialog(false); setSelectedCases([]); }}
          onAssign={handleAssign}
          selectedCases={selectedCases}
          moduleColors={moduleColors}
        />
      )}

      {reassignDialog && (
        <ReassignAgentDialog
          open={reassignDialog}
          onClose={() => { setReassignDialog(false); setSelectedCases([]); }}
          onReassign={handleReassign}
          selectedCases={selectedCases}
          moduleColors={moduleColors}
        />
      )}

      
      {/* Query Drawer */}
      <DecisionThread open={!!queryDrawer} onClose={() => setQueryDrawer(null)} caseId={queryDrawer?.id} />

      <Snackbar open={!!toast} autoHideDuration={4000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" sx={{ borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
