import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Chip, IconButton, Stack, Tooltip, Paper, Checkbox,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Alert, Snackbar, MenuItem, Drawer, Avatar, Divider
} from '@mui/material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import UndoIcon from '@mui/icons-material/Undo';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import SearchIcon from '@mui/icons-material/Search';
import ForumIcon from '@mui/icons-material/Forum';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import { generateMockCases, STATUS_META, PRIORITY_META, getTATRemaining } from './caseModuleData';

const P = '#0d4689';

const MOCK_AGENTS = [
  { id: 'AGT-001', name: 'Ravi Kumar', agency: 'Field Verify Solutions', activeCases: 12, available: true },
  { id: 'AGT-002', name: 'Priya Singh', agency: 'Metro Field Agency', activeCases: 8, available: true },
  { id: 'AGT-003', name: 'Amit Sharma', agency: 'Rapid FI Agency', activeCases: 20, available: false },
  { id: 'AGT-004', name: 'Sneha Patil', agency: 'Legal Verify Pro', activeCases: 5, available: true },
  { id: 'AGT-005', name: 'Karan Mehta', agency: 'Urban Investigators', activeCases: 15, available: true },
  { id: 'AGT-006', name: 'Anita Desai', agency: 'Field Verify Solutions', activeCases: 3, available: true },
];

export default function ModuleCasesList({ module, routeBase }) {
  const navigate = useNavigate();
  const data = useMemo(() => generateMockCases(module), [module]);

  const [approveDialog, setApproveDialog] = useState(null);
  const [reworkDialog, setReworkDialog] = useState(null);
  const [escalateDialog, setEscalateDialog] = useState(null);
  const [assignDialogCases, setAssignDialogCases] = useState(null);
  const [queryDrawer, setQueryDrawer] = useState(null);
  const [toast, setToast] = useState('');

  // Assign dialog state
  const [agentSearch, setAgentSearch] = useState('');
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [assignRemarks, setAssignRemarks] = useState('');

  const columns = useMemo(() => [
    {
      id: 'id', accessorKey: 'id', header: 'CASE ID', size: 130,
      Cell: ({ row }) => (
        <Typography sx={{ fontWeight: 700, fontSize: 12, color: P, fontFamily: '"Poppins",sans-serif', cursor: 'pointer' }}
          onClick={() => navigate(`${routeBase}/${row.original.id}`)}>
          {row.original.id}
        </Typography>
      )
    },
    {
      id: 'borrowerName', accessorKey: 'borrowerName', header: 'BORROWER', size: 150,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{row.original.borrowerName}</Typography>
    },
    {
      id: 'loanType', accessorKey: 'loanType', header: 'LOAN TYPE', size: 130,
      filterVariant: 'select',
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.loanType}</Typography>
    },
    {
      id: 'bank', accessorKey: 'bank', header: 'BANK', size: 120,
      filterVariant: 'select',
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.bank}</Typography>
    },
    {
      id: 'agencyName', accessorKey: 'agencyName', header: 'AGENCY', size: 160,
      filterVariant: 'select',
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.agencyName}</Typography>
    },
    {
      id: 'assignedTo', accessorKey: 'assignedTo', header: 'ASSIGNED TO', size: 120,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.assignedTo}</Typography>
    },
    {
      id: 'amount', accessorKey: 'amount', header: 'AMOUNT', size: 110,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#059669' }}>₹{(row.original.amount / 100000).toFixed(1)}L</Typography>
    },
    {
      id: 'priority', accessorKey: 'priority', header: 'PRIORITY', size: 100,
      filterVariant: 'select',
      Cell: ({ row }) => {
        const m = PRIORITY_META[row.original.priority] || { bg: '#f1f5f9', color: '#64748b' };
        return <Chip label={row.original.priority} size="small" sx={{ bgcolor: m.bg, color: m.color, fontWeight: 700, fontFamily: '"Poppins",sans-serif', fontSize: 11 }} />;
      }
    },
    {
      id: 'status', accessorKey: 'status', header: 'STATUS', size: 130,
      filterVariant: 'select',
      Cell: ({ row }) => {
        const isOverdue = new Date(row.original.tatDueAt) < new Date() && row.original.status !== 'Completed';
        const s = isOverdue ? 'Overdue' : row.original.status;
        const m = STATUS_META[s] || { bg: '#f1f5f9', color: '#64748b' };
        return <Chip label={s} size="small" sx={{ bgcolor: m.bg, color: m.color, fontWeight: 700, fontFamily: '"Poppins",sans-serif', fontSize: 11 }} />;
      }
    },
    {
      id: 'tatDueAt', accessorKey: 'tatDueAt', header: 'TAT', size: 110,
      Cell: ({ row }) => {
        const tat = getTATRemaining(row.original.tatDueAt);
        return <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', fontWeight: 700, color: tat.color }}>{tat.text}</Typography>;
      }
    },
    {
      id: 'updatedAt', accessorKey: 'updatedAt', header: 'LAST UPDATED', size: 120,
      Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', color: '#64748b' }}>{new Date(row.original.updatedAt).toLocaleDateString()}</Typography>
    },
    {
      id: 'actions', accessorKey: 'actions', header: 'ACTIONS', size: 170,
      enableSorting: false, enableColumnFilter: false,
      Cell: ({ row }) => (
        <Stack direction="row" spacing={0.5} alignItems="center" onClick={e => e.stopPropagation()}>
          <Tooltip title="View Details">
            <IconButton size="small" sx={{ color: P }} onClick={() => navigate(`${routeBase}/${row.original.id}`)}>
              <VisibilityIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Query Thread">
            <IconButton size="small" sx={{ color: '#0284c7' }} onClick={() => setQueryDrawer(row.original)}>
              <ForumIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          {row.original.status !== 'Completed' && (
            <Tooltip title="Approve / Pass QC">
              <IconButton size="small" sx={{ color: '#059669' }} onClick={() => setApproveDialog(row.original)}>
                <CheckCircleIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
          {row.original.status !== 'Completed' && (
            <Tooltip title="Return for Rework">
              <IconButton size="small" sx={{ color: '#EA580C' }} onClick={() => setReworkDialog(row.original)}>
                <UndoIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
          {row.original.status !== 'Completed' && (
            <Tooltip title="Escalate">
              <IconButton size="small" sx={{ color: '#ef4444' }} onClick={() => setEscalateDialog(row.original)}>
                <WarningAmberIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
      )
    }
  ], [navigate, routeBase]);

  const table = useMaterialReactTable({
    columns, data,
    getRowId: r => r.id,
    enableRowSelection: true, enableColumnFilters: true, enablePagination: true,
    enableGlobalFilter: true, enableHiding: true, enableDensityToggle: false,
    enableFullScreenToggle: false, enableColumnActions: false, enableStickyHeader: true,
    layoutMode: 'grid',
    renderTopToolbarCustomActions: ({ table }) => {
      const selected = table.getSelectedRowModel().flatRows.map(r => r.original);
      return (
        <Stack direction="row" spacing={1}>
          <Tooltip title="Export">
            <IconButton sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: P }}>
              <FileDownloadIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title={selected.length > 0 ? `Assign ${selected.length} Case(s)` : "Assign Case(s)"}>
            <IconButton 
              onClick={() => {
                if (selected.length === 0) {
                  setToast('Please select at least one case to assign.');
                  return;
                }
                setAssignDialogCases(selected); 
                setSelectedAgents([]); 
                setAgentSearch(''); 
                setAssignRemarks(''); 
              }}
              sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#7C3AED' }}
            >
              <AssignmentIndIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Tooltip>
        </Stack>
      );
    },
    initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 15 }, showColumnFilters: false },
    muiTableContainerProps: { sx: { height: 'calc(100vh - 320px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } },
    muiTablePaperProps: { elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } },
    muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } },
    muiTableHeadCellProps: { sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } },
    muiTableBodyCellProps: { sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } },
    muiTableBodyRowProps: { sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' } } },
  });

  return (
    <Box sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden', mx: 3, mt: 2 }}>
      <MaterialReactTable table={table} />

      {/* Assign Dialog */}
      <Dialog open={!!assignDialogCases} onClose={() => setAssignDialogCases(null)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#7C3AED', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0', pb: 2 }}>
          Assign Case(s)
        </DialogTitle>
        <DialogContent sx={{ p: 3, pt: 3 }}>
          <Alert severity="info" sx={{ borderRadius: '8px', mb: 2.5, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
            Assigning <b>{assignDialogCases?.length}</b> selected case(s).
            You can assign to a single agent or multiple agents.
          </Alert>

          {/* Search */}
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2, bgcolor: '#f8fafc', borderRadius: 2, px: 2, py: 1, border: '1px solid #e2e8f0' }}>
            <SearchIcon sx={{ fontSize: 18, color: '#94a3b8' }} />
            <TextField
              variant="standard" fullWidth placeholder="Search agent by name or agency..."
              value={agentSearch}
              onChange={e => setAgentSearch(e.target.value)}
              InputProps={{ disableUnderline: true, sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
            />
          </Stack>

          {/* Selected summary */}
          {selectedAgents.length > 0 && (
            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }}>
              <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#7C3AED', fontFamily: '"Poppins",sans-serif', mt: 0.5 }}>{selectedAgents.length} selected:</Typography>
              {selectedAgents.map(id => {
                const ag = MOCK_AGENTS.find(a => a.id === id);
                return <Chip key={id} label={ag?.name} size="small" onDelete={() => setSelectedAgents(prev => prev.filter(a => a !== id))} sx={{ bgcolor: '#F5F3FF', color: '#7C3AED', fontFamily: '"Poppins",sans-serif', fontSize: 11, fontWeight: 700 }} />;
              })}
            </Stack>
          )}

          {/* Agent list */}
          <Stack spacing={1.5} sx={{ maxHeight: 320, overflowY: 'auto', pr: 0.5 }}>
            {MOCK_AGENTS.filter(a =>
              a.name.toLowerCase().includes(agentSearch.toLowerCase()) ||
              a.agency.toLowerCase().includes(agentSearch.toLowerCase())
            ).map(agent => {
              const isSelected = selectedAgents.includes(agent.id);
              return (
                <Paper
                  key={agent.id}
                  elevation={0}
                  onClick={() => setSelectedAgents(prev => isSelected ? prev.filter(id => id !== agent.id) : [...prev, agent.id])}
                  sx={{
                    p: 2, border: `2px solid ${isSelected ? '#7C3AED' : '#e2e8f0'}`, borderRadius: 2,
                    bgcolor: isSelected ? '#F5F3FF' : '#fff', cursor: 'pointer',
                    transition: 'all 0.15s', '&:hover': { borderColor: '#7C3AED', bgcolor: '#faf5ff' }
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Checkbox
                        checked={isSelected}
                        size="small"
                        sx={{ p: 0, color: '#7C3AED', '&.Mui-checked': { color: '#7C3AED' } }}
                        onClick={e => e.stopPropagation()}
                        onChange={() => setSelectedAgents(prev => isSelected ? prev.filter(id => id !== agent.id) : [...prev, agent.id])}
                      />
                      <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: isSelected ? '#7C3AED' : '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography sx={{ fontSize: 13, fontWeight: 800, color: isSelected ? '#fff' : '#4338ca', fontFamily: '"Poppins",sans-serif' }}>
                          {agent.name[0]}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>{agent.name}</Typography>
                        <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{agent.agency}</Typography>
                      </Box>
                    </Stack>
                    <Stack alignItems="flex-end" spacing={0.5}>
                      <Chip
                        label={agent.available ? 'Available' : 'Busy'}
                        size="small"
                        sx={{ fontSize: 10, fontWeight: 700, bgcolor: agent.available ? '#D1FAE5' : '#FEE2E2', color: agent.available ? '#059669' : '#DC2626', fontFamily: '"Poppins",sans-serif' }}
                      />
                      <Typography sx={{ fontSize: 11, color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>{agent.activeCases} active cases</Typography>
                    </Stack>
                  </Stack>
                </Paper>
              );
            })}
          </Stack>

          <TextField
            sx={{ mt: 2.5 }} fullWidth size="small" label="Assignment Remarks (optional)" multiline rows={2}
            value={assignRemarks} onChange={e => setAssignRemarks(e.target.value)}
            InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
            InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0, borderTop: '1px solid #e2e8f0' }}>
          <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif', flex: 1, pl: 1 }}>
            {selectedAgents.length === 0 ? 'Select at least 1 agent' : `${selectedAgents.length} agent(s) selected`}
          </Typography>
          <Button onClick={() => setAssignDialogCases(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button
            disabled={selectedAgents.length === 0}
            onClick={() => { setToast(`${assignDialogCases?.length} case(s) assigned to ${selectedAgents.length} agent(s)`); setAssignDialogCases(null); }}
            variant="contained"
            sx={{ bgcolor: '#7C3AED', textTransform: 'none', fontWeight: 700, borderRadius: 2, '&:hover': { bgcolor: '#6D28D9' }, '&:disabled': { bgcolor: '#e2e8f0' } }}
          >
            Assign Now
          </Button>
        </DialogActions>
      </Dialog>

      {/* Approve Dialog */}
      <Dialog open={!!approveDialog} onClose={() => setApproveDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#059669', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Approve / Pass QC</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 3 }}>
          <Alert severity="success" sx={{ borderRadius: '8px', mb: 2, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
            Approving case <b>{approveDialog?.id}</b> for <b>{approveDialog?.borrowerName}</b>
          </Alert>
          <TextField label="Approval Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setApproveDialog(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setToast(`Case ${approveDialog?.id} Approved`); setApproveDialog(null); }} variant="contained" sx={{ bgcolor: '#059669', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Confirm Approval</Button>
        </DialogActions>
      </Dialog>

      {/* Rework Dialog */}
      <Dialog open={!!reworkDialog} onClose={() => setReworkDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#EA580C', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Return for Rework</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 3 }}>
          <Alert severity="warning" sx={{ borderRadius: '8px', mb: 2, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
            Returning case <b>{reworkDialog?.id}</b> to agency for rework.
          </Alert>
          <Stack spacing={2}>
            <TextField select label="Rework Reason" size="small" defaultValue="" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Incomplete Report', 'Missing Documents', 'Incorrect Findings', 'Photo Quality Issues', 'Address Mismatch', 'Other'].map(r => (
                <MenuItem key={r} value={r} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{r}</MenuItem>
              ))}
            </TextField>
            <TextField label="Remarks for Agent" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setReworkDialog(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setToast(`Case ${reworkDialog?.id} returned for rework`); setReworkDialog(null); }} variant="contained" sx={{ bgcolor: '#EA580C', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Send for Rework</Button>
        </DialogActions>
      </Dialog>

      {/* Escalate Dialog */}
      <Dialog open={!!escalateDialog} onClose={() => setEscalateDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#ef4444', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Escalate Case</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 3 }}>
          <Alert severity="error" sx={{ borderRadius: '8px', mb: 2, fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
            Escalating case <b>{escalateDialog?.id}</b>
          </Alert>
          <Stack spacing={2}>
            <TextField select label="Escalate To" size="small" defaultValue="Bank Admin" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Bank Admin', 'COE', 'Senior Agency Manager', 'Zonal Manager'].map(r => (
                <MenuItem key={r} value={r} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{r}</MenuItem>
              ))}
            </TextField>
            <TextField select label="Escalation Reason" size="small" defaultValue="" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['SLA Breach', 'Fraud Suspected', 'Agent Unresponsive', 'Customer Complaint', 'Document Fraud'].map(r => (
                <MenuItem key={r} value={r} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{r}</MenuItem>
              ))}
            </TextField>
            <TextField label="Escalation Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setEscalateDialog(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setToast(`Case ${escalateDialog?.id} escalated`); setEscalateDialog(null); }} variant="contained" sx={{ bgcolor: '#ef4444', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Escalate</Button>
        </DialogActions>
      </Dialog>

      {/* Query Drawer */}
      <Drawer anchor="right" open={!!queryDrawer} onClose={() => setQueryDrawer(null)} PaperProps={{ sx: { width: { xs: '100%', sm: 400 } } }}>
        <Box sx={{ p: 2, borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', color: '#1e293b' }}>
            Query Thread — {queryDrawer?.id}
          </Typography>
          <IconButton size="small" onClick={() => setQueryDrawer(null)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box sx={{ flex: 1, overflowY: 'auto', p: 2, bgcolor: '#f8fafc' }}>
          <Stack spacing={2}>
            {/* Mock Chat Messages */}
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: '#e2e8f0', color: '#475569', fontSize: 13, fontWeight: 700 }}>AM</Avatar>
              <Box>
                <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, bgcolor: '#fff', border: '1px solid #e2e8f0' }}>
                  <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', color: '#1e293b' }}>
                    The uploaded property document is blurry. Please re-upload a clear copy.
                  </Typography>
                </Paper>
                <Typography sx={{ fontSize: 10, color: '#94a3b8', mt: 0.5, ml: 1, fontFamily: '"Poppins",sans-serif' }}>
                  Agency Manager • 2 hours ago
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5, flexDirection: 'row-reverse' }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: `${P}20`, color: P, fontSize: 13, fontWeight: 700 }}>ME</Avatar>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, bgcolor: P, color: '#fff' }}>
                  <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>
                    I have asked the field agent to re-visit and upload it by today evening.
                  </Typography>
                </Paper>
                <Typography sx={{ fontSize: 10, color: '#94a3b8', mt: 0.5, mr: 1, fontFamily: '"Poppins",sans-serif' }}>
                  You • Just now
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
        <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0', bgcolor: '#fff' }}>
          <Stack direction="row" spacing={1}>
            <TextField
              size="small"
              fullWidth
              placeholder="Type your message..."
              InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
            />
            <Button variant="contained" sx={{ bgcolor: P, minWidth: 40, px: 0 }}>
              <SendIcon sx={{ fontSize: 18 }} />
            </Button>
          </Stack>
        </Box>
      </Drawer>

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
