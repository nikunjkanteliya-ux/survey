import React, { useState, useMemo } from 'react';
import { 
  Box, Container, Typography, Paper, Tabs, Tab, 
  IconButton, Tooltip, Chip, Stack, Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField,
  Drawer, Avatar, FormControl, InputLabel, Select, MenuItem, Menu
} from '@mui/material';
import { 
  Visibility, Reply, AttachFile, CheckCircle, QuestionAnswer, ListAlt, 
  FileDownload, AddComment, Description, MoreVert
} from '@mui/icons-material';
import { 
  MaterialReactTable, 
  useMaterialReactTable,
  MRT_ToggleFiltersButton,
  MRT_ShowHideColumnsButton
} from 'material-react-table';
import { useNavigate } from 'react-router-dom';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import toast from 'react-hot-toast';

import { mockCases } from '../../../los/mockCases';
import { listQueries, QueryStatus } from '../../../los/queries';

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

export default function AgentQueriesPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  
  const user = getSafeUser();
  const agentName = user.name || 'Rajesh Kumar';
  const role = user.roleKey || 'FI Agent';

  // Dialog States
  const [replyDialog, setReplyDialog] = useState({ open: false, query: null });
  const [threadDrawer, setThreadDrawer] = useState({ open: false, query: null });
  const [attachDialog, setAttachDialog] = useState({ open: false, query: null });
  const [resolveDialog, setResolveDialog] = useState({ open: false, query: null });
  const [raiseDialog, setRaiseDialog] = useState({ open: false, caseId: '' });
  const [raiseQueryType, setRaiseQueryType] = useState('');
  const [otherQueryType, setOtherQueryType] = useState('');

  // Anchor for "More" menu on rows
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [menuQuery, setMenuQuery] = useState(null);

  const myCases = useMemo(() => mockCases.filter(c => ['FI', 'Valuation', 'Legal', 'PD', 'FCU'].includes(c.module)), []);
  const myCaseIds = useMemo(() => new Set(myCases.map(c => c.id)), [myCases]);
  const [allQueries, setAllQueries] = useState(() => listQueries().filter(q => myCaseIds.has(q.caseId)));

  const filteredQueries = useMemo(() => {
    if (activeTab === 'All') return allQueries;
    if (activeTab === 'Open') return allQueries.filter(q => q.status === QueryStatus.OPEN);
    if (activeTab === 'Responded') return allQueries.filter(q => q.status === QueryStatus.RESPONDED);
    if (activeTab === 'Resolved') return allQueries.filter(q => q.status === QueryStatus.RESOLVED);
    if (activeTab === 'Overdue') {
      const now = new Date();
      return allQueries.filter(q => q.status !== QueryStatus.RESOLVED && new Date(q.createdAt) < new Date(now.getTime() - 48*60*60*1000));
    }
    if (activeTab === 'Escalated') return [];
    return allQueries;
  }, [allQueries, activeTab]);

  const tabs = ['All', 'Open', 'Responded', 'Resolved', 'Overdue', 'Escalated'];

  const getStatusColor = (status) => {
    if (status === QueryStatus.OPEN) return { bgcolor: '#FEE2E2', color: '#991B1B' };
    if (status === QueryStatus.RESPONDED) return { bgcolor: '#DBEAFE', color: '#1E40AF' };
    if (status === QueryStatus.RESOLVED) return { bgcolor: '#D1FAE5', color: '#065F46' };
    return { bgcolor: '#F3F4F6', color: '#374151' };
  };

  const handleMenuClick = (event, query) => {
    setMenuAnchor(event.currentTarget);
    setMenuQuery(query);
  };
  const handleMenuClose = () => {
    setMenuAnchor(null);
    setMenuQuery(null);
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Query ID',
        size: 100,
        Cell: ({ cell }) => <Typography variant="subtitle2" color="#0d4689" fontWeight={700}>{cell.getValue()}</Typography>,
      },
      {
        accessorKey: 'caseId',
        header: 'Case ID',
        size: 110,
        Cell: ({ cell }) => <Typography variant="body2" fontWeight={600}>{cell.getValue()}</Typography>,
      },
      {
        id: 'customer',
        header: 'Customer / Module',
        accessorFn: (row) => {
          const c = myCases.find(x => x.id === row.caseId);
          return `${c?.borrowerName || 'N/A'} - ${c?.module || 'N/A'}`;
        },
        Cell: ({ row }) => {
          const c = myCases.find(x => x.id === row.original.caseId);
          return (
            <Box>
              <Typography variant="body2" fontWeight={600}>{c?.borrowerName || 'N/A'}</Typography>
              <Typography variant="caption" color="text.secondary">{c?.module || 'N/A'}</Typography>
            </Box>
          );
        },
      },
      {
        id: 'raisedBy',
        header: 'Raised By / To',
        accessorFn: (row) => `${row.author} ${row.to}`,
        Cell: ({ row }) => (
          <Box>
            <Typography variant="body2">{row.original.author}</Typography>
            <Typography variant="caption" color="text.secondary">→ {row.original.to}</Typography>
          </Box>
        ),
      },
      {
        id: 'priority',
        header: 'Priority',
        accessorFn: (row) => {
          return (new Date(row.createdAt) < new Date(new Date().getTime() - 48*60*60*1000) && row.status !== QueryStatus.RESOLVED) ? 'Urgent' : 'High';
        },
        Cell: ({ row }) => {
          const isOverdue = new Date(row.original.createdAt) < new Date(new Date().getTime() - 48*60*60*1000) && row.original.status !== QueryStatus.RESOLVED;
          return <Chip label={isOverdue ? "Urgent" : "High"} size="small" color={isOverdue ? "error" : "warning"} sx={{ height: 22, fontSize: '0.65rem', fontWeight: 700 }} />;
        }
      },
      {
        accessorKey: 'status',
        header: 'Status',
        Cell: ({ cell }) => (
          <Chip label={cell.getValue()} size="small" sx={{ ...getStatusColor(cell.getValue()), height: 24, fontSize: '0.7rem', fontWeight: 700 }} />
        ),
      },
      {
        id: 'dueDate',
        header: 'Due Date',
        accessorFn: (row) => new Date(new Date(row.createdAt).getTime() + 48*60*60*1000).toISOString(),
        Cell: ({ row }) => {
          const query = row.original;
          const isOverdue = new Date(query.createdAt) < new Date(new Date().getTime() - 48*60*60*1000) && query.status !== QueryStatus.RESOLVED;
          return (
            <Box>
              <Typography variant="body2" color={isOverdue ? 'error.main' : 'text.primary'} fontWeight={isOverdue ? 700 : 400}>
                {new Date(new Date(query.createdAt).getTime() + 48*60*60*1000).toLocaleDateString()}
              </Typography>
              {isOverdue && <Typography variant="caption" color="error.main" sx={{ display: 'block', fontWeight: 700 }}>OVERDUE</Typography>}
            </Box>
          );
        },
      }
    ],
    [myCases]
  );

  const table = useMaterialReactTable({
    columns,
    data: filteredQueries,
    enableColumnFilterModes: true,
    enableColumnOrdering: false,
    enableColumnPinning: false,
    enableRowSelection: true,
    enableStickyHeader: true,
    enableDensityToggle: false,
    enableFacetedValues: true,
    enableColumnFilters: true,
    enableFullScreenToggle: false,
    enableColumnActions: false,
    enableGlobalFilter: false,
    enableColumnResizing: false,
    enableRowActions: true,
    positionActionsColumn: 'last',
    layoutMode: 'grid',
    defaultColumn: {
      minSize: 60,
      maxSize: 200,
      size: 100,
    },
    enablePagination: false,
    initialState: {
      density: 'compact',
      showColumnFilters: false,
      showGlobalFilter: false,
    },
    muiTableContainerProps: {
      sx: {
        height: 'calc(100vh - 220px)',
        maxHeight: 'calc(100vh - 220px)',
        overflowY: 'auto',
        overflowX: 'auto',
        position: 'relative',
        '&::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '&::-webkit-scrollbar-track': {
          background: '#f1f5f9',
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#cbd5e1',
          borderRadius: '4px',
        },
        '&::-webkit-scrollbar-thumb:hover': {
          background: '#94a3b8',
        },
        '& .MuiPopover-root': {
          zIndex: 9999,
        },
        '& .MuiPickersPopper-root': {
          zIndex: 9999,
        },
      }
    },
    muiTableHeadCellProps: {
      sx: {
        bgcolor: '#f8fafc',
        color: '#475569',
        fontFamily: '"Poppins", sans-serif',
        fontSize: '10px',
        fontWeight: 700,
        borderBottom: '2px solid #e2e8f0',
        py: '8px',
        px: '8px',
        textTransform: 'uppercase',
        letterSpacing: '0.3px',
        whiteSpace: 'normal',
        wordWrap: 'break-word',
        lineHeight: 1.3,
      },
    },
    muiTableBodyCellProps: {
      sx: {
        borderBottom: '1px solid #f1f5f9',
        fontFamily: '"Poppins", sans-serif',
        fontSize: '12px',
        py: '8px',
        px: '8px',
      },
    },
    muiTableBodyRowProps: () => ({
      sx: {
        '&:hover': {
          bgcolor: '#f8fafc',
        },
      },
    }),
    renderToolbarInternalActions: ({ table }) => (
      <>
        <MRT_ToggleFiltersButton table={table} />
        <MRT_ShowHideColumnsButton table={table} />
      </>
    ),
    renderTopToolbarCustomActions: () => (
      <Stack direction="row" spacing={1}>
        <Tooltip title="Export List">
          <IconButton sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689' }}>
            <FileDownload sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
        <Tooltip title="Raise Query">
          <IconButton 
            onClick={() => setRaiseDialog({ open: true, caseId: '' })} 
            sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689', bgcolor: 'white' }}
          >
            <AddComment sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
      </Stack>
    ),
    muiTopToolbarProps: {
      sx: {
        bgcolor: 'white',
        borderBottom: '1px solid #e2e8f0',
        minHeight: '48px',
        p: '8px 16px',
      },
    },
    muiBottomToolbarProps: {
      sx: {
        display: 'none',
      },
    },
    muiTablePaperProps: {
      sx: {
        boxShadow: 'none',
        border: 'none',
        borderRadius: '0px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      },
    },
    renderRowActions: ({ row }) => {
      const query = row.original;
      const isResolved = query.status === QueryStatus.RESOLVED;
      return (
        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
          <Tooltip title="View Case">
            <IconButton size="small" onClick={() => navigate(`/fi/tasks/${query.caseId}`)} sx={{ color: '#0d4689' }}>
              <Visibility fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="View Thread">
            <IconButton size="small" onClick={() => setThreadDrawer({ open: true, query })} sx={{ color: '#3B82F6' }}>
              <QuestionAnswer fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Reply">
            <span>
              <IconButton size="small" disabled={isResolved} onClick={() => setReplyDialog({ open: true, query })} sx={{ color: isResolved ? '#D1D5DB' : '#8B5CF6' }}>
                <Reply fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Attach Document">
            <span>
              <IconButton size="small" disabled={isResolved} onClick={() => setAttachDialog({ open: true, query })} sx={{ color: isResolved ? '#D1D5DB' : '#10B981' }}>
                <AttachFile fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <IconButton size="small" onClick={(e) => handleMenuClick(e, query)}>
            <MoreVert fontSize="small" />
          </IconButton>
        </Stack>
      );
    },
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#EFF1F5', pb: 4 }}>
      <SuperAdminPageHeader 
        title="My Queries"
        subtitle="Manage and respond to queries raised on your cases"
        icon={<ListAlt />}
        breadcrumbs={[
          { label: 'Agent', href: '/fi/dashboard' },
          { label: 'Queries' }
        ]}
      />

      <Container maxWidth="xl" sx={{ mt: 3 }}>
        <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', pr: 2 }}>
            <Tabs 
              value={activeTab} 
              onChange={(e, val) => setActiveTab(val)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ '& .MuiTab-root': { textTransform: 'none', fontWeight: 600 } }}
            >
              {tabs.map(tab => {
                const count = tab === 'All' ? allQueries.length 
                  : tab === 'Open' ? allQueries.filter(q => q.status === QueryStatus.OPEN).length 
                  : tab === 'Responded' ? allQueries.filter(q => q.status === QueryStatus.RESPONDED).length
                  : tab === 'Resolved' ? allQueries.filter(q => q.status === QueryStatus.RESOLVED).length
                  : 0;
                return (
                  <Tab 
                    key={tab} 
                    value={tab} 
                    label={
                      <Stack direction="row" spacing={1} alignItems="center">
                        <span>{tab}</span>
                        {count > 0 && <Chip label={count} size="small" sx={{ height: 20, fontSize: '0.7rem', fontWeight: 700 }} />}
                      </Stack>
                    } 
                  />
                );
              })}
            </Tabs>
          </Box>

          <MaterialReactTable table={table} />
        </Paper>
      </Container>

      {/* Row Actions Menu */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleMenuClose}>
        <MenuItem disabled={menuQuery?.status === QueryStatus.RESOLVED} onClick={() => { setResolveDialog({ open: true, query: menuQuery }); handleMenuClose(); }}>
          <CheckCircle sx={{ fontSize: 18, mr: 1, color: '#10B981' }} /> Mark Resolved
        </MenuItem>
        <MenuItem onClick={() => { setRaiseDialog({ open: true, caseId: menuQuery?.caseId || '' }); handleMenuClose(); }}>
          <AddComment sx={{ fontSize: 18, mr: 1, color: '#0d4689' }} /> Raise Query Here
        </MenuItem>
      </Menu>

      {/* 1. Reply Dialog */}
      <Dialog open={replyDialog.open} onClose={() => setReplyDialog({ open: false, query: null })} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#0d4689', borderBottom: '1px solid #e2e8f0' }}>Reply to Query</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          {replyDialog.query && (
            <Stack spacing={3}>
              <Box sx={{ p: 2, bgcolor: '#F8FAFC', borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary">Original Question by {replyDialog.query.author}</Typography>
                <Typography variant="body2" fontWeight={600} mt={0.5}>{replyDialog.query.thread?.[0]?.message || 'N/A'}</Typography>
              </Box>
              <TextField fullWidth multiline rows={4} label="Reply Message" placeholder="Type your response here..." required />
              <Button variant="outlined" component="label" startIcon={<AttachFile />} sx={{ width: 'fit-content', textTransform: 'none' }}>
                Optional: Attach Files
                <input type="file" multiple accept="image/*,.pdf,.xls,.xlsx" hidden />
              </Button>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0, px: 3, gap: 1 }}>
          <Button onClick={() => setReplyDialog({ open: false, query: null })} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setReplyDialog({ open: false, query: null }); toast.success('Reply submitted!'); }} variant="contained" sx={{ bgcolor: '#0d4689', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Submit Reply</Button>
        </DialogActions>
      </Dialog>

      {/* 2. View Thread Drawer */}
      <Drawer anchor="right" open={threadDrawer.open} onClose={() => setThreadDrawer({ open: false, query: null })} PaperProps={{ sx: { width: { xs: '100%', sm: 450 }, bgcolor: '#F8FAFC' } }}>
        <Box sx={{ p: 3, borderBottom: '1px solid #e2e8f0', bgcolor: 'white' }}>
          <Typography variant="h6" fontWeight={800} color="#0d4689">Query Thread</Typography>
          {threadDrawer.query && <Typography variant="caption" color="text.secondary">Case ID: {threadDrawer.query.caseId} • Status: {threadDrawer.query.status}</Typography>}
        </Box>
        <Box sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>
          <Stack spacing={3}>
            {threadDrawer.query?.thread?.map((msg, idx) => {
              const isMe = msg.authorRole === role;
              return (
                <Box key={idx} sx={{ display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start' }}>
                  <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                    {!isMe && <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem' }}>{msg.author?.[0] || 'U'}</Avatar>}
                    <Typography variant="caption" fontWeight={600} color="text.secondary">{msg.author || 'Unknown'} ({msg.authorRole})</Typography>
                    {isMe && <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem', bgcolor: '#0d4689' }}>{agentName?.[0] || 'A'}</Avatar>}
                  </Stack>
                  <Paper sx={{ p: 2, borderRadius: 2, bgcolor: isMe ? '#0d4689' : 'white', color: isMe ? 'white' : 'text.primary', maxWidth: '85%' }}>
                    <Typography variant="body2">{msg.message}</Typography>
                    {msg.attachment && (
                      <Chip icon={<Description sx={{ color: isMe ? 'white' : 'inherit' }}/>} label={msg.attachment} size="small" sx={{ mt: 1, bgcolor: isMe ? 'rgba(255,255,255,0.2)' : '#F1F5F9', color: isMe ? 'white' : 'inherit' }} />
                    )}
                  </Paper>
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, fontSize: '0.65rem' }}>{new Date(msg.timestamp).toLocaleString()}</Typography>
                </Box>
              );
            })}
          </Stack>
        </Box>
        <Box sx={{ p: 2, bgcolor: 'white', borderTop: '1px solid #e2e8f0' }}>
          <Stack direction="row" spacing={1}>
            <Button fullWidth variant="outlined" startIcon={<AttachFile />} onClick={() => setAttachDialog({ open: true, query: threadDrawer.query })} disabled={threadDrawer.query?.status === QueryStatus.RESOLVED}>Attach</Button>
            <Button fullWidth variant="contained" startIcon={<Reply />} onClick={() => setReplyDialog({ open: true, query: threadDrawer.query })} disabled={threadDrawer.query?.status === QueryStatus.RESOLVED} sx={{ bgcolor: '#0d4689' }}>Reply</Button>
          </Stack>
        </Box>
      </Drawer>

      {/* 3. Attach Document Dialog */}
      <Dialog open={attachDialog.open} onClose={() => setAttachDialog({ open: false, query: null })} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#0d4689', borderBottom: '1px solid #e2e8f0' }}>Attach Document</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={3}>
            <FormControl size="small" fullWidth>
              <InputLabel>Document Type</InputLabel>
              <Select label="Document Type" defaultValue="Other">
                <MenuItem value="Customer Photo">Customer Photo</MenuItem>
                <MenuItem value="Address Proof">Address Proof</MenuItem>
                <MenuItem value="Bank Statement">Bank Statement</MenuItem>
                <MenuItem value="Field Visit Proof">Field Visit Proof</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
            </FormControl>
            <Button variant="outlined" component="label" fullWidth sx={{ py: 4, borderStyle: 'dashed', borderWidth: 2, borderRadius: 2 }}>
              Upload File (PDF, JPG, DOC)
              <input type="file" hidden />
            </Button>
            <TextField fullWidth multiline rows={2} label="Remarks (Optional)" size="small" />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0, px: 3, gap: 1 }}>
          <Button onClick={() => setAttachDialog({ open: false, query: null })} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setAttachDialog({ open: false, query: null }); toast.success('Document Attached!'); }} variant="contained" sx={{ bgcolor: '#0d4689', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Upload</Button>
        </DialogActions>
      </Dialog>

      {/* 4. Mark Resolved Dialog */}
      <Dialog open={resolveDialog.open} onClose={() => setResolveDialog({ open: false, query: null })} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#10B981', borderBottom: '1px solid #e2e8f0' }}>Mark Query as Resolved?</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Typography variant="body2" mb={3}>Are you sure this query has been answered and no further action is pending?</Typography>
          <TextField fullWidth multiline rows={3} label="Resolution Remarks" size="small" />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0, px: 3, gap: 1 }}>
          <Button onClick={() => setResolveDialog({ open: false, query: null })} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setResolveDialog({ open: false, query: null }); toast.success('Query Resolved!'); }} variant="contained" sx={{ bgcolor: '#10B981', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Mark Resolved</Button>
        </DialogActions>
      </Dialog>

      {/* 5. Raise Query Dialog */}
      <Dialog open={raiseDialog.open} onClose={() => setRaiseDialog({ open: false, caseId: '' })} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#0d4689', borderBottom: '1px solid #e2e8f0' }}>Raise New Query</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={3}>
            <Stack direction="row" spacing={2}>
              <TextField 
                fullWidth size="small" label="Case ID" placeholder="e.g. FI-2023-001" required 
                value={raiseDialog.caseId}
                disabled={Boolean(raiseDialog.caseId && raiseDialog.caseId !== '')}
                onChange={(e) => setRaiseDialog({ ...raiseDialog, caseId: e.target.value })}
              />
              <FormControl size="small" fullWidth required>
                <InputLabel>Raise To</InputLabel>
                <Select label="Raise To" defaultValue="">
                  <MenuItem value="Agency Manager">Agency Manager</MenuItem>
                  <MenuItem value="Bank Manager">Bank Manager</MenuItem>
                  <MenuItem value="COE">COE</MenuItem>
                </Select>
              </FormControl>
            </Stack>
            <Stack direction="row" spacing={2}>
              <FormControl size="small" fullWidth required>
                <InputLabel>Query Type</InputLabel>
                <Select label="Query Type" value={raiseQueryType} onChange={(e) => setRaiseQueryType(e.target.value)}>
                  <MenuItem value="Customer Not Reachable">Customer Not Reachable</MenuItem>
                  <MenuItem value="Address Mismatch">Address Mismatch</MenuItem>
                  <MenuItem value="Document Missing">Document Missing</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" fullWidth required>
                <InputLabel>Priority</InputLabel>
                <Select label="Priority" defaultValue="Medium">
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Urgent">Urgent</MenuItem>
                </Select>
              </FormControl>
            </Stack>
            {raiseQueryType === 'Other' && (
              <TextField fullWidth size="small" label="Specify Query Type" value={otherQueryType} onChange={(e) => setOtherQueryType(e.target.value)} required />
            )}
            <TextField fullWidth size="small" label="Subject" required id="raiseQuerySubject" />
            <TextField fullWidth multiline rows={4} label="Message" required id="raiseQueryMessage" />
            <Button variant="outlined" component="label" startIcon={<AttachFile />} sx={{ width: 'fit-content', textTransform: 'none' }}>
              Attach Files
              <input type="file" multiple accept=".pdf,.xls,.xlsx,image/jpeg,image/png" hidden />
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0, px: 3, gap: 1 }}>
          <Button onClick={() => setRaiseDialog({ open: false, caseId: '' })} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button 
            onClick={() => { 
              const subject = document.getElementById('raiseQuerySubject')?.value || 'New Query';
              const msg = document.getElementById('raiseQueryMessage')?.value || 'No message content';
              const newQuery = {
                id: `Q${Math.floor(1000 + Math.random() * 9000)}`,
                caseId: raiseDialog.caseId || 'Unknown',
                status: QueryStatus.OPEN,
                author: agentName,
                authorRole: role,
                to: 'Manager',
                createdAt: new Date().toISOString(),
                subject: subject,
                thread: [{ message: msg, author: agentName, authorRole: role, timestamp: new Date().toISOString() }]
              };
              setAllQueries([newQuery, ...allQueries]);
              setRaiseDialog({ open: false, caseId: '' }); 
              toast.success('Query Raised successfully!'); 
            }} 
            variant="contained" sx={{ bgcolor: '#0d4689', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}
          >
            Raise Query
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
