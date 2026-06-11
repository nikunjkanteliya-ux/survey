import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import {
  Box, Container, Typography, Card, CardContent, Grid, Stack, Chip,
  Button, Divider, Avatar, Tooltip, IconButton, TextField, MenuItem,
  Dialog, DialogTitle, DialogContent, DialogActions, FormControlLabel, Checkbox, Paper
} from '@mui/material';
import {
  ArrowBack, CheckCircle, Reply, AttachFile, WarningAmber,
  PictureAsPdf, Image as ImageIcon, Description, TableChart,
  Download, Visibility as VisibilityIcon, Send, AccessTime,
  FolderOpen, Person, PriorityHigh, DoneAll, LiveHelp
} from '@mui/icons-material';

import { getUser } from '../../../los/rbac';
import { getModuleColors } from '../../../los/agencyUtils';
import { mockCases } from '../../../los/mockCases';
import QueryResolutionPanel from '../../../components/QueryResolutionPanel';
import { QueryStatus } from '../../../los/queries';
import DecisionThread from '../../../components/DecisionThread';

// Mock detailed query data
const MOCK_QUERY_DETAILS = {
  id: 'QRY-1024',
  caseId: 'FI-9821',
  customer: 'Ramesh Sharma',
  module: 'FI',
  status: 'Responded', // Open, Responded, Resolved, Escalated, Overdue
  priority: 'High',
  type: 'Clarification',
  created: '2026-06-12T10:00:00Z',
  due: '2026-06-14T17:00:00Z',
  raisedBy: 'Priya Singh (FI Agent)',
  raisedTo: 'Agency Manager',
  conversation: [
    {
      id: 'msg-1',
      senderName: 'Priya Singh',
      senderRole: 'Agent',
      timestamp: '2026-06-12T10:00:00Z',
      message: 'The customer was not available at the given residential address during the visit. The neighbors mentioned they moved out 2 months ago. Please advise on how to proceed.',
      isInternal: false,
      files: [
        { name: 'Field_Visit_Photos.zip', type: 'zip', size: '4.5 MB', uploader: 'Priya Singh', time: '12 Jun 2026, 10:00 AM' }
      ]
    },
    {
      id: 'msg-2',
      senderName: 'Vikram Mehta',
      senderRole: 'Agency Manager',
      timestamp: '2026-06-12T14:30:00Z',
      message: 'I have checked with the bank. Please try contacting the customer on their alternate mobile number provided in the system to get the new address.',
      isInternal: false,
      files: []
    },
    {
      id: 'msg-3',
      senderName: 'Priya Singh',
      senderRole: 'Agent',
      timestamp: '2026-06-13T09:15:00Z',
      message: 'I spoke to the customer. They have moved to Sector 14. I am attaching the new address proof shared by the customer on WhatsApp. Please verify if I should proceed to the new address.',
      isInternal: false,
      files: [
        { name: 'New_Address_Aadhar.pdf', type: 'pdf', size: '1.2 MB', uploader: 'Priya Singh', time: '13 Jun 2026, 09:15 AM' },
        { name: 'WhatsApp_Screenshot.png', type: 'img', size: '800 KB', uploader: 'Priya Singh', time: '13 Jun 2026, 09:15 AM' }
      ]
    }
  ],
  auditTrail: [
    { action: 'Query Created', by: 'Priya Singh', role: 'Agent', time: '12 Jun 2026, 10:00 AM', remarks: 'Raised to Agency Manager' },
    { action: 'Reply Added', by: 'Vikram Mehta', role: 'Agency Manager', time: '12 Jun 2026, 02:30 PM', remarks: 'Advised to use alternate number' },
    { action: 'Status Changed', by: 'System', role: 'System', time: '12 Jun 2026, 02:30 PM', remarks: 'Status updated to Responded' },
    { action: 'Reply Added', by: 'Priya Singh', role: 'Agent', time: '13 Jun 2026, 09:15 AM', remarks: 'Attached new address proof' }
  ]
};

// Helpers for files
const getFileIcon = (type) => {
  if (type === 'pdf') return <PictureAsPdf sx={{ color: '#ef4444', fontSize: 32 }} />;
  if (type === 'img') return <ImageIcon sx={{ color: '#3b82f6', fontSize: 32 }} />;
  if (type === 'xls' || type === 'xlsx') return <TableChart sx={{ color: '#10b981', fontSize: 32 }} />;
  return <Description sx={{ color: '#64748b', fontSize: 32 }} />;
};

export default function CreditManagerQueryDetails() {
  const { queryId } = useParams();
  const navigate = useNavigate();
  const moduleColors = { primary: '#0d4689', bg: '#f0f9ff' };
  
  // In a real app, fetch query by ID. Here we use mock data.
  const query = MOCK_QUERY_DETAILS;
  const caseData = mockCases.find(c => c.id === query.caseId) || {};

  const [threadDrawerOpen, setThreadDrawerOpen] = useState(false);
  const [escalateDialogOpen, setEscalateDialogOpen] = useState(false);

  // Escalate Form State
  const [escTo, setEscTo] = useState('Bank Manager');
  const [escReason, setEscReason] = useState('');
  const [escRemarks, setEscRemarks] = useState('');

  const handleEscalateSubmit = () => {
    alert(`Escalated to ${escTo}.\nReason: ${escReason}\nRemarks: ${escRemarks}`);
    setEscalateDialogOpen(false);
  };

  // Status Chip Config
  const getStatusConfig = (status) => {
    let bg = '#f1f5f9', c = '#64748b';
    if (status === 'Open') { bg = '#dbeafe'; c = '#2563eb'; }
    if (status === 'Overdue') { bg = '#fee2e2'; c = '#dc2626'; }
    if (status === 'Responded') { bg = '#fef3c7'; c = '#d97706'; }
    if (status === 'Escalated') { bg = '#fce7f3'; c = '#db2777'; }
    if (status === 'Resolved') { bg = '#d1fae5'; c = '#059669'; }
    return { bg, color: c };
  };
  const sc = getStatusConfig(query.status);

  // Priority Color
  const getPriorityColor = (p) => p === 'High' ? '#ef4444' : p === 'Medium' ? '#f59e0b' : '#3b82f6';

  // SLA Calculation
  const getSLA = (dueStr) => {
    const due = new Date(dueStr);
    const now = new Date('2026-06-13T12:00:00Z'); // Mocking current time for demo
    const diff = due - now;
    if (diff < 0) return { text: `Overdue`, color: '#dc2626' };
    const hrs = Math.floor(diff / (1000 * 60 * 60));
    return { text: `Due in ${hrs}h`, color: '#059669' };
  };
  const sla = getSLA(query.due);

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
      <SuperAdminPageHeader
        title={
          <Stack direction="row" spacing={2} alignItems="center">
            <span>Query {query.id}</span>
            <Chip label={query.status} size="small" sx={{ bgcolor: sc.bg, color: sc.color, fontWeight: 700 }} />
            <Chip label={query.priority} size="small" sx={{ bgcolor: getPriorityColor(query.priority) + '20', color: getPriorityColor(query.priority), fontWeight: 700 }} />
          </Stack>
        }
        subtitle={`Case: ${query.caseId} | Customer: ${query.customer}`}
        icon={<LiveHelp />}
        breadcrumbs={[{ label: 'Credit Manager' }, { label: 'Queries', href: `/credit-manager/queries` }, { label: query.id }]}
        actions={
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ fontWeight: 700, color: '#64748b', borderColor: '#cbd5e1' }}>Back</Button>
            
            {query.status !== 'Resolved' && (
              <>
                <Button variant="outlined" startIcon={<WarningAmber />} onClick={() => setEscalateDialogOpen(true)} sx={{ fontWeight: 700, color: '#ef4444', borderColor: '#ef4444', '&:hover': { bgcolor: '#fef2f2' } }}>
                  Escalate
                </Button>
                <Button variant="contained" startIcon={<Reply />} onClick={() => setThreadDrawerOpen(true)} sx={{ fontWeight: 700, bgcolor: moduleColors.primary }}>
                  Reply
                </Button>
                <Button variant="contained" startIcon={<CheckCircle />} onClick={() => alert('Query marked as resolved!')} sx={{ fontWeight: 700, bgcolor: '#10b981', '&:hover': { bgcolor: '#059669' } }}>
                  Resolve
                </Button>
              </>
            )}
            
            {query.status === 'Resolved' && (
              <Button variant="outlined" startIcon={<Reply />} onClick={() => setThreadDrawerOpen(true)} sx={{ fontWeight: 700 }}>
                Reopen Query
              </Button>
            )}
          </Stack>
        }
      />

      <Container maxWidth="xl" sx={{ mt: 3 }}>
        <Grid container spacing={3}>
          
          {/* LEFT: Conversation & Files */}
          <Grid item xs={12} md={8}>
            {/* Conversation Timeline */}
            <Card variant="outlined" sx={{ borderRadius: '16px', mb: 3, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3, fontFamily: '"Poppins", sans-serif', color: '#1e293b' }}>
                  Conversation Thread
                </Typography>
                <QueryResolutionPanel 
                  queries={[{
                    id: query.id,
                    subject: query.type,
                    status: QueryStatus.OPEN,
                    to: query.raisedTo,
                    createdAt: query.created,
                    thread: query.conversation.map(msg => ({
                      by: msg.senderName,
                      at: msg.timestamp,
                      message: msg.message,
                      type: msg.senderRole === 'Agency Manager' ? 'CREATED' : 'RESPONSE'
                    }))
                  }]}
                  canResolve={true}
                />
              </CardContent>
            </Card>

            {/* Audit Trail */}
            <Card variant="outlined" sx={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3, fontFamily: '"Poppins", sans-serif', color: '#1e293b' }}>
                  Audit Trail
                </Typography>
                <Stack spacing={2}>
                  {query.auditTrail.map((log, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Box sx={{ mt: 0.5, color: '#cbd5e1' }}><DoneAll sx={{ fontSize: 16 }} /></Box>
                      <Box>
                        <Typography variant="body2" fontWeight={700} sx={{ color: '#334155' }}>{log.action}</Typography>
                        <Typography variant="caption" sx={{ color: '#64748b' }}>
                          By {log.by} ({log.role}) on {log.time}
                        </Typography>
                        {log.remarks && <Typography variant="caption" sx={{ display: 'block', color: '#94a3b8', fontStyle: 'italic' }}>"{log.remarks}"</Typography>}
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* RIGHT: Sidebar */}
          <Grid item xs={12} md={4}>
            
            {/* Query Summary */}
            <Card variant="outlined" sx={{ borderRadius: '16px', mb: 3, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" fontWeight={900} sx={{ mb: 2, fontFamily: '"Poppins", sans-serif' }}>Query Summary</Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>RAISED BY</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1e293b' }}>{query.raisedBy}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>RAISED TO</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1e293b' }}>{query.raisedTo}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>TYPE</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1e293b' }}>{query.type}</Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>CREATED ON</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1e293b' }}>{new Date(query.created).toLocaleString()}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>SLA DUE</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1e293b' }}>{new Date(query.due).toLocaleString()}</Typography>
                    <Typography variant="caption" fontWeight={800} sx={{ color: sla.color, display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                      <AccessTime sx={{ fontSize: 14 }} /> {sla.text}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            {/* Case Context */}
            <Card variant="outlined" sx={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" fontWeight={900} sx={{ mb: 2, fontFamily: '"Poppins", sans-serif' }}>Case Context</Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>CASE ID</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: moduleColors.primary }}>{query.caseId}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>CUSTOMER</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1e293b' }}>{query.customer}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>LOAN TYPE</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1e293b' }}>{caseData.loanType || 'Personal Loan'}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>LOCATION</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1e293b' }}>{caseData.city || 'Mumbai'}</Typography>
                  </Box>
                  <Box sx={{ mt: 2 }}>
                    <Button 
                      fullWidth 
                      variant="outlined" 
                      startIcon={<FolderOpen />} 
                      onClick={() => navigate(`/credit-manager/cases/${query.caseId}`)}
                      sx={{ fontWeight: 700, borderColor: moduleColors.primary, color: moduleColors.primary }}
                    >
                      View Full Case
                    </Button>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

          </Grid>
        </Grid>
      </Container>

      {/* Removed old Reply Dialog */}
      <DecisionThread open={threadDrawerOpen} onClose={() => setThreadDrawerOpen(false)} caseId={query.id} />

      {/* Escalate Dialog */}
      <Dialog open={escalateDialogOpen} onClose={() => setEscalateDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#ef4444', fontFamily: '"Poppins", sans-serif' }}>Escalate Query</DialogTitle>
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
          <Button onClick={() => setEscalateDialogOpen(false)} variant="outlined" sx={{ borderRadius: '8px', fontWeight: 600 }}>Cancel</Button>
          <Button onClick={handleEscalateSubmit} variant="contained" sx={{ bgcolor: '#ef4444', color: '#fff', borderRadius: '8px', fontWeight: 700, boxShadow: 'none', '&:hover': { bgcolor: '#dc2626' } }}>Escalate Query</Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}
