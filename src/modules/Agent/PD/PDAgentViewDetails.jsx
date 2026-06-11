import { useParams } from 'react-router-dom';
import { Container, Typography, Box, Paper, Button, Chip, Divider, Stack } from '@mui/material';
import { ArrowBack, Person, Phone, Email, LocationOn, CurrencyRupee, CalendarToday, Assignment } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

export default function PDAgentViewDetails() {
  const { caseId } = useParams();
  const navigate = useNavigate();

  // Mock data - replace with actual API call
  const caseData = {
    id: caseId || 'PD-2024-001',
    borrowerName: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'rajesh.kumar@example.com',
    loanType: 'Personal Loan',
    amount: 500000,
    status: 'Pending',
    priority: 'High',
    assignedDate: '2024-01-20',
    dueDate: '2024-01-27',
    address: '123, MG Road, Pune, Maharashtra - 411001',
    employmentStatus: 'Salaried',
    monthlyIncome: 75000,
    purpose: 'Home Renovation',
    pdScore: null, // Not yet assessed
    verificationNotes: 'Initial Background verification pending',
  };

  const handleStartPDForm = () => {
    window.open(`/pd/form/${caseId}`, '_blank');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F8FAFC' }}>
      <SuperAdminPageHeader 
        title="PD Case Details"
        subtitle={`Personal Discussion Case: ${caseData.id}`}
        icon={<Assignment />}
        breadcrumbs={[
          { label: 'Agent' },
          { label: 'Tasks', href: '/agent/tasks' },
          { label: caseData.id }
        ]}
        actions={
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={caseData.status}
              color={caseData.status === 'Pending' ? 'warning' : 'success'}
              sx={{ fontWeight: 700, fontSize: '0.875rem', px: 1, height: 28 }}
            />
            {caseData.priority === 'High' && (
              <Chip
                label="High Priority"
                color="error"
                sx={{ fontWeight: 700, fontSize: '0.875rem', px: 1, height: 28 }}
              />
            )}
          </Stack>
        }
      />
      <Box sx={{ py: 4 }}>
        <Container maxWidth="xl">

        {/* CSS Grid Layout */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
            gap: 3,
            mb: 3,
          }}
        >
          {/* Borrower Information */}
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Person sx={{ color: '#0d4689' }} />
              <Typography variant="h6" fontWeight={700} color="#0d4689">
                Borrower Info
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Full Name
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {caseData.borrowerName}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Phone Number
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Phone sx={{ fontSize: 16, color: '#0d4689' }} />
                  <Typography variant="body2" fontWeight={600}>
                    {caseData.phone}
                  </Typography>
                </Box>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Email Address
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Email sx={{ fontSize: 16, color: '#0d4689' }} />
                  <Typography variant="body2" fontWeight={600}>
                    {caseData.email}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>

          {/* Loan Details */}
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <CurrencyRupee sx={{ color: '#0d4689' }} />
              <Typography variant="h6" fontWeight={700} color="#0d4689">
                Loan Details
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Loan Type
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {caseData.loanType}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Loan Amount
                </Typography>
                <Typography variant="h6" fontWeight={800} color="#0d4689">
                  ₹{(caseData.amount / 100000).toFixed(2)} Lakhs
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Purpose
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {caseData.purpose}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* Employment & Income */}
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <LocationOn sx={{ color: '#0d4689' }} />
              <Typography variant="h6" fontWeight={700} color="#0d4689">
                Employment
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Employment Status
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {caseData.employmentStatus}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Monthly Income
                </Typography>
                <Typography variant="h6" fontWeight={800} color="#059669">
                  ₹{(caseData.monthlyIncome / 1000).toFixed(0)}K
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Address
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {caseData.address}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* Timeline & Dates */}
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <CalendarToday sx={{ color: '#0d4689' }} />
              <Typography variant="h6" fontWeight={700} color="#0d4689">
                Timeline
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Assigned Date
                </Typography>
                <Typography variant="body2" fontWeight={700}>
                  {new Date(caseData.assignedDate).toLocaleDateString('en-IN')}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Due Date
                </Typography>
                <Typography variant="body2" fontWeight={700} color="error">
                  {new Date(caseData.dueDate).toLocaleDateString('en-IN')}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  TAT Remaining
                </Typography>
                <Typography variant="body1" fontWeight={700} color="warning.main">
                  {Math.ceil((new Date(caseData.dueDate) - new Date()) / (1000 * 60 * 60 * 24))} days
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* PD Assessment Status */}
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Typography variant="h6" fontWeight={700} color="#0d4689" gutterBottom>
              PD Assessment
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  PD Score
                </Typography>
                <Typography variant="h5" fontWeight={800} color={caseData.pdScore ? '#059669' : '#64748B'}>
                  {caseData.pdScore ? `${caseData.pdScore}%` : 'Not Assessed'}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Verification Notes
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {caseData.verificationNotes}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* Action Panel */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              bgcolor: '#EFF6FF',
              border: '2px solid #0d4689',
            }}
          >
            <Typography variant="h6" fontWeight={700} color="#0d4689" gutterBottom>
              Quick Actions
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={handleStartPDForm}
                sx={{
                  bgcolor: '#0d4689',
                  fontWeight: 700,
                  py: 1.5,
                  '&:hover': { bgcolor: '#073763' },
                }}
              >
                Start PD Interview
              </Button>
              <Button
                variant="outlined"
                fullWidth
                sx={{
                  borderColor: '#0d4689',
                  color: '#0d4689',
                  fontWeight: 700,
                  '&:hover': { borderColor: '#073763', bgcolor: '#F0F9FF' },
                }}
              >
                Download Documents
              </Button>
              <Button
                variant="outlined"
                fullWidth
                sx={{
                  borderColor: '#D97706',
                  color: '#D97706',
                  fontWeight: 700,
                  '&:hover': { borderColor: '#B45309', bgcolor: '#FEF3C7' },
                }}
              >
                View History
              </Button>
            </Box>
          </Paper>
        </Box>

        {/* Additional Notes Section */}
        <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <Typography variant="h6" fontWeight={700} color="#0d4689" gutterBottom>
            Case Activity Log
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'grid', gap: 2 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  bgcolor: '#0d4689',
                  borderRadius: '50%',
                  mt: 1,
                }}
              />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body2" fontWeight={700}>
                  Case assigned to agent
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {new Date(caseData.assignedDate).toLocaleString('en-IN')}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  bgcolor: '#64748B',
                  borderRadius: '50%',
                  mt: 1,
                }}
              />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body2" fontWeight={600} color="text.secondary">
                  Awaiting PD Interview
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Pending agent action
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Container>
      </Box>
    </Box>
  );
}
