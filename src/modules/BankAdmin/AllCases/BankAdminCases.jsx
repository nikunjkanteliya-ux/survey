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
  Divider,
  IconButton,
  Grid,
} from '@mui/material';
import {
  ArrowBack,
  LocationOn,
  Phone,
  Email,
  Home,
  Business,
  Flag,
  AccountBalance,
  AccessTime,
  Person,
  Description,
} from '@mui/icons-material';
import { mockCases } from '../../../los/mockCases';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

export default function COECases() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState(null);

  useEffect(() => {
    console.log('=== COECases Debug ===');
    console.log('URL:', window.location.pathname);
    console.log('caseId from useParams:', caseId);
    console.log('Available cases:', mockCases.length);
    console.log('First case ID:', mockCases[0]?.id);
    
    if (!caseId) {
      console.error('ERROR: caseId is undefined! Check routing.');
      return;
    }
    
    const foundCase = mockCases.find((c) => c.id === caseId);
    console.log('Found case:', foundCase);
    setCaseData(foundCase);
  }, [caseId]);

  if (!caseId) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="error" sx={{ mb: 2 }}>
          ERROR: No Case ID provided in URL
        </Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Current URL: {window.location.pathname}
        </Typography>
        <Button variant="contained" onClick={() => navigate('/bank-admin/all-cases')} sx={{ bgcolor: '#0d4689' }}>
          Back to All Cases
        </Button>
      </Box>
    );
  }

  if (!caseData) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          {caseId ? `Case ${caseId} not found in mockCases` : 'Loading case details...'}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Available case IDs: {mockCases.slice(0, 5).map(c => c.id).join(', ')}...
        </Typography>
        <Button variant="contained" onClick={() => navigate('/bank-admin/all-cases')} sx={{ bgcolor: '#0d4689' }}>
          Back to All Cases
        </Button>
      </Box>
    );
  }

  const getStatusColor = (status) => {
    const colors = {
      Pending: '#D97706',
      'Agent Allocated': '#7C3AED',
      WIP: '#0d4689',
      Submitted: '#DC2626',
      Completed: '#059669',
    };
    return colors[status] || '#64748b';
  };

  const getStatusBgColor = (status) => {
    const colors = {
      Pending: '#FEF3C7',
      'Agent Allocated': '#EDE9FE',
      WIP: '#DBEAFE',
      Submitted: '#FEE2E2',
      Completed: '#D1FAE5',
    };
    return colors[status] || '#F1F5F9';
  };

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title={`Case Audit: ${caseData.id}`}
        subtitle="Complete case information and audit trail"
        icon={<Description />}
        breadcrumbs={[
          { label: 'Bank Admin', href: '/bank-admin/dashboard' },
          { label: 'All Cases', href: '/bank-admin/all-cases' },
          { label: caseData.id }
        ]}
        actions={
          <Stack direction="row" spacing={2} alignItems="center">
            <Chip
              label={caseData.status}
              sx={{
                bgcolor: getStatusBgColor(caseData.status),
                color: getStatusColor(caseData.status),
                fontWeight: 900,
                fontSize: '0.9rem',
                fontFamily: '"Poppins",sans-serif',
                px: 2,
              }}
            />
            <IconButton onClick={() => navigate(-1)} sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', '&:hover': { bgcolor: '#f1f5f9' } }}>
              <ArrowBack />
            </IconButton>
          </Stack>
        }
      />
      <Container maxWidth="xl" sx={{ mt: 4 }}>
        {/* CSS Grid Layout */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' },
            gap: 4,
          }}
        >
          {/* Borrower Information */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <Person sx={{ color: '#0d4689', fontSize: 28 }} />
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                Borrower Information
              </Typography>
            </Stack>
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Full Name
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {caseData.borrowerName}
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Contact Number
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Phone sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>
                    +91 {Math.floor(Math.random() * 9000000000) + 1000000000}
                  </Typography>
                </Stack>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Email Address
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Email sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>
                    {caseData.borrowerName.toLowerCase().replace(' ', '.')}@email.com
                  </Typography>
                </Stack>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Address
                </Typography>
                <Stack direction="row" alignItems="flex-start" spacing={1}>
                  <LocationOn sx={{ fontSize: 18, color: '#0d4689', mt: 0.5 }} />
                  <Typography variant="body2" fontWeight={600}>
                    Plot No. {Math.floor(Math.random() * 500) + 1}, Sector {Math.floor(Math.random() * 50) + 1}, {caseData.city}
                  </Typography>
                </Stack>
              </Box>
            </Box>
          </Paper>

          {/* Loan Details */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <AccountBalance sx={{ color: '#0d4689', fontSize: 28 }} />
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                Loan Information
              </Typography>
            </Stack>
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Loan Type
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Home sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>
                    {caseData.loanType}
                  </Typography>
                </Stack>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Loan Amount
                </Typography>
                <Typography variant="h5" fontWeight={900} sx={{ color: '#0d4689' }}>
                  ₹{(caseData.amount / 100000).toFixed(2)} Lakhs
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Priority
                </Typography>
                <Chip
                  icon={<Flag size="small" />}
                  label={caseData.priority}
                  sx={{
                    bgcolor: ['High', 'Escalated'].includes(caseData.priority) ? '#FEE2E2' : '#F3F4F6',
                    color: ['High', 'Escalated'].includes(caseData.priority) ? '#DC2626' : '#64748b',
                    fontWeight: 700,
                  }}
                />
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Module
                </Typography>
                <Chip
                  label={caseData.module}
                  sx={{
                    bgcolor: caseData.module === 'FI' ? '#DBEAFE' : caseData.module === 'FCU' ? '#FEE2E2' : '#FEF3C7',
                    color: caseData.module === 'FI' ? '#0d4689' : caseData.module === 'FCU' ? '#DC2626' : '#D97706',
                    fontWeight: 700,
                  }}
                />
              </Box>
            </Box>
          </Paper>

          {/* Case Timeline */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <AccessTime sx={{ color: '#0d4689', fontSize: 28 }} />
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                Case Timeline
              </Typography>
            </Stack>
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Created On
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {new Date(caseData.createdAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  TAT Due Date
                </Typography>
                <Typography variant="body1" fontWeight={900} sx={{ color: '#DC2626' }}>
                  {new Date(caseData.tatDueAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Assigned To
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {caseData.assignedTo || 'Not Assigned'}
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Last Updated
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {new Date().toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* Verification Details */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <Description sx={{ color: '#0d4689', fontSize: 28 }} />
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                Verification Details
              </Typography>
            </Stack>
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Verification Type
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {caseData.module === 'FI' ? 'Field Investigation' : 
                   caseData.module === 'FCU' ? 'Legal Verification' : 'Personal Discussion'}
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Agency
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Business sx={{ fontSize: 18, color: '#0d4689' }} />
                  <Typography variant="body1" fontWeight={700}>
                    {caseData.module === 'FI' ? 'Fidelity Agencies' : 
                     caseData.module === 'FCU' ? 'Legal Associates' : 'TrustPD Solutions'}
                  </Typography>
                </Stack>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  City
                </Typography>
                <Typography variant="body1" fontWeight={700}>
                  {caseData.city}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Action Buttons */}
        <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/bank-admin/all-cases')}
            sx={{ borderRadius: '12px', fontWeight: 700, px: 4 }}
          >
            Back to Cases
          </Button>
          <Button
            variant="contained"
            onClick={() => window.open(`/fi/report/${caseData.id}`, '_blank')}
            sx={{ bgcolor: '#0d4689', borderRadius: '12px', fontWeight: 700, px: 4 }}
          >
            View Full Report
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
