import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Stack,
  Tabs,
  Tab,
  Paper,
  Container,
  Button,
  Avatar,
  Divider,
  Chip,
  LinearProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid
} from '@mui/material';
import {
  Person,
  FolderOpen,
  Assignment,
  SwapHoriz,
  ArrowBack,
  CheckCircle,
  Warning
} from '@mui/icons-material';

export default function CreditManagerViewDetails() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  const mockUsers = [
    { id: 'EMP-401', name: 'Ramesh Singh', role: 'Branch Manager', department: 'Retail Banking', branch: 'Mumbai Central', region: 'West Region', status: 'Active' },
    { id: 'EMP-402', name: 'Sneha Patil', role: 'Credit Officer', department: 'Loans', branch: 'Andheri West', region: 'West Region', status: 'Active' },
    { id: 'EMP-403', name: 'Amit Sharma', role: 'Field Agent', department: 'Verification', branch: 'Delhi South', region: 'North Region', status: 'On Leave' },
    { id: 'EMP-404', name: 'Neha Gupta', role: 'Risk Analyst', department: 'Risk Management', branch: 'HO - Mumbai', region: 'National', status: 'Active' },
    { id: 'EMP-405', name: 'Karan Malhotra', role: 'Credit Officer', department: 'Loans', branch: 'Delhi South', region: 'North Region', status: 'Inactive' },
  ];

  // Mock fetching user details
  const user = mockUsers.find(u => u.id === userId) || {
    id: userId,
    name: 'Unknown User',
    role: 'N/A',
    department: 'N/A',
    branch: 'N/A',
    region: 'N/A',
    status: 'Unknown'
  };

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
      {/* Header and Tabs */}
      <Paper elevation={0} sx={{ bgcolor: '#fff', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 100 }}>
        <Box sx={{ px: 4, py: 2.5 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <Button 
                startIcon={<ArrowBack />} 
                onClick={() => navigate(-1)} 
                sx={{ color: '#64748b', '&:hover': { bgcolor: '#f1f5f9' }, mr: 1, textTransform: 'none', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}
              >
                Back
              </Button>
              <Avatar sx={{ bgcolor: '#0d4689', width: 48, height: 48, fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>
                {user.name.charAt(0)}
              </Avatar>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', color: '#1e293b', fontFamily: '"Poppins",sans-serif', lineHeight: 1.2 }}>
                  {user.name} ({user.id})
                </Typography>
                <Typography sx={{ fontSize: '0.85rem', color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 0.3, fontWeight: 500 }}>
                  {user.role} | {user.branch} | {user.region}
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Box>

        <Tabs 
          value={activeTab} 
          onChange={(e, v) => setActiveTab(v)} 
          variant="scrollable"
          scrollButtons="auto"
          sx={{ 
            px: 4,
            '& .MuiTab-root': {
              fontWeight: 700,
              fontSize: '0.9rem',
              textTransform: 'none',
              minHeight: 44,
              mx: 0.5,
              fontFamily: '"Poppins",sans-serif'
            },
            '& .Mui-selected': {
              color: '#0d4689',
            },
            '& .MuiTabs-indicator': {
              bgcolor: '#0d4689',
              height: 3,
            }
          }}
        >
          <Tab label="View Profile" icon={<Person sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab label="View Assigned Cases" icon={<FolderOpen sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab label="View Workload" icon={<Assignment sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab label="Reassign Cases" icon={<SwapHoriz sx={{ fontSize: 18 }} />} iconPosition="start" />
        </Tabs>
      </Paper>

      {/* Tab Content Area */}
      <Container maxWidth="xl" sx={{ pt: 4 }}>
        <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', minHeight: '60vh' }}>
          {activeTab === 0 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', mb: 2 }}>Profile Details</Typography>
              <Divider sx={{ mb: 3 }} />
              <Stack spacing={2} sx={{ maxWidth: 600 }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 2 }}>
                  <Typography sx={{ color: '#64748b', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>User ID:</Typography>
                  <Typography sx={{ color: '#0f172a', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{user.id}</Typography>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 2 }}>
                  <Typography sx={{ color: '#64748b', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>Full Name:</Typography>
                  <Typography sx={{ color: '#0f172a', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{user.name}</Typography>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 2 }}>
                  <Typography sx={{ color: '#64748b', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>Role:</Typography>
                  <Typography sx={{ color: '#0f172a', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{user.role}</Typography>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 2 }}>
                  <Typography sx={{ color: '#64748b', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>Department:</Typography>
                  <Typography sx={{ color: '#0f172a', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{user.department}</Typography>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 2 }}>
                  <Typography sx={{ color: '#64748b', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>Branch / Region:</Typography>
                  <Typography sx={{ color: '#0f172a', fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{user.branch} / {user.region}</Typography>
                </Box>
              </Stack>
            </Box>
          )}
          {activeTab === 1 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', mb: 2 }}>Assigned Cases</Typography>
              <Divider sx={{ mb: 3 }} />
              <Stack spacing={2}>
                {[1, 2, 3].map((item) => (
                  <Paper key={item} variant="outlined" sx={{ p: 2, borderRadius: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', color: '#0f172a' }}>Case #CAS-2024-{item}89{item}</Typography>
                      <Typography sx={{ fontSize: 13, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Borrower: {['Rahul Sharma', 'Priya Patel', 'Amit Verma'][item-1]}</Typography>
                    </Box>
                    <Chip label={item === 1 ? 'High Priority' : 'Normal'} size="small" sx={{ bgcolor: item === 1 ? '#fee2e2' : '#dc2626', color: item === 1 ? '#991b1b' : '#fff', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }} />
                  </Paper>
                ))}
              </Stack>
            </Box>
          )}
          {activeTab === 2 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', mb: 2 }}>Workload Analysis</Typography>
              <Divider sx={{ mb: 3 }} />
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ mb: 3 }}>
                    <Stack direction="row" justifyContent="space-between" mb={1}>
                      <Typography sx={{ fontWeight: 600, fontFamily: '"Poppins",sans-serif', color: '#475569' }}>Current Capacity utilization</Typography>
                      <Typography sx={{ fontWeight: 800, fontFamily: '"Poppins",sans-serif', color: '#0d4689' }}>78%</Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={78} sx={{ height: 8, borderRadius: 4, bgcolor: '#e2e8f0', '& .MuiLinearProgress-bar': { bgcolor: '#0d4689' } }} />
                  </Box>
                  <Stack direction="row" spacing={2}>
                    <Paper elevation={0} sx={{ p: 2, bgcolor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 2, flex: 1 }}>
                      <CheckCircle sx={{ color: '#16a34a', mb: 1 }} />
                      <Typography sx={{ fontSize: 24, fontWeight: 800, color: '#166534', fontFamily: '"Poppins",sans-serif' }}>45</Typography>
                      <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#15803d', fontFamily: '"Poppins",sans-serif' }}>Completed Cases</Typography>
                    </Paper>
                    <Paper elevation={0} sx={{ p: 2, bgcolor: '#fef2f2', border: '1px solid #fecaca', borderRadius: 2, flex: 1 }}>
                      <Warning sx={{ color: '#dc2626', mb: 1 }} />
                      <Typography sx={{ fontSize: 24, fontWeight: 800, color: '#991b1b', fontFamily: '"Poppins",sans-serif' }}>3</Typography>
                      <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#b91c1c', fontFamily: '"Poppins",sans-serif' }}>Overdue Cases</Typography>
                    </Paper>
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          )}
          {activeTab === 3 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', mb: 2 }}>Reassign Cases</Typography>
              <Divider sx={{ mb: 3 }} />
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, maxWidth: 600 }}>
                <Typography sx={{ fontWeight: 600, fontFamily: '"Poppins",sans-serif', color: '#0f172a', mb: 2 }}>Move {user.name}'s active cases to another {user.role}</Typography>
                <FormControl fullWidth size="small" sx={{ mb: 3 }}>
                  <InputLabel sx={{ fontFamily: '"Poppins",sans-serif' }}>Select New Assignee</InputLabel>
                  <Select label="Select New Assignee" sx={{ fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>
                    <MenuItem value="emp2">Sneha Patil ({user.role})</MenuItem>
                    <MenuItem value="emp3">Karan Malhotra ({user.role})</MenuItem>
                  </Select>
                </FormControl>
                <Button variant="contained" sx={{ bgcolor: '#0d4689', fontWeight: 700, textTransform: 'none', fontFamily: '"Poppins",sans-serif' }}>
                  Transfer All Cases
                </Button>
              </Paper>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
