// FI Agent View Details Page - Updated with premium MUI layout
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Stack,
  Avatar,
  Divider,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  List,
  ListItem,
  ListItemText,
  Container,
} from '@mui/material';
import {
  ArrowBack,
  Person,
  LocationOn,
  Phone,
  Email,
  Assignment,
  Verified,
  CurrencyRupee,
  CalendarToday,
  CameraAlt,
  Warning,
  Description,
  Timeline as TimelineIcon,
} from '@mui/icons-material';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import { mockCases } from '../../../los/mockCases';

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

// Mock data for tables
const mockVerificationTasks = [
  { id: 1, type: 'Residence Verification', status: 'Pending', agent: 'Assigned to You', date: null, score: null },
  { id: 2, type: 'Office Verification', status: 'Pending', agent: 'Pending Assignment', date: null, score: null },
];

const mockDocuments = [
  { id: 1, name: 'PAN Card', status: 'Verified', uploadDate: '2026-01-15' },
  { id: 2, name: 'Aadhaar Card', status: 'Verified', uploadDate: '2026-01-15' },
  { id: 3, name: 'Income Proof', status: 'Pending Review', uploadDate: '2026-01-16' },
  { id: 4, name: 'Property Documents', status: 'Pending', uploadDate: null },
  { id: 5, name: 'Bank Statements', status: 'Verified', uploadDate: '2026-01-15' }
];

const mockTimeline = [
  { date: '2026-01-15 09:00', action: 'Case Created', user: 'LOS System', type: 'system' },
  { date: '2026-01-15 09:30', action: 'Assigned to Vendor', user: 'Bank RM', type: 'assignment' },
  { date: '2026-01-15 10:00', action: 'Assigned to You', user: 'Vendor Admin', type: 'assignment' },
];

const mockRiskFlags = [
  { type: 'GPS Mismatch', severity: 'Medium', description: 'Office location 2km from registered address' },
  { type: 'Income Verification', severity: 'Low', description: 'Additional income proof requested' }
];

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export default function FIAgentViewDetails() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const user = getSafeUser();
  const agentId = user.agentId || 'FI_AGENT_1';

  const effectiveCaseId = caseId || 'C001';
  
  // Fetch case data with authorization check
  const rawCase = mockCases.find(c => 
    c.id === effectiveCaseId && 
    ['FI', 'Valuation', 'Legal', 'PD', 'FCU'].includes(c.module)
  );
  
  // If case not found or not authorized, show error
  if (!rawCase) {
    return (
      <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', p: 3 }}>
        <Container maxWidth="md">
          <Card sx={{ borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', p: 4, textAlign: 'center' }}>
            <Warning sx={{ fontSize: 80, color: '#DC2626', mb: 2 }} />
            <Typography variant="h5" fontWeight={900} color="error" gutterBottom>
              Unauthorized Access
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={3}>
              You don't have permission to view this case or it doesn't exist.
            </Typography>
            <Button variant="contained" onClick={() => navigate('/fi/tasks')} sx={{ bgcolor: '#0d4689', fontWeight: 700 }}>
              Back to My Tasks
            </Button>
          </Card>
        </Container>
      </Box>
    );
  }
  
  // Transform to UI format
  const caseData = {
    id: rawCase.id,
    applicantName: rawCase.borrowerName || 'N/A',
    loanAmount: `₹${(rawCase.amount || 0).toLocaleString('en-IN')}`,
    loanProduct: rawCase.loanType,
    status: rawCase.status,
    priority: rawCase.priority || 'Normal',
    module: rawCase.module,
    fiType: rawCase.fiType || rawCase.module,
    
    applicantDetails: {
      pan: 'ABCDE1234F',
      aadhaar: 'XXXX-XXXX-5678',
      mobile: '+91 98765 43210',
      email: `${(rawCase.borrowerName || 'applicant').toLowerCase().replace(/\s+/g, '.')}@email.com`,
      dob: '1985-05-15',
      occupation: rawCase.employmentType || 'Business Owner',
      monthlyIncome: '₹1,50,000',
    },
    
    addressDetails: {
      residence: `${rawCase.area || 'Sector 21'}, ${rawCase.city || ''}, Maharashtra ${rawCase.pincode || ''}`,
      fullAddress: `Plot No. 45, ${rawCase.area || 'Sector 21'}, Near City Mall, ${rawCase.city || ''}, Maharashtra ${rawCase.pincode || ''}`,
      gpsCoordinates: '18.5913° N, 73.7389° E'
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': { bgcolor: '#FEF3C7', color: '#92400E' },
      'WIP': { bgcolor: '#DBEAFE', color: '#1E40AF' },
      'Completed': { bgcolor: '#D1FAE5', color: '#065F46' },
      'Agent Allocated': { bgcolor: '#E0E7FF', color: '#3730A3' },
      'Verified': { bgcolor: '#D1FAE5', color: '#065F46' },
      'Pending Review': { bgcolor: '#DBEAFE', color: '#1E40AF' }
    };
    return colors[status] || { bgcolor: '#F3F4F6', color: '#374151' };
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
      case 'Escalated':
        return 'error';
      case 'Normal':
        return 'primary';
      default:
        return 'default';
    }
  };

  const getModuleColor = (module) => ({
    FI: { bg: '#DBEAFE', color: '#0d4689' },
    Valuation: { bg: '#F0FDF4', color: '#16a34a' },
    Legal: { bg: '#FDF2F8', color: '#db2777' },
    PD: { bg: '#FEF3C7', color: '#D97706' },
    FCU: { bg: '#FEE2E2', color: '#DC2626' },
  }[module] || { bg: '#F3F4F6', color: '#64748b' });

  const InfoItem = ({ icon, label, value }) => (
    <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ py: 0.5 }}>
      <Box sx={{ color: 'primary.main', mt: 0.25 }}>{icon}</Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography variant="caption" color="text.secondary" display="block" sx={{ fontSize: '0.7rem', lineHeight: 1.2, fontWeight: 700 }}>
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={600} sx={{ fontSize: '0.85rem', lineHeight: 1.3 }}>
          {value}
        </Typography>
      </Box>
    </Stack>
  );

  const handleStartVerification = () => {
    const routes = {
      FI: `/fi/form/${effectiveCaseId}`,
      Valuation: `/fi/valuation-form/${effectiveCaseId}`,
      Legal: `/fi/legal-form/${effectiveCaseId}`,
      PD: `/fi/pd-form/${effectiveCaseId}`,
      FCU: `/fi/fcu-form/${effectiveCaseId}`,
    };
    const targetRoute = routes[caseData.module] || `/fi/form/${effectiveCaseId}`;
    window.open(targetRoute, '_blank');
  };

  const moduleColors = getModuleColor(caseData.module);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F8FAFC' }}>
      <SuperAdminPageHeader 
        title={`Case Details: ${caseData.id}`}
        subtitle={`${caseData.loanProduct} • ${caseData.module}`}
        icon={<Assignment />}
        breadcrumbs={[
          { label: 'Agent' },
          { label: 'My Tasks', href: '/fi/tasks' },
          { label: caseData.id }
        ]}
      />
      <Box sx={{ py: 4 }}>
        <Container maxWidth="xl">
        {/* Main Content - CSS Grid */}
        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            lg: '2fr 1fr'
          },
          gap: 3,
          mb: 3
        }}>
          {/* Applicant Details */}
          <Card sx={{ borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 4 }}>
              <Stack direction="row" spacing={2} alignItems="center" mb={3} justifyContent="space-between" flexWrap="wrap" gap={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 64, height: 64, bgcolor: moduleColors.bg, color: moduleColors.color, fontSize: 28, fontWeight: 900 }}>
                    {caseData.applicantName.split(' ').map(n => n[0]).join('')}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                      {caseData.applicantName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      {caseData.applicantDetails.occupation}
                    </Typography>
                  </Box>
                </Stack>
                <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                  <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ display: 'block', mb: 0.5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Requested Amount
                  </Typography>
                  <Typography variant="h4" fontWeight={900} sx={{ color: '#0d4689', mb: 1 }}>
                    {caseData.loanAmount}
                  </Typography>
                  <Stack direction="row" spacing={1} justifyContent={{ xs: 'flex-start', sm: 'flex-end' }}>
                    <Chip
                      label={caseData.status}
                      sx={{ ...getStatusColor(caseData.status), fontWeight: 700, px: 1, height: 24, fontSize: '0.7rem' }}
                    />
                    <Chip
                      label={caseData.priority}
                      color={getPriorityColor(caseData.priority)}
                      sx={{ fontWeight: 700, px: 1, height: 24, fontSize: '0.7rem' }}
                    />
                  </Stack>
                </Box>
              </Stack>

              <Divider sx={{ mb: 3 }} />

              <Box sx={{ 
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                gap: 2
              }}>
                <InfoItem
                  icon={<Phone sx={{ fontSize: 18 }} />}
                  label="Mobile"
                  value={caseData.applicantDetails.mobile}
                />
                <InfoItem
                  icon={<Email sx={{ fontSize: 18 }} />}
                  label="Email"
                  value={caseData.applicantDetails.email}
                />
                <InfoItem
                  icon={<Assignment sx={{ fontSize: 18 }} />}
                  label="PAN"
                  value={caseData.applicantDetails.pan}
                />
                <InfoItem
                  icon={<Verified sx={{ fontSize: 18 }} />}
                  label="Aadhaar"
                  value={caseData.applicantDetails.aadhaar}
                />
                <InfoItem
                  icon={<CurrencyRupee sx={{ fontSize: 18 }} />}
                  label="Monthly Income"
                  value={caseData.applicantDetails.monthlyIncome}
                />
                <InfoItem
                  icon={<CalendarToday sx={{ fontSize: 18 }} />}
                  label="Date of Birth"
                  value={caseData.applicantDetails.dob}
                />
              </Box>
            </CardContent>
          </Card>

          {/* Address Details & Action Button */}
          <Card sx={{ borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ p: 4, flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Stack direction="row" spacing={1} alignItems="center" mb={3}>
                <LocationOn fontSize="medium" sx={{ color: moduleColors.color }} />
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Address Details
                </Typography>
              </Stack>

              <Box mb={3} sx={{ flex: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} display="block" mb={1} sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {caseData.module} Address
                </Typography>
                <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.7, color: '#334155' }}>
                  {caseData.addressDetails.fullAddress}
                </Typography>
                
                <Chip
                  icon={<LocationOn />}
                  label={caseData.addressDetails.gpsCoordinates}
                  size="small"
                  variant="outlined"
                  sx={{ mt: 2, borderColor: moduleColors.color, color: moduleColors.color, fontWeight: 700 }}
                />
              </Box>

              <Divider sx={{ mb: 3 }} />

              {/* Action Button */}
              <Button
                variant="contained"
                size="large"
                fullWidth
                startIcon={<CameraAlt />}
                onClick={handleStartVerification}
                sx={{
                  bgcolor: moduleColors.color,
                  fontWeight: 900,
                  py: 1.8,
                  borderRadius: '16px',
                  textTransform: 'none',
                  fontSize: '1rem',
                  boxShadow: `0 8px 24px ${moduleColors.color}40`,
                  '&:hover': {
                    bgcolor: moduleColors.color,
                    boxShadow: `0 12px 32px ${moduleColors.color}60`,
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Start {caseData.module} Verification
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* Risk Flags Section */}
        {mockRiskFlags.length > 0 && (
          <Card sx={{ 
            borderRadius: '20px', 
            borderLeft: '6px solid #DC2626', 
            boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
            bgcolor: '#FEF2F2',
            mb: 3
          }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                <Warning fontSize="medium" color="error" />
                <Typography variant="h6" fontWeight={900} color="error">
                  Risk Flags ({mockRiskFlags.length})
                </Typography>
              </Stack>

              <Stack spacing={1.5}>
                {mockRiskFlags.map((flag, index) => (
                  <Alert
                    key={index}
                    severity={flag.severity === 'High' ? 'error' : flag.severity === 'Medium' ? 'warning' : 'info'}
                    sx={{ borderRadius: '12px', fontWeight: 600 }}
                    icon={<Warning fontSize="small" />}
                  >
                    <Typography variant="body2" fontWeight={900}>
                      {flag.type}
                    </Typography>
                    <Typography variant="caption" display="block" sx={{ mt: 0.5, fontWeight: 600 }}>
                      {flag.description}
                    </Typography>
                  </Alert>
                ))}
              </Stack>
            </CardContent>
          </Card>
        )}

        {/* Tabs Section */}
        <Card sx={{ borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
          <Tabs
            value={tabValue}
            onChange={(e, v) => setTabValue(v)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              px: 2,
              '& .MuiTab-root': { 
                minHeight: 64,
                fontWeight: 700,
                textTransform: 'none',
                fontSize: '0.95rem',
              },
              '& .Mui-selected': {
                color: '#0d4689',
              },
            }}
          >
            <Tab icon={<Assignment />} label="Verification Tasks" iconPosition="start" />
            <Tab icon={<Description />} label="Documents" iconPosition="start" />
            <Tab icon={<TimelineIcon />} label="Timeline" iconPosition="start" />
          </Tabs>

          {/* Tab 0: Verification Tasks */}
          <TabPanel value={tabValue} index={0}>
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#F8FAFC' }}>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Type</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Agent</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Score</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockVerificationTasks.map((task) => (
                    <TableRow key={task.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{task.type}</TableCell>
                      <TableCell>
                        <Chip
                          label={task.status}
                          size="small"
                          sx={{ ...getStatusColor(task.status), fontWeight: 700 }}
                        />
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>{task.agent}</TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary" fontWeight={600}>
                          {task.date || 'Not Available'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary" fontWeight={600}>
                          {task.score || 'Not Available'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Tab 1: Documents */}
          <TabPanel value={tabValue} index={1}>
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#F8FAFC' }}>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Document Name</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#64748b' }}>Upload Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockDocuments.map((doc) => (
                    <TableRow key={doc.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{doc.name}</TableCell>
                      <TableCell>
                        <Chip
                          label={doc.status}
                          size="small"
                          sx={{ ...getStatusColor(doc.status), fontWeight: 700 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary" fontWeight={600}>
                          {doc.uploadDate || 'Not Available'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Tab 2: Timeline */}
          <TabPanel value={tabValue} index={2}>
            <List>
              {mockTimeline.map((event, index) => (
                <ListItem key={index} sx={{ borderLeft: '4px solid #0d4689', mb: 2, bgcolor: '#F8FAFC', borderRadius: '12px', py: 2 }}>
                  <ListItemText
                    primary={<Typography variant="body1" fontWeight={900}>{event.action}</Typography>}
                    secondary={
                      <Typography variant="caption" display="block" fontWeight={600} sx={{ mt: 0.5 }}>
                        {event.user} • {event.date}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </TabPanel>
        </Card>
        </Container>
      </Box>
    </Box>
  );
}
