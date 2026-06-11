import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Stack,
  Chip,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import {
  Phone,
  Email,
  CreditCard,
  Fingerprint,
  AccountBalance,
  CalendarToday,
  LocationOn,
  Warning,
  Edit,
  Description,
  Timeline,
  HelpOutline,
  Assessment,
  Summarize,
  PictureAsPdf,
  InsertDriveFile,
  AssignmentInd
} from '@mui/icons-material';
import { mockCases } from '../../../los/mockCases';
import { emitAuditEvent } from '../../../los/audit';
import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../Layouts/dashboard/ViewDetailsLayout';

export default function BankAdminCaseDetails() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [reassignDialogOpen, setReassignDialogOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState('');
  const [reassignRemarks, setReassignRemarks] = useState('');

  useEffect(() => {
    const found = mockCases.find(c => (c.id === caseId || c.caseId === caseId));
    setCaseData(found);
  }, [caseId]);

  if (!caseData) return <Box sx={{ p: 3 }}>Loading Case Details...</Box>;

  // Mock data for different tabs
  const verificationTasks = [
    {
      taskType: 'Personal Discussion',
      status: 'Completed',
      agent: 'Amit Sharma',
      date: '2026-01-16',
      score: 85
    },
    {
      taskType: 'Residence Verification',
      status: 'Completed',
      agent: 'Amit Sharma',
      date: '2026-01-17',
      score: 90
    },
    {
      taskType: 'Office Verification',
      status: 'In Progress',
      agent: 'Amit Sharma',
      date: '2026-01-18',
      score: null
    },
    {
      taskType: 'Valuation',
      status: 'Pending',
      agent: 'Pending Assignment',
      date: '-',
      score: null
    },
    {
      taskType: 'Legal Verification',
      status: 'Pending',
      agent: 'Pending Assignment',
      date: '-',
      score: null
    }
  ];

  const documents = [
    { name: 'Aadhaar Card.pdf', type: 'KYC', uploadedBy: 'Agent', date: '2026-01-15', status: 'Verified' },
    { name: 'PAN Card.pdf', type: 'KYC', uploadedBy: 'Agent', date: '2026-01-15', status: 'Verified' },
    { name: 'Salary Slips.pdf', type: 'Income Proof', uploadedBy: 'Applicant', date: '2026-01-16', status: 'Pending' },
    { name: 'Bank Statements.pdf', type: 'Financial', uploadedBy: 'Applicant', date: '2026-01-16', status: 'Verified' },
    { name: 'Property Photos.zip', type: 'Valuation', uploadedBy: 'Agent', date: '2026-01-17', status: 'Verified' }
  ];

  const timelineEvents = [
    { time: '2026-01-15 10:30 AM', event: 'Case Created', user: 'System', details: 'Application received from branch' },
    { time: '2026-01-15 11:00 AM', event: 'Agent Assigned', user: 'COE Admin', details: 'Assigned to FI_AGENT_1' },
    { time: '2026-01-16 02:45 PM', event: 'PD Completed', user: 'Amit Sharma', details: 'Personal discussion score: 85%' },
    { time: '2026-01-17 10:15 AM', event: 'Residence Verified', user: 'Amit Sharma', details: 'Physical verification completed' },
    { time: '2026-01-18 09:30 AM', event: 'Office Verification Started', user: 'Amit Sharma', details: 'In progress' }
  ];

  const queries = [
    { id: 'Q1', query: 'Income proof discrepancy', raisedBy: 'FCU Team', date: '2026-01-17', status: 'Open', response: null },
    { id: 'Q2', query: 'Property valuation query', raisedBy: 'Credit Manager', date: '2026-01-18', status: 'Resolved', response: 'Clarification provided' }
  ];

  const auditLogs = [
    { timestamp: '2026-01-15 10:30:15', action: 'CASE_CREATED', user: 'system', ip: '192.168.1.100' },
    { timestamp: '2026-01-15 11:00:22', action: 'AGENT_ASSIGNED', user: 'coe_admin', ip: '192.168.1.101' },
    { timestamp: '2026-01-16 14:45:33', action: 'PD_SUBMITTED', user: 'fi_agent_1', ip: '192.168.1.102' },
    { timestamp: '2026-01-17 10:15:44', action: 'RESIDENCE_VERIFIED', user: 'fi_agent_1', ip: '192.168.1.102' }
  ];

  const availableAgents = ['FI_AGENT_1', 'FI_AGENT_2', 'FI_AGENT_3', 'FI_AGENT_4'];

  const getStatusColor = (status) => {
    if (status === 'Completed') return { bg: '#10b981', color: 'white' };
    if (status === 'In Progress') return { bg: '#f97316', color: 'white' };
    if (status === 'Pending') return { bg: '#e5e7eb', color: '#64748b' };
    if (status === 'Verified') return { bg: '#10b981', color: 'white' };
    if (status === 'Open') return { bg: '#ef4444', color: 'white' };
    if (status === 'Resolved') return { bg: '#10b981', color: 'white' };
    return { bg: '#e5e7eb', color: '#64748b' };
  };

  const handleReassign = () => {
    if (!selectedAgent) {
      alert('Please select an agent');
      return;
    }

    emitAuditEvent({
      caseId: caseData.id,
      action: 'CASE_REASSIGNED',
      meta: {
        previousAgent: caseData.assignedTo,
        newAgent: selectedAgent,
        remarks: reassignRemarks
      }
    });

    alert(`Case reassigned to ${selectedAgent} successfully!`);
    setReassignDialogOpen(false);
    setSelectedAgent('');
    setReassignRemarks('');
  };

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', pb: 8 }}>
      <ViewDetailsHeader
        title={caseData.id}
        breadcrumbs={`Bank Admin / All Cases / View`}
        statusLabel={caseData.status}
        statusColor={getStatusColor(caseData.status)}
        onClose={() => navigate('/bank-admin/all-cases')}
        extraChips={[
            { label: `SLA: Breached`, bg: '#fef2f2', color: '#ef4444' },
            { label: caseData.priority, bg: '#fef2f2', color: '#ef4444' }
        ]}
        extraActions={
          <Stack direction="row" spacing={1} alignItems="center">
            <Button 
              size="small" 
              variant="outlined" 
              startIcon={<Edit />}
              onClick={() => setReassignDialogOpen(true)}
              sx={{ fontWeight: 700, textTransform: 'none', borderRadius: 2 }}
            >
              Re-assign Case
            </Button>
            <Button 
              size="small" 
              variant="outlined" 
              startIcon={<Description />}
              onClick={() => navigate(`/fi/report/${caseId}`)}
              sx={{ fontWeight: 700, textTransform: 'none', borderRadius: 2 }}
            >
              View Report
            </Button>
          </Stack>
        }
        tabs={
          <Tabs 
            value={activeTab} 
            onChange={(e, val) => setActiveTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ 
              px: 4,
              '& .MuiTab-root': { 
                textTransform: 'none', 
                fontWeight: 700,
                fontSize: 12,
                minHeight: 44,
                mx: 0.5
              },
              '& .Mui-selected': { color: '#0d4689' },
              '& .MuiTabs-indicator': { bgcolor: '#0d4689', height: 3 }
            }}
          >
            <Tab icon={<Description sx={{ fontSize: 16 }} />} iconPosition="start" label="VERIFICATION TASKS" />
            <Tab icon={<InsertDriveFile sx={{ fontSize: 16 }} />} iconPosition="start" label="DOCUMENTS" />
            <Tab icon={<Timeline sx={{ fontSize: 16 }} />} iconPosition="start" label="TIMELINE" />
            <Tab icon={<HelpOutline sx={{ fontSize: 16 }} />} iconPosition="start" label="QUERIES" />
            <Tab icon={<Assessment sx={{ fontSize: 16 }} />} iconPosition="start" label="AUDIT" />
            <Tab icon={<Summarize sx={{ fontSize: 16 }} />} iconPosition="start" label="PD SUMMARY" />
          </Tabs>
        }
      />

      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, mt: 4 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3, mb: 4 }}>
          {/* Left Column */}
          <SectionCard title="Personal Information">
            <Stack direction="row" spacing={2} alignItems="center" mb={4}>
                <Box sx={{ 
                width: 48, 
                height: 48, 
                borderRadius: '50%', 
                bgcolor: '#dbeafe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1e40af',
                fontWeight: 900,
                fontSize: '1.2rem'
                }}>
                {caseData.borrowerName.charAt(0)}
                </Box>
                <Box>
                <Typography variant="h6" fontWeight={800}>
                    {caseData.borrowerName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Salaried • {caseData.loanType} • ₹{(caseData.amount / 100000).toFixed(2)}L
                </Typography>
                </Box>
            </Stack>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                <DetailItem icon={Phone} label="Mobile" value="+91 98765 43210" />
                <DetailItem icon={Email} label="Email" value="rajesh.kumar@email.com" />
                <DetailItem icon={CreditCard} label="PAN" value="ABCDE1234F" />
                <DetailItem icon={Fingerprint} label="Aadhaar" value="XXXX-XXXX-5678" />
                <DetailItem icon={AccountBalance} label="Income" value="₹1,50,000" />
                <DetailItem icon={CalendarToday} label="DOB" value="1985-05-15" />
            </Box>
          </SectionCard>

          <SectionCard title="Assignment Details">
            <Stack spacing={4}>
                <DetailItem icon={AssignmentInd} label="Agent" value={caseData.assignedTo || 'FI_AGENT_1'} />
                <DetailItem icon={Assessment} label="Vendor" value="Field Verify Solutions" />
            </Stack>
          </SectionCard>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
            <SectionCard title="Address Details">
                <Stack spacing={4}>
                    <DetailItem icon={LocationOn} label="Residence" value="Andheri, Mumbai, 400001" />
                    <DetailItem icon={LocationOn} label="Office" value="Andheri, Mumbai, 400001" />
                </Stack>
                <Alert severity="info" sx={{ mt: 3, borderRadius: '8px', fontSize: 12 }}>GPS: 18.5913° N, 73.7389° E</Alert>
            </SectionCard>
            
            <SectionCard title="Risk Flags (2)" sx={{ borderColor: '#fca5a5', bgcolor: '#fef2f2' }}>
                <Alert severity="warning" sx={{ mb: 2, bgcolor: '#fef3c7', borderRadius: '8px', '& .MuiAlert-message': { width: '100%' } }}>
                    <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#92400e' }}>
                        GPS Mismatch
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#78350f' }}>
                        Office location 2km from registered address
                    </Typography>
                </Alert>
                <Alert severity="info" sx={{ bgcolor: '#dbeafe', borderRadius: '8px', '& .MuiAlert-message': { width: '100%' } }}>
                    <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#1e3a8a' }}>
                        Income Verification
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#1e40af' }}>
                        Additional income proof requested
                    </Typography>
                </Alert>
                <Alert severity="error" sx={{ mt: 2, borderRadius: '8px' }}>
                    SLA Timer: -4 Days. Remaining until 2026-01-24
                </Alert>
            </SectionCard>
        </Box>

        <SectionCard title="Details">

              {/* Tab 0: Verification Tasks */}
              {activeTab === 0 && (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f8fafc' }}>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Task Type</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Agent</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Score</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {verificationTasks.map((task, idx) => (
                        <TableRow key={idx} sx={{ '&:hover': { bgcolor: '#f8fafc' } }}>
                          <TableCell sx={{ fontWeight: 600 }}>{task.taskType}</TableCell>
                          <TableCell>
                            <Chip 
                              label={task.status}
                              size="small"
                              sx={{
                                bgcolor: getStatusColor(task.status).bg,
                                color: getStatusColor(task.status).color,
                                fontWeight: 700,
                                fontSize: '0.7rem'
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>{task.agent}</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>{task.date}</TableCell>
                          <TableCell>
                            {task.score ? (
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Box sx={{ width: 60 }}>
                                  <LinearProgress 
                                    variant="determinate" 
                                    value={task.score} 
                                    sx={{ 
                                      height: 6, 
                                      borderRadius: 3,
                                      bgcolor: '#e5e7eb',
                                      '& .MuiLinearProgress-bar': { 
                                        bgcolor: task.score >= 85 ? '#10b981' : '#f59e0b' 
                                      }
                                    }} 
                                  />
                                </Box>
                                <Typography variant="body2" fontWeight={800} sx={{ color: '#10b981' }}>
                                  {task.score}%
                                </Typography>
                              </Stack>
                            ) : (
                              <Typography variant="body2" color="text.secondary">-</Typography>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {/* Tab 1: Documents */}
              {activeTab === 1 && (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f8fafc' }}>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Document</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Type</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Uploaded By</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {documents.map((doc, idx) => (
                        <TableRow key={idx} sx={{ '&:hover': { bgcolor: '#f8fafc' } }}>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <PictureAsPdf sx={{ color: '#ef4444', fontSize: 18 }} />
                              <Typography variant="body2" fontWeight={600}>{doc.name}</Typography>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ fontSize: '0.875rem' }}>{doc.type}</TableCell>
                          <TableCell sx={{ fontSize: '0.875rem' }}>{doc.uploadedBy}</TableCell>
                          <TableCell sx={{ fontSize: '0.875rem' }}>{doc.date}</TableCell>
                          <TableCell>
                            <Chip 
                              label={doc.status}
                              size="small"
                              sx={{
                                bgcolor: getStatusColor(doc.status).bg,
                                color: getStatusColor(doc.status).color,
                                fontWeight: 700,
                                fontSize: '0.7rem'
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {/* Tab 2: Timeline */}
              {activeTab === 2 && (
                <Box sx={{ p: 3 }}>
                  <List>
                    {timelineEvents.map((event, idx) => (
                      <ListItem key={idx} alignItems="flex-start" sx={{ borderBottom: '1px solid #e5e7eb', py: 2 }}>
                        <ListItemText
                          primary={
                            <Typography variant="subtitle2" fontWeight={800}>
                              {event.event}
                            </Typography>
                          }
                          secondary={
                            <>
                              <Typography variant="caption" color="text.secondary" display="block">
                                {event.time} • {event.user}
                              </Typography>
                              <Typography variant="body2" sx={{ mt: 0.5 }}>
                                {event.details}
                              </Typography>
                            </>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}

              {/* Tab 3: Queries */}
              {activeTab === 3 && (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f8fafc' }}>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Query ID</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Query</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Raised By</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {queries.map((query, idx) => (
                        <TableRow key={idx} sx={{ '&:hover': { bgcolor: '#f8fafc' } }}>
                          <TableCell sx={{ fontWeight: 700 }}>{query.id}</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{query.query}</TableCell>
                          <TableCell sx={{ fontSize: '0.875rem' }}>{query.raisedBy}</TableCell>
                          <TableCell sx={{ fontSize: '0.875rem' }}>{query.date}</TableCell>
                          <TableCell>
                            <Chip 
                              label={query.status}
                              size="small"
                              sx={{
                                bgcolor: getStatusColor(query.status).bg,
                                color: getStatusColor(query.status).color,
                                fontWeight: 700,
                                fontSize: '0.7rem'
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {/* Tab 4: Audit */}
              {activeTab === 4 && (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f8fafc' }}>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Timestamp</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>Action</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>User</TableCell>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#64748b' }}>IP Address</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {auditLogs.map((log, idx) => (
                        <TableRow key={idx} sx={{ '&:hover': { bgcolor: '#f8fafc' } }}>
                          <TableCell sx={{ fontSize: '0.875rem', fontFamily: 'monospace' }}>{log.timestamp}</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>{log.action}</TableCell>
                          <TableCell sx={{ fontSize: '0.875rem' }}>{log.user}</TableCell>
                          <TableCell sx={{ fontSize: '0.875rem', fontFamily: 'monospace' }}>{log.ip}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {/* Tab 5: PD Summary */}
              {activeTab === 5 && (
                <Box sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={800} mb={2}>Personal Discussion Summary</Typography>
                  <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                    gap: 2
                  }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>
                        Overall Score
                      </Typography>
                      <Typography variant="h4" fontWeight={900} sx={{ color: '#10b981' }}>
                        85%
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>
                        Conducted By
                      </Typography>
                      <Typography variant="body1" fontWeight={800}>
                        Amit Sharma
                      </Typography>
                    </Box>
                    <Box sx={{ gridColumn: '1 / -1' }}>
                      <Typography variant="caption" color="text.secondary" fontWeight={700} display="block" mb={1}>
                        Agent Remarks
                      </Typography>
                      <Typography variant="body2">
                        Applicant appears genuine and cooperative. Income details verified with salary slips. 
                        Residence confirmed as owned property. Good repayment capacity observed.
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              )}
            </SectionCard>
      </Box>

      {/* Reassign Dialog */}
      <Dialog
        open={reassignDialogOpen}
        onClose={() => setReassignDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>
          Re-assign Case
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
            Currently assigned to <strong>{caseData.assignedTo || 'FI_AGENT_1'}</strong>
          </Alert>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Select New Agent</InputLabel>
            <Select
              value={selectedAgent}
              label="Select New Agent"
              onChange={(e) => setSelectedAgent(e.target.value)}
            >
              {availableAgents.filter(a => a !== caseData.assignedTo).map((agent) => (
                <MenuItem key={agent} value={agent}>
                  {agent}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Reassignment Remarks"
            value={reassignRemarks}
            onChange={(e) => setReassignRemarks(e.target.value)}
            placeholder="Reason for reassignment..."
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setReassignDialogOpen(false)} sx={{ fontWeight: 700 }}>
            Cancel
          </Button>
          <Button 
            onClick={handleReassign} 
            variant="contained"
            disabled={!selectedAgent}
            sx={{ bgcolor: '#1e40af', fontWeight: 800, '&:hover': { bgcolor: '#1e3a8a' } }}
          >
            Reassign
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <Box>
      <Stack direction="row" spacing={0.5} alignItems="center" mb={0.5}>
        <Box sx={{ color: '#64748b' }}>{icon}</Box>
        <Typography variant="caption" color="text.secondary" fontWeight={700}>
          {label}
        </Typography>
      </Stack>
      <Typography variant="body2" fontWeight={700}>
        {value}
      </Typography>
    </Box>
  );
}
