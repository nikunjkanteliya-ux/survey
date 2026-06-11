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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Alert,
  Checkbox,
  Drawer,
  Avatar,
  Paper
} from '@mui/material';
import {
  Visibility,
  Reply,
  AttachFile,
  WarningAmber,
  CheckCircle,
  PictureAsPdf,
  Image as ImageIcon,
  Description,
  TableChart,
  Send,
  CloudUpload,
  QuestionAnswer
} from '@mui/icons-material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';

import { getUser } from '../../../los/rbac';
import { getModuleFromRole, getModuleColors, getModuleDisplayName } from '../../../los/agencyUtils';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import { LiveHelp } from '@mui/icons-material';
import DecisionThread from '../../../components/DecisionThread';

// Mock Data for Queries
const mockQueries = [
  { id: 'Q-1001', caseId: 'FI-9821', customer: 'Rajesh Kumar', raisedBy: 'Priya Singh', raisedTo: 'Bank QC', type: 'Clarification', priority: 'High', status: 'Open', created: '2026-06-01', due: '2026-06-03', files: ['pdf', 'img', 'img'] },
  { id: 'Q-1002', caseId: 'FCU-1123', customer: 'Amit Patel', raisedBy: 'Bank Manager', raisedTo: 'Agency', type: 'Document Request', priority: 'High', status: 'Overdue', created: '2026-05-28', due: '2026-05-30', files: ['doc'] },
  { id: 'Q-1003', caseId: 'PD-4412', customer: 'Sneha Verma', raisedBy: 'Ravi Kumar', raisedTo: 'Bank QC', type: 'Approval Request', priority: 'Medium', status: 'Responded', created: '2026-06-02', due: '2026-06-04', files: ['pdf', 'xls'] },
  { id: 'Q-1004', caseId: 'FI-8822', customer: 'John Doe', raisedBy: 'Agency', raisedTo: 'Bank QC', type: 'Clarification', priority: 'Low', status: 'Resolved', created: '2026-05-20', due: '2026-05-22', files: [] },
  { id: 'Q-1005', caseId: 'FCU-9900', customer: 'Anita Desai', raisedBy: 'Bank Admin', raisedTo: 'Agency', type: 'Rejection Appeal', priority: 'High', status: 'Escalated', created: '2026-05-25', due: '2026-05-27', files: ['pdf', 'img', 'doc', 'xls'] },
];

function FileIcons({ files }) {
  if (!files || files.length === 0) return <Typography sx={{ fontSize: 11, fontStyle: 'italic', color: '#94a3b8' }}>No attachments</Typography>;
  
  const displayFiles = files.slice(0, 3);
  const extra = files.length > 3 ? files.length - 3 : 0;

  return (
    <Stack direction="row" spacing={0.5} alignItems="center">
      {displayFiles.map((f, i) => {
        let Icon = Description;
        let color = '#64748b';
        if (f === 'pdf') { Icon = PictureAsPdf; color = '#ef4444'; }
        if (f === 'img') { Icon = ImageIcon; color = '#3b82f6'; }
        if (f === 'xls') { Icon = TableChart; color = '#10b981'; }
        
        return (
          <Tooltip key={i} title={`${f.toUpperCase()} Document`}>
            <Icon sx={{ fontSize: 16, color }} />
          </Tooltip>
        );
      })}
      {extra > 0 && (
        <Typography sx={{ fontSize: 11, fontWeight: 700, color: '#64748b', bgcolor: '#f1f5f9', px: 0.5, borderRadius: 1 }}>
          +{extra}
        </Typography>
      )}
    </Stack>
  );
}

export default function CreditManagerQueries() {
  const navigate = useNavigate();
  const moduleColors = { primary: '#0d4689', bg: '#f0f9ff' };
  const moduleDisplayName = 'Credit Manager';

  const [activeTab, setActiveTab] = useState('All');
  const [attachDialog, setAttachDialog] = useState(null);
  const [resolveDialog, setResolveDialog] = useState(null);
  const [threadDrawer, setThreadDrawer] = useState({ open: false, query: null });

  // Escalate Form State
  const [escTo, setEscTo] = useState('Bank Manager');
  const [escReason, setEscReason] = useState('');
  const [escRemarks, setEscRemarks] = useState('');

  const filteredQueries = useMemo(() => {
    let queries = [...mockQueries]; // In real app, filter by module/agency
    if (activeTab !== 'All') {
      queries = queries.filter(q => q.status === activeTab);
    }
    return queries;
  }, [activeTab]);

  const handleAction = (action, query) => {
    if (action === 'reply') setThreadDrawer({ open: true, query });
    if (action === 'escalate') setEscalateDialog(query);
    if (action === 'attach') setAttachDialog(query);
    if (action === 'resolve') setResolveDialog(query);
  };

  const columns = useMemo(() => [
    {
      id: 'id', header: 'QUERY ID', size: 100,
      accessorFn: (r) => r.id,
      Cell: ({ row }) => <Typography sx={{ fontWeight: 800, color: moduleColors.primary, fontSize: 13, fontFamily: '"Poppins", sans-serif' }}>{row.original.id}</Typography>
    },
    {
      id: 'caseId', header: 'CASE ID', size: 100,
      accessorFn: (r) => r.caseId,
      Cell: ({ row }) => (
        <Typography 
          onClick={() => navigate(`/credit-manager/cases/${row.original.caseId}`)}
          sx={{ fontWeight: 700, color: '#334155', fontSize: 12, textDecoration: 'underline', cursor: 'pointer', '&:hover': { color: moduleColors.primary } }}
        >
          {row.original.caseId}
        </Typography>
      )
    },
    { id: 'customer', header: 'CUSTOMER', size: 130, accessorFn: (r) => r.customer, Cell: ({ row }) => <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{row.original.customer}</Typography> },
    { id: 'type', header: 'TYPE', size: 130, accessorFn: (r) => r.type, Cell: ({ row }) => <Typography sx={{ fontSize: 12, color: '#475569' }}>{row.original.type}</Typography> },
    {
      id: 'priority', header: 'PRIORITY', size: 90,
      accessorFn: (r) => r.priority,
      Cell: ({ row }) => {
        const p = row.original.priority;
        const color = p === 'High' ? '#ef4444' : p === 'Medium' ? '#f59e0b' : '#3b82f6';
        return <Typography sx={{ fontSize: 12, fontWeight: 700, color }}>{p}</Typography>;
      }
    },
    {
      id: 'status', header: 'STATUS', size: 120,
      accessorFn: (r) => r.status,
      Cell: ({ row }) => {
        const s = row.original.status;
        let bg = '#f1f5f9', c = '#64748b';
        if (s === 'Open') { bg = '#dbeafe'; c = '#2563eb'; }
        if (s === 'Overdue') { bg = '#fee2e2'; c = '#dc2626'; }
        if (s === 'Responded') { bg = '#fef3c7'; c = '#d97706'; }
        if (s === 'Escalated') { bg = '#fce7f3'; c = '#db2777'; }
        if (s === 'Resolved') { bg = '#d1fae5'; c = '#059669'; }
        return <Chip label={s} size="small" sx={{ bgcolor: bg, color: c, fontWeight: 700, fontSize: '0.65rem', borderRadius: 1 }} />;
      }
    },
    {
      id: 'dates', header: 'TIMELINE', size: 120,
      Cell: ({ row }) => (
        <Box>
          <Typography sx={{ fontSize: 11, color: '#64748b' }}>Created: {row.original.created}</Typography>
          <Typography sx={{ fontSize: 11, fontWeight: 700, color: row.original.status === 'Overdue' ? '#dc2626' : '#334155' }}>Due: {row.original.due}</Typography>
        </Box>
      )
    },
    {
      id: 'files', header: 'FILES', size: 120,
      Cell: ({ row }) => <FileIcons files={row.original.files} />
    },
    {
      id: 'actions', header: 'ACTIONS', size: 180,
      enableSorting: false, enableColumnFilter: false,
      Cell: ({ row }) => {
        const q = row.original;
        return (
          <Stack direction="row" spacing={0.5}>
            <Tooltip title="View Details"><IconButton size="small" sx={{ color: moduleColors.primary }} onClick={() => navigate(`/credit-manager/queries/${q.id}`)}><Visibility sx={{ fontSize: 18 }} /></IconButton></Tooltip>
            <Tooltip title="View Thread"><IconButton size="small" sx={{ color: '#3B82F6' }} onClick={() => setThreadDrawer({ open: true, query: q })}><QuestionAnswer sx={{ fontSize: 18 }} /></IconButton></Tooltip>
            {q.status !== 'Resolved' && <Tooltip title="Reply"><IconButton size="small" sx={{ color: '#059669' }} onClick={() => handleAction('reply', q)}><Reply sx={{ fontSize: 18 }} /></IconButton></Tooltip>}
            {q.status !== 'Resolved' && <Tooltip title="Attach File"><IconButton size="small" sx={{ color: '#64748b' }} onClick={() => handleAction('attach', q)}><AttachFile sx={{ fontSize: 18 }} /></IconButton></Tooltip>}
            {q.status !== 'Resolved' && <Tooltip title="Escalate"><IconButton size="small" sx={{ color: '#ef4444' }} onClick={() => handleAction('escalate', q)}><WarningAmber sx={{ fontSize: 18 }} /></IconButton></Tooltip>}
            {q.status !== 'Resolved' && <Tooltip title="Mark Resolved"><IconButton size="small" sx={{ color: '#10b981' }} onClick={() => handleAction('resolve', q)}><CheckCircle sx={{ fontSize: 18 }} /></IconButton></Tooltip>}
          </Stack>
        );
      }
    }
  ], [moduleColors, navigate]);

  const table = useMaterialReactTable({
    columns,
    data: filteredQueries,
    getRowId: (row) => row.id,
    enableRowSelection: true,
    enableColumnFilters: true,
    enablePagination: true,
    enableGlobalFilter: true,
    initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 15 } },
    muiTableContainerProps: { sx: { height: 'calc(100vh - 280px)' } },
    muiTablePaperProps: { elevation: 0, sx: { borderRadius: 0, border: 'none' } },
    muiTableHeadCellProps: {
        sx: {
            bgcolor: '#f8fafc', color: '#475569', fontFamily: '"Poppins", sans-serif',
            fontSize: '11px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', textTransform: 'uppercase'
        }
    },
    muiTableBodyCellProps: { sx: { fontSize: '13px', fontFamily: '"Poppins", sans-serif' } },
  });

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
      <SuperAdminPageHeader
        title={`${moduleDisplayName} Queries`}
        subtitle="Manage and track active queries, clarifications, and document requests across all modules"
        icon={<LiveHelp />}
        breadcrumbs={[{ label: 'Credit Manager' }, { label: 'Queries' }]}
      />

      <Box sx={{ mx: 3, mt: 3, bgcolor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, v) => setActiveTab(v)}
          sx={{ px: 2, borderBottom: '1px solid #e2e8f0', '& .MuiTab-root': { textTransform: 'none', fontWeight: 700, fontFamily: '"Poppins", sans-serif' }, '& .Mui-selected': { color: moduleColors.primary }, '& .MuiTabs-indicator': { bgcolor: moduleColors.primary } }}
        >
          {['All', 'Open', 'Responded', 'Escalated', 'Resolved', 'Overdue'].map(t => (
            <Tab key={t} label={t} value={t} />
          ))}
        </Tabs>
        <MaterialReactTable table={table} />
      </Box>

      {/* Removed old Reply Dialog */}

      {/* Escalate Dialog */}
      {escalateDialog && (
        <Dialog open onClose={() => setEscalateDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, color: '#ef4444', fontFamily: '"Poppins", sans-serif' }}>Escalate Query {escalateDialog.id}</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <TextField select label="Escalate To" value={escTo} onChange={e => setEscTo(e.target.value)} size="small" fullWidth>
                <MenuItem value="Bank Manager">Bank Manager</MenuItem>
                <MenuItem value="COE">COE</MenuItem>
                <MenuItem value="Senior Agency Manager">Senior Agency Manager</MenuItem>
              </TextField>
              <TextField select label="Reason" value={escReason} onChange={e => setEscReason(e.target.value)} size="small" fullWidth>
                <MenuItem value="No response from agent">No response from agent</MenuItem>
                <MenuItem value="Customer document missing">Customer document missing</MenuItem>
                <MenuItem value="Bank clarification required">Bank clarification required</MenuItem>
                <MenuItem value="Case blocked">Case blocked</MenuItem>
                <MenuItem value="SLA at risk">SLA at risk</MenuItem>
                <MenuItem value="Fraud / risk concern">Fraud / risk concern</MenuItem>
              </TextField>
              <TextField 
                label="Remarks" 
                multiline rows={3} 
                value={escRemarks} 
                onChange={e => setEscRemarks(e.target.value)} 
                fullWidth 
                placeholder="Provide context for escalation..."
              />
              <Button variant="outlined" startIcon={<AttachFile />} sx={{ width: 'fit-content', textTransform: 'none' }}>
                Attach Supporting Files
              </Button>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2, px: 3 }}>
            <Button onClick={() => setEscalateDialog(null)} variant="outlined" sx={{ borderRadius: '8px', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => setEscalateDialog(null)} variant="contained" sx={{ bgcolor: '#ef4444', color: '#fff', borderRadius: '8px', fontWeight: 700, boxShadow: 'none', '&:hover': { bgcolor: '#dc2626' } }}>Escalate Query</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Attach File Dialog */}
      {attachDialog && (
        <Dialog open onClose={() => setAttachDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontFamily: '"Poppins", sans-serif', color: '#1e293b' }}>Attach Files to {attachDialog.id}</DialogTitle>
          <DialogContent dividers>
            <Box sx={{ border: '2px dashed #cbd5e1', borderRadius: '12px', p: 4, textAlign: 'center', bgcolor: '#f8fafc', cursor: 'pointer', '&:hover': { bgcolor: '#f1f5f9' } }}>
              <CloudUpload sx={{ fontSize: 48, color: '#94a3b8', mb: 1 }} />
              <Typography variant="body2" fontWeight={600} sx={{ color: '#475569' }}>Click or drag files to upload</Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>Supports PDF, JPG, PNG, DOC (Max 5MB)</Typography>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 2, px: 3 }}>
            <Button onClick={() => setAttachDialog(null)} variant="outlined" sx={{ borderRadius: '8px', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => setAttachDialog(null)} variant="contained" sx={{ bgcolor: moduleColors.primary, color: '#fff', borderRadius: '8px', fontWeight: 700, boxShadow: 'none' }}>Upload Files</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Resolve Dialog */}
      {resolveDialog && (
        <Dialog open onClose={() => setResolveDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontFamily: '"Poppins", sans-serif', color: '#059669' }}>Mark {resolveDialog.id} as Resolved</DialogTitle>
          <DialogContent>
            <Alert severity="success" sx={{ borderRadius: '8px', fontSize: 13, fontFamily: '"Poppins",sans-serif' }}>
              Are you sure you want to resolve this query? The originator will be notified.
            </Alert>
          </DialogContent>
          <DialogActions sx={{ p: 2, px: 3 }}>
            <Button onClick={() => setResolveDialog(null)} variant="outlined" sx={{ borderRadius: '8px', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => setResolveDialog(null)} variant="contained" sx={{ bgcolor: '#059669', color: '#fff', borderRadius: '8px', fontWeight: 700, boxShadow: 'none', '&:hover': { bgcolor: '#047857' } }}>Confirm Resolve</Button>
          </DialogActions>
        </Dialog>
      )}

      <DecisionThread open={threadDrawer.open} onClose={() => setThreadDrawer({ open: false, query: null })} caseId={threadDrawer.query?.id} />
    </Box>
  );
}
