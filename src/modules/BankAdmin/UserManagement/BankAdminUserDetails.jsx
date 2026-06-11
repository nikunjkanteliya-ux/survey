import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Chip,
  Button,
  Stack,
  IconButton,
  Divider,
  Avatar,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  ArrowBack,
  Email,
  Phone,
  LocationOn,
  Business,
  CalendarToday,
  AccessTime,
  Block,
  CheckCircle,
  Edit,
  Security,
  Badge,
} from '@mui/icons-material';

export default function COEUserDetails() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [editDialog, setEditDialog] = useState(false);

  useEffect(() => {
    // Mock user data - In real app, fetch from API
    const mockUsers = [
      { 
        id: 'U001', 
        name: 'Rahul Sharma', 
        email: 'rahul@example.com', 
        phone: '+91 9876543210',
        role: 'FI Agent', 
        agency: 'Fidelity Agencies', 
        status: 'Active', 
        lastLogin: '2026-01-29',
        joinedDate: '2024-06-15',
        location: 'Delhi',
        casesAssigned: 145,
        casesCompleted: 132,
        avgTAT: '2.3 days',
        accuracy: 94,
        permissions: ['View Cases', 'Submit Reports', 'Update Profile'],
        recentActivity: [
          { action: 'Submitted FI Report', case: 'C124', time: '2 hours ago' },
          { action: 'Updated Case Status', case: 'C098', time: '5 hours ago' },
          { action: 'Logged In', case: null, time: '8 hours ago' },
        ]
      },
      { 
        id: 'U002', 
        name: 'Priya Singh', 
        email: 'priya@example.com', 
        phone: '+91 9876543211',
        role: 'FCU Lawyer', 
        agency: 'Legal Associates', 
        status: 'Active', 
        lastLogin: '2026-01-28',
        joinedDate: '2024-03-20',
        location: 'Mumbai',
        casesAssigned: 89,
        casesCompleted: 84,
        avgTAT: '3.1 days',
        accuracy: 97,
        permissions: ['View Cases', 'Legal Vetting', 'Approve Documents'],
        recentActivity: [
          { action: 'Completed Legal Review', case: 'C156', time: '1 day ago' },
          { action: 'Approved Document', case: 'C145', time: '2 days ago' },
        ]
      },
      { 
        id: 'U003', 
        name: 'Amit Kumar', 
        email: 'amit@example.com', 
        phone: '+91 9876543212',
        role: 'FI Manager', 
        agency: 'Fidelity Agencies', 
        status: 'Active', 
        lastLogin: '2026-01-29',
        joinedDate: '2023-11-10',
        location: 'Delhi',
        casesAssigned: 245,
        casesCompleted: 238,
        avgTAT: '1.8 days',
        accuracy: 96,
        permissions: ['View All Cases', 'Assign Cases', 'Manage Team', 'Generate Reports'],
        recentActivity: [
          { action: 'Assigned Case to Agent', case: 'C189', time: '30 minutes ago' },
          { action: 'Reviewed Report', case: 'C177', time: '3 hours ago' },
        ]
      },
    ];

    const user = mockUsers.find(u => u.id === userId);
    setUserData(user);
  }, [userId]);

  if (!userData) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ mb: 2 }}>User not found</Typography>
        <Button variant="contained" onClick={() => navigate('/bank-admin/user-management')} sx={{ bgcolor: '#0d4689' }}>
          Back to User Management
        </Button>
      </Box>
    );
  }

  const getStatusColor = (status) => ({
    Active: { color: '#059669', bg: '#D1FAE5' },
    Inactive: { color: '#64748b', bg: '#F3F4F6' },
  }[status] || { color: '#64748b', bg: '#F3F4F6' });

  const getRoleBadgeColor = (role) => {
    if (role.includes('Manager') || role.includes('Admin')) return { bg: '#EDE9FE', color: '#7C3AED' };
    if (role.includes('Agent')) return { bg: '#DBEAFE', color: '#0d4689' };
    return { bg: '#FEF3C7', color: '#D97706' };
  };

  const statusColors = getStatusColor(userData.status);
  const roleColors = getRoleBadgeColor(userData.role);

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
          <IconButton onClick={() => navigate('/bank-admin/user-management')} sx={{ bgcolor: 'white', boxShadow: 1 }}>
            <ArrowBack />
          </IconButton>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" fontWeight={900} sx={{ color: '#1e293b' }}>
              User Profile: {userData.name}
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
              Complete user information and activity history
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <Chip label={userData.status} sx={{ bgcolor: statusColors.bg, color: statusColors.color, fontWeight: 900, fontSize: '0.9rem', px: 2, py: 3 }} />
            {userData.status === 'Active' && (
              <Button variant="outlined" color="error" startIcon={<Block />} onClick={() => alert(`Deactivate ${userData.name}?`)}>
                Deactivate
              </Button>
            )}
            <Button variant="contained" startIcon={<Edit />} onClick={() => setEditDialog(true)} sx={{ bgcolor: '#0d4689' }}>
              Edit User
            </Button>
          </Stack>
        </Stack>

        {/* CSS Grid Layout */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, gap: 4 }}>
          
          {/* User Information */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
              <Avatar sx={{ width: 64, height: 64, bgcolor: roleColors.bg, color: roleColors.color, fontSize: 28, fontWeight: 900 }}>
                {userData.name.split(' ').map(n => n[0]).join('')}
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  {userData.name}
                </Typography>
                <Chip label={userData.role} size="small" sx={{ bgcolor: roleColors.bg, color: roleColors.color, fontWeight: 700, mt: 0.5 }} />
              </Box>
            </Stack>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Email Address</Typography>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
                  <Email sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>{userData.email}</Typography>
                </Stack>
              </Box>
              
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Phone Number</Typography>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
                  <Phone sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>{userData.phone}</Typography>
                </Stack>
              </Box>
              
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Agency</Typography>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
                  <Business sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>{userData.agency}</Typography>
                </Stack>
              </Box>
              
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Location</Typography>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
                  <LocationOn sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>{userData.location}</Typography>
                </Stack>
              </Box>
            </Box>
          </Paper>

          {/* Performance Metrics */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <Badge sx={{ color: '#0d4689', fontSize: 28 }} />
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>Performance Metrics</Typography>
            </Stack>
            
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Cases Assigned</Typography>
                <Typography variant="h4" fontWeight={900} sx={{ color: '#0d4689', mt: 1 }}>{userData.casesAssigned}</Typography>
              </Box>
              
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Cases Completed</Typography>
                <Typography variant="h4" fontWeight={900} sx={{ color: '#059669', mt: 1 }}>{userData.casesCompleted}</Typography>
              </Box>
              
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Average TAT</Typography>
                <Typography variant="h4" fontWeight={900} sx={{ color: '#D97706', mt: 1 }}>{userData.avgTAT}</Typography>
              </Box>
              
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Accuracy Rate</Typography>
                <Typography variant="h4" fontWeight={900} sx={{ color: '#7C3AED', mt: 1 }}>{userData.accuracy}%</Typography>
              </Box>
            </Box>
            
            <Divider sx={{ my: 3 }} />
            
            <Box>
              <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Success Rate</Typography>
              <Typography variant="h5" fontWeight={900} sx={{ color: '#059669', mt: 1 }}>
                {Math.round((userData.casesCompleted / userData.casesAssigned) * 100)}%
              </Typography>
              <Box sx={{ mt: 2, height: 8, bgcolor: '#F3F4F6', borderRadius: 2, overflow: 'hidden' }}>
                <Box sx={{ width: `${Math.round((userData.casesCompleted / userData.casesAssigned) * 100)}%`, height: '100%', bgcolor: '#059669' }} />
              </Box>
            </Box>
          </Paper>

          {/* Account Details */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <CalendarToday sx={{ color: '#0d4689', fontSize: 28 }} />
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>Account Information</Typography>
            </Stack>
            
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Joined Date</Typography>
                <Typography variant="body1" fontWeight={700} sx={{ mt: 0.5 }}>
                  {new Date(userData.joinedDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                </Typography>
              </Box>
              
              <Divider />
              
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Last Login</Typography>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
                  <AccessTime sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>
                    {new Date(userData.lastLogin).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </Typography>
                </Stack>
              </Box>
              
              <Divider />
              
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase', mb: 1, display: 'block' }}>Permissions</Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                  {userData.permissions.map((perm, idx) => (
                    <Chip key={idx} label={perm} size="small" sx={{ bgcolor: '#F3F4F6', fontWeight: 600 }} />
                  ))}
                </Stack>
              </Box>
            </Box>
          </Paper>

          {/* Recent Activity */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <AccessTime sx={{ color: '#0d4689', fontSize: 28 }} />
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>Recent Activity</Typography>
            </Stack>
            
            <Stack spacing={2}>
              {userData.recentActivity.map((activity, idx) => (
                <Box key={idx} sx={{ p: 2, bgcolor: '#F8FAFC', borderRadius: 2 }}>
                  <Typography variant="body2" fontWeight={700}>{activity.action}</Typography>
                  {activity.case && (
                    <Typography variant="caption" sx={{ color: '#0d4689', fontWeight: 700 }}>Case: {activity.case}</Typography>
                  )}
                  <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mt: 0.5 }}>{activity.time}</Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Box>

        {/* Edit User Dialog */}
        <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 900, color: '#1e293b' }}>Edit User: {userData.name}</DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <TextField fullWidth label="Full Name" defaultValue={userData.name} />
              <TextField fullWidth label="Email" defaultValue={userData.email} />
              <TextField fullWidth label="Phone" defaultValue={userData.phone} />
              <TextField fullWidth label="Location" defaultValue={userData.location} />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setEditDialog(false)} sx={{ fontWeight: 700 }}>Cancel</Button>
            <Button variant="contained" onClick={() => { alert('User updated!'); setEditDialog(false); }} sx={{ bgcolor: '#0d4689', fontWeight: 700 }}>
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
