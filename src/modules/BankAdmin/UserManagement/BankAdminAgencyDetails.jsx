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
  LinearProgress,
} from '@mui/material';
import {
  ArrowBack,
  LocationOn,
  Phone,
  Email,
  Business,
  TrendingUp,
  CheckCircle,
  Warning,
  Assessment,
  Assignment
} from '@mui/icons-material';

export default function COEAgencyDetails() {
  const { agencyId } = useParams();
  const navigate = useNavigate();
  const [agencyData, setAgencyData] = useState(null);

  const mockAgencies = [
    { id: 'AG001', name: 'Fidelity Agencies', type: 'FI', status: 'Active', casesHandled: 245, accuracy: 92, onboardedDate: '2025-01-15', city: 'Delhi', contact: '+91 9876543210', email: 'contact@fidelity.com', pendingCases: 12, completedCases: 233, avgTAT: 2.3, tatCompliance: 94 },
    { id: 'AG002', name: 'Property Valuers Pro', type: 'Valuation', status: 'Active', casesHandled: 189, accuracy: 95, onboardedDate: '2025-02-01', city: 'Mumbai', contact: '+91 9876543211', email: 'info@propvaluers.com', pendingCases: 8, completedCases: 181, avgTAT: 3.1, tatCompliance: 96 },
    { id: 'AG003', name: 'Legal Associates', type: 'Legal', status: 'Active', casesHandled: 156, accuracy: 94, onboardedDate: '2024-12-10', city: 'Bangalore', contact: '+91 9876543212', email: 'contact@legalassociates.com', pendingCases: 15, completedCases: 141, avgTAT: 2.8, tatCompliance: 89 },
    { id: 'AG004', name: 'TrustPD Solutions', type: 'PD', status: 'Active', casesHandled: 134, accuracy: 88, onboardedDate: '2024-11-20', city: 'Pune', contact: '+91 9876543213', email: 'support@trustpd.com', pendingCases: 0, completedCases: 134, avgTAT: 3.5, tatCompliance: 82 },
    { id: 'AG005', name: 'SecureDoc FCU', type: 'FCU', status: 'Active', casesHandled: 178, accuracy: 91, onboardedDate: '2025-01-10', city: 'Hyderabad', contact: '+91 9876543214', email: 'info@securedocfcu.com', pendingCases: 7, completedCases: 171, avgTAT: 2.9, tatCompliance: 93 },
    { id: 'AG006', name: 'Rapid Verification', type: 'FI', status: 'Active', casesHandled: 198, accuracy: 89, onboardedDate: '2024-10-05', city: 'Chennai', contact: '+91 9876543215', email: 'info@rapidverify.com', pendingCases: 18, completedCases: 180, avgTAT: 2.1, tatCompliance: 97 },
    { id: 'AG007', name: 'Sterling Valuations', type: 'Valuation', status: 'Active', casesHandled: 145, accuracy: 93, onboardedDate: '2025-01-20', city: 'Kolkata', contact: '+91 9876543216', email: 'contact@sterlingval.com', pendingCases: 11, completedCases: 134, avgTAT: 2.5, tatCompliance: 92 },
    { id: 'AG008', name: 'Crown Legal Services', type: 'Legal', status: 'Inactive', casesHandled: 67, accuracy: 85, onboardedDate: '2024-09-15', city: 'Ahmedabad', contact: '+91 9876543217', email: 'admin@crownlegal.com', pendingCases: 0, completedCases: 67, avgTAT: 0, tatCompliance: 0 },
    { id: 'AG009', name: 'CharacterCheck PD', type: 'PD', status: 'Pending', casesHandled: 23, accuracy: 87, onboardedDate: '2026-01-25', city: 'Jaipur', contact: '+91 9876543218', email: 'info@charactercheck.com', pendingCases: 23, completedCases: 0, avgTAT: 0, tatCompliance: 0 },
    { id: 'AG010', name: 'FraudBuster FCU', type: 'FCU', status: 'Active', casesHandled: 156, accuracy: 96, onboardedDate: '2024-12-01', city: 'Lucknow', contact: '+91 9876543219', email: 'contact@fraudbuster.com', pendingCases: 9, completedCases: 147, avgTAT: 3.0, tatCompliance: 98 },
    { id: 'AG011', name: 'Elite Field Investigators', type: 'FI', status: 'Active', casesHandled: 267, accuracy: 94, onboardedDate: '2024-08-10', city: 'Chandigarh', contact: '+91 9876543220', email: 'elite@fieldfi.com', pendingCases: 10, completedCases: 257, avgTAT: 2.7, tatCompliance: 90 },
    { id: 'AG012', name: 'PrimeValue Assessors', type: 'Valuation', status: 'Pending', casesHandled: 12, accuracy: 0, onboardedDate: '2026-01-28', city: 'Indore', contact: '+91 9876543221', email: 'info@primevalue.com', pendingCases: 12, completedCases: 0, avgTAT: 0, tatCompliance: 0 },
  ];

  useEffect(() => {
    const foundAgency = mockAgencies.find((a) => a.id === agencyId);
    setAgencyData(foundAgency);
  }, [agencyId]);

  if (!agencyData) {
    return (
      <Box sx={{ p: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <Typography variant="h6" color="text.secondary">Loading agency details...</Typography>
      </Box>
    );
  }

  const getStatusColor = (status) => ({
    Active: { color: 'white', bg: '#059669' },
    Inactive: { color: '#64748b', bg: '#F3F4F6' },
    Pending: { color: '#92400e', bg: '#FEF3C7' },
  }[status] || { color: '#64748b', bg: '#F3F4F6' });

  const statusColors = getStatusColor(agencyData.status);

  const getAgencyTypeLabel = (type) => ({
    FI: 'Field Investigation',
    Valuation: 'Property Valuation',
    Legal: 'Legal Verification',
    PD: 'Personal Discussion',
    FCU: 'Fraud Control Unit',
  }[type] || type);

  const getAgencyTypeColors = (type) => ({
    FI: { bg: '#DBEAFE', color: '#0d4689' },
    Valuation: { bg: '#F0FDF4', color: '#16a34a' },
    Legal: { bg: '#FDF2F8', color: '#db2777' },
    PD: { bg: '#FEF3C7', color: '#D97706' },
    FCU: { bg: '#FEE2E2', color: '#DC2626' },
  }[type] || { bg: '#F3F4F6', color: '#64748b' });

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      
      {/* Blue Gradient Header - Matching Case Details Style */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
        p: 4,
        color: 'white',
        pb: 8 // Extra padding for content overlap
      }}>
        <Container maxWidth="xl">
          <IconButton 
            onClick={() => navigate('/bank-admin/onboard')} 
            sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mb: 2, '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}
          >
            <ArrowBack />
          </IconButton>
          
          <Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ md: 'flex-start' }} justifyContent="space-between" spacing={2}>
            <Box>
              <Typography variant="h3" fontWeight={900} mb={1}>
                {agencyData.name}
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="body1" sx={{ opacity: 0.9, fontWeight: 600 }}>
                  ID: {agencyData.id}
                </Typography>
                <Box sx={{ w: 1, h: 4, bgcolor: 'rgba(255,255,255,0.4)' }} />
                <Typography variant="body1" sx={{ opacity: 0.9, fontWeight: 600 }}>
                   Onboarded: {new Date(agencyData.onboardedDate).toLocaleDateString('en-IN')}
                </Typography>
              </Stack>
            </Box>
            
            <Chip
              label={agencyData.status}
              sx={{
                bgcolor: statusColors.bg === '#059669' ? '#10b981' : statusColors.bg,
                color: statusColors.color,
                fontWeight: 800,
                fontSize: '1rem',
                px: 2,
                height: 40,
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ mt: -5, pb: 6 }}>
        {/* CSS GRID LAYOUT - Replaces MUI Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)', xl: '2fr 1fr' },
            gap: 4,
          }}
        >
          {/* LEFT COLUMN */}
          <Box sx={{ display: 'grid', gap: 4 }}>
            
            {/* Agency Information Card */}
            <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx= {{ mb: 3 }}>
                <Business sx={{ color: '#0d4689', fontSize: 28 }} />
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Agency Information
                </Typography>
              </Stack>
              
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                    Agency Type
                  </Typography>
                  <Box mt={1}>
                    <Chip
                      label={getAgencyTypeLabel(agencyData.type)}
                      sx={{
                        ...getAgencyTypeColors(agencyData.type),
                        fontWeight: 700,
                        borderRadius: '8px'
                      }}
                    />
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                    Location
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1} mt={0.5}>
                    <LocationOn sx={{ fontSize: 18, color: '#0d4689' }} />
                    <Typography variant="body1" fontWeight={700}>
                      {agencyData.city}
                    </Typography>
                  </Stack>
                </Box>

                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                    Contact Number
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1} mt={0.5}>
                    <Phone sx={{ fontSize: 18, color: '#0d4689' }} />
                    <Typography variant="body1" fontWeight={700}>
                      {agencyData.contact}
                    </Typography>
                  </Stack>
                </Box>

                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                    Email Address
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1} mt={0.5}>
                    <Email sx={{ fontSize: 18, color: '#0d4689' }} />
                    <Typography variant="body1" fontWeight={700}>
                      {agencyData.email}
                    </Typography>
                  </Stack>
                </Box>
              </Box>
            </Paper>

            {/* Case Statistics with CSS Grid */}
            <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
                <Assignment sx={{ color: '#059669', fontSize: 28 }} />
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Case Statistics
                </Typography>
              </Stack>
              
              <Box sx={{ 
                display: 'grid', 
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, 
                gap: 3 
              }}>
                <Paper sx={{ p: 3, bgcolor: '#DBEAFE', borderRadius: 3, border: '1px solid #bfdbfe' }} elevation={0}>
                  <Typography variant="caption" sx={{ color: '#0d4689', fontWeight: 700, textTransform: 'uppercase' }}>
                    Total Cases
                  </Typography>
                  <Typography variant="h3" fontWeight={900} sx={{ color: '#0d4689', mt: 1 }}>
                    {agencyData.casesHandled}
                  </Typography>
                </Paper>
                
                <Paper sx={{ p: 3, bgcolor: '#D1FAE5', borderRadius: 3, border: '1px solid #a7f3d0' }} elevation={0}>
                  <Typography variant="caption" sx={{ color: '#059669', fontWeight: 700, textTransform: 'uppercase' }}>
                    Completed
                  </Typography>
                  <Typography variant="h3" fontWeight={900} sx={{ color: '#059669', mt: 1 }}>
                    {agencyData.completedCases}
                  </Typography>
                </Paper>
                
                <Paper sx={{ p: 3, bgcolor: '#FEF3C7', borderRadius: 3, border: '1px solid #fde68a' }} elevation={0}>
                  <Typography variant="caption" sx={{ color: '#D97706', fontWeight: 700, textTransform: 'uppercase' }}>
                    Pending
                  </Typography>
                  <Typography variant="h3" fontWeight={900} sx={{ color: '#D97706', mt: 1 }}>
                    {agencyData.pendingCases}
                  </Typography>
                </Paper>
                
                <Paper sx={{ p: 3, bgcolor: '#F8FAFC', borderRadius: 3, border: '1px solid #e2e8f0' }} elevation={0}>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                    Success Rate
                  </Typography>
                  <Typography variant="h3" fontWeight={900} sx={{ color: '#64748b', mt: 1 }}>
                    {agencyData.casesHandled > 0 ? Math.round((agencyData.completedCases / agencyData.casesHandled) * 100) : 0}%
                  </Typography>
                </Paper>
              </Box>
            </Paper>

          </Box>

          {/* RIGHT COLUMN */}
          <Box sx={{ display: 'grid', gap: 4, alignContent: 'start' }}>
            
            {/* Performance Metrics */}
            <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
                <TrendingUp sx={{ color: '#059669', fontSize: 28 }} />
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Performance Metrics
                </Typography>
              </Stack>
              <Box sx={{ display: 'grid', gap: 3 }}>
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                      Accuracy Rate
                    </Typography>
                    <Typography variant="h6" fontWeight={900} sx={{ color: agencyData.accuracy >= 90 ? '#059669' : '#D97706' }}>
                      {agencyData.accuracy > 0 ? `${agencyData.accuracy}%` : '—'}
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={agencyData.accuracy}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      bgcolor: '#F3F4F6',
                      '& .MuiLinearProgress-bar': { bgcolor: agencyData.accuracy >= 90 ? '#059669' : '#D97706', borderRadius: 4 },
                    }}
                  />
                </Box>
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                      TAT Compliance
                    </Typography>
                    <Typography variant="h6" fontWeight={900} sx={{ color: agencyData.tatCompliance >= 90 ? '#059669' : '#D97706' }}>
                      {agencyData.tatCompliance > 0 ? `${agencyData.tatCompliance}%` : '—'}
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={agencyData.tatCompliance}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      bgcolor: '#F3F4F6',
                      '& .MuiLinearProgress-bar': { bgcolor: agencyData.tatCompliance >= 90 ? '#059669' : '#D97706', borderRadius: 4 },
                    }}
                  />
                </Box>
                <Divider />
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                    Average TAT
                  </Typography>
                  <Typography variant="h4" fontWeight={900} sx={{ color: '#0d4689', mt: 1 }}>
                    {agencyData.avgTAT > 0 ? `${agencyData.avgTAT} days` : '—'}
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Risk Assessment */}
            <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', bgcolor: '#ffffff' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
                <Warning sx={{ color: '#D97706', fontSize: 28 }} />
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                  Risk & Assessment
                </Typography>
              </Stack>
              <Box sx={{ display: 'grid', gap: 2 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                    Quality Score
                  </Typography>
                  <Box mt={0.5}>
                    <Chip
                        label={agencyData.accuracy >= 95 ? 'Excellent' : agencyData.accuracy >= 90 ? 'Good' : agencyData.accuracy >= 85 ? 'Average' : 'Needs Improvement'}
                        sx={{
                        bgcolor: agencyData.accuracy >= 95 ? '#D1FAE5' : agencyData.accuracy >= 90 ? '#DBEAFE' : agencyData.accuracy >= 85 ? '#FEF3C7' : '#FEE2E2',
                        color: agencyData.accuracy >= 95 ? '#059669' : agencyData.accuracy >= 90 ? '#0d4689' : agencyData.accuracy >= 85 ? '#D97706' : '#DC2626',
                        fontWeight: 700,
                        }}
                    />
                  </Box>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                    Recommendation
                  </Typography>
                  <Typography variant="body2" fontWeight={600} sx={{ mt: 1, color: '#334155', lineHeight: 1.6 }}>
                    {agencyData.status === 'Pending' 
                      ? 'Pending approval - awaiting KYC verification'
                      : agencyData.accuracy >= 90 && agencyData.tatCompliance >= 90
                      ? 'Recommended for high-priority cases. Consistent high performance detected.'
                      : agencyData.accuracy >= 85
                      ? 'Suitable for standard cases'
                      : 'Performance monitoring required'}
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2 }}>
                {agencyData.status === 'Pending' && (
                    <Button
                    fullWidth
                    variant="contained"
                    onClick={() => {
                      setAgencyData({ ...agencyData, status: 'Active' });
                      alert(`${agencyData.name} has been approved and moved to Active status.`);
                    }}
                    sx={{ bgcolor: '#059669', borderRadius: '12px', fontWeight: 800, py: 1.5 }}
                    >
                    Approve Agency
                    </Button>
                )}
                {agencyData.status === 'Active' && (
                    <Button
                    fullWidth
                    variant="contained"
                    color="error"
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to deactivate ${agencyData.name}?`)) {
                        setAgencyData({ ...agencyData, status: 'Inactive' });
                        alert(`${agencyData.name} has been deactivated.`);
                      }
                    }}
                    sx={{ borderRadius: '12px', fontWeight: 800, py: 1.5 }}
                    >
                    Deactivate Agency
                    </Button>
                )}
            </Box>

          </Box>
        </Box>
      </Container>
    </Box>
  );
}
