import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Divider,
  Grid,
  Chip,
  Stack,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material';
import {
  Print as PrintIcon,
  Download as DownloadIcon,
  CheckCircle,
  ArrowBack,
  LocationOn,
  Schedule,
  PhotoCamera,
} from '@mui/icons-material';
import { useState, useEffect } from 'react';
import SimpleWizardLayout from './SimpleWizardLayout';

export default function FormReport({ formType }) {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [reportData, setReportData] = useState(null);

  useEffect(() => {
    // Load report data from localStorage
    const savedData = localStorage.getItem(`form_report_${caseId}`);
    if (savedData) {
      setReportData(JSON.parse(savedData));
    } else {
      // Fallback to mock data
      setReportData(getMockReportData(formType, caseId));
    }
  }, [caseId, formType]);

  const getMockReportData = (type, id) => {
    const baseData = {
      caseId: id,
      submittedAt: new Date().toISOString(),
      submittedBy: 'FI_AGENT_1',
      agentName: 'Rajesh Kumar',
      status: 'Submitted',
      borrowerName: 'Amit Sharma',
      loanType: 'Home Loan',
      amount: 2500000,
    };

    // ... (rest of mock data generation remains same for demo purposes)
    return {
      ...baseData,
      formType: 'Field Investigation Report',
      data: {
        'Applicant Details': { 'Name': 'Amit Sharma', 'Status': 'Verified' },
        'Recommendation': { 'Decision': 'Positive', 'Risk': 'Low' }
      },
      photos: {}
    };
  };

  const handlePrint = () => window.print();

  if (!reportData) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <Typography>Loading report...</Typography>
      </Box>
    );
  }

  return (
    <SimpleWizardLayout 
      title={reportData.formType.toUpperCase()}
      subtitle={`#${reportData.caseId} | ${reportData.status.toUpperCase()}`}
    >
      <Box sx={{ bgcolor: '#F1F5F9', minHeight: '100vh', py: 4 }} className="report-container">
        <Container maxWidth="lg">
          {/* Actions Pane */}
          <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="no-print">
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate('/agent/tasks')}
              sx={{ fontWeight: 800, color: '#1e293b' }}
            >
              Terminal Dashboard
            </Button>
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<PrintIcon />} onClick={handlePrint} sx={{ borderRadius: '12px', fontWeight: 700 }}>Print Report</Button>
              <Button variant="contained" startIcon={<DownloadIcon />} sx={{ bgcolor: '#0d4689', borderRadius: '12px', fontWeight: 700 }}>Archive PDF</Button>
            </Stack>
          </Box>

          {/* Clinical Report Sheet */}
          <Paper sx={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 10px 40px rgba(0,0,0,0.04)' }}>
            {/* Brand Header */}
            <Box sx={{ bgcolor: '#0d4689', p: 4, color: 'white', position: 'relative' }}>
               <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                 <Box>
                   <Typography variant="h4" fontWeight={900} sx={{ letterSpacing: -1 }}>{reportData.formType.toUpperCase()}</Typography>
                   <Typography variant="subtitle1" sx={{ opacity: 0.8, fontWeight: 600 }}>OFFICIAL VERIFICATION FILING</Typography>
                 </Box>
                 <Box sx={{ textAlign: 'right' }}>
                   <Typography variant="h6" fontWeight={800}>#{reportData.caseId}</Typography>
                   <Chip 
                     label={reportData.status.toUpperCase()} 
                     sx={{ bgcolor: 'white', color: '#0d4689', fontWeight: 900, fontSize: '0.7rem', height: '24px' }} 
                   />
                 </Box>
               </Stack>
            </Box>

            <Box sx={{ p: 5 }}>
              {/* Metadata Grid */}
              <Box sx={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(4, 1fr)', 
                gap: 3, 
                mb: 6,
                p: 3,
                bgcolor: '#F8FAFC',
                borderRadius: '20px',
                border: '1px solid #f1f5f9'
              }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, display: 'block', mb: 0.5 }}>APPLICANT NAME</Typography>
                  <Typography variant="body1" fontWeight={800}>{reportData.borrowerName}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, display: 'block', mb: 0.5 }}>LOAN PRODUCT</Typography>
                  <Typography variant="body1" fontWeight={800}>{reportData.loanType}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, display: 'block', mb: 0.5 }}>FILING DATE</Typography>
                  <Typography variant="body1" fontWeight={800}>{new Date(reportData.submittedAt).toLocaleDateString()}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, display: 'block', mb: 0.5 }}>VERIFIED BY</Typography>
                  <Typography variant="body1" fontWeight={800}>{reportData.agentName}</Typography>
                </Box>
              </Box>

              {/* Findings Columns */}
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, mb: 6 }}>
                {Object.entries(reportData.data).map(([sectionTitle, sectionData], idx) => (
                  <Box key={idx} sx={{ breakInside: 'avoid' }}>
                    <Typography variant="subtitle1" fontWeight={900} sx={{ color: '#1e293b', pb: 1, mb: 2, borderBottom: '2px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: 1 }}>
                      {sectionTitle.toUpperCase()}
                    </Typography>
                    <Box sx={{ display: 'grid', gap: 2 }}>
                      {Object.entries(sectionData).map(([key, value]) => (
                        <Box key={key} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>{key}</Typography>
                          <Typography variant="body2" fontWeight={800} sx={{ color: '#1e293b' }}>
                            {typeof value === 'object' && value !== null 
                              ? JSON.stringify(value, null, 2) 
                              : value}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* Photo Evidence Section */}
              {reportData.photos && Object.keys(reportData.photos).length > 0 && (
                <Box sx={{ mt: 6 }}>
                  <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 4, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <PhotoCamera /> DATA EVIDENCE & GEO-STAMPING
                  </Typography>
                  
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3 }}>
                     {Object.entries(reportData.photos).map(([id, photo]) => (
                       photo && (
                         <Card key={id} variant="outlined" sx={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                           <CardMedia
                             component="img"
                             height="240"
                             image={photo.image}
                             alt={photo.label}
                             sx={{ objectFit: 'cover' }}
                           />
                           <CardContent sx={{ bgcolor: '#F8FAFC' }}>
                              <Typography variant="subtitle2" fontWeight={900} sx={{ mb: 1.5 }}>{photo.label.toUpperCase()}</Typography>
                              <Stack spacing={1.5}>
                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <LocationOn sx={{ fontSize: 16, color: '#0d4689' }} />
                                    <Typography variant="caption" fontWeight={700} sx={{ color: '#475569' }}>
                                      {photo.geolocation.latitude.toFixed(6)}, {photo.geolocation.longitude.toFixed(6)}
                                    </Typography>
                                 </Box>
                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Schedule sx={{ fontSize: 16, color: '#0d4689' }} />
                                    <Typography variant="caption" fontWeight={700} sx={{ color: '#475569' }}>
                                      {new Date(photo.capturedAt).toLocaleString()}
                                    </Typography>
                                 </Box>
                              </Stack>
                           </CardContent>
                         </Card>
                       )
                     ))}
                  </Box>
                </Box>
              )}

              {/* Verification Footer */}
              <Box sx={{ mt: 8, pt: 4, borderTop: '2px dashed #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                 <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, display: 'block', mb: 1 }}>DIGITAL STAMP</Typography>
                    <Box sx={{ p: 2, border: '2px solid #0d4689', borderRadius: '8px', color: '#0d4689' }}>
                      <Typography variant="body2" fontWeight={900}>KALOLYTICS SOLUTIONS</Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>ID: {reportData.caseId}-{Date.now().toString(36)}</Typography>
                    </Box>
                 </Box>
                 
                 {reportData.photos?.applicantSignature && (
                   <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, display: 'block', mb: 1 }}>APPLICANT SIGNATURE</Typography>
                      <img src={reportData.photos.applicantSignature} alt="Signature" style={{ maxHeight: '60px', filter: 'grayscale(1)' }} />
                      <Divider sx={{ mt: 0.5, mb: 0.5 }} />
                      <Typography variant="caption" sx={{ fontSize: '0.6rem', fontWeight: 700 }}>VERIFIED DIGITALLY</Typography>
                   </Box>
                 )}

                 <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" fontWeight={800} sx={{ color: '#1e293b' }}>Electronically Generated Report</Typography>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>No physical signature required</Typography>
                 </Box>
              </Box>
            </Box>
          </Paper>

          <style>{`
            @media print {
              .no-print { display: none !important; }
              body { background: white !important; padding: 0 !important; }
              .report-container { padding: 0 !important; }
              .MuiPaper-root { box-shadow: none !important; border: none !important; }
            }
          `}</style>
        </Container>
      </Box>
    </SimpleWizardLayout>
  );
}
