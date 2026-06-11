import { useMemo, useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Stack, 
  Stepper, 
  Step, 
  StepLabel,
  TextField,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Avatar,
  Chip
} from '@mui/material';
import { 
  Business as BusinessIcon,
  CheckCircle as CheckCircleIcon,
  CloudUpload as CloudUploadIcon,
  Gavel as GavelIcon,
  Security as SecurityIcon,
  Assignment as AssignmentIcon,
  InfoOutlined as InfoIcon
} from '@mui/icons-material';

export default function CompanyOnboarding() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    companyName: '',
    incorporationDate: '',
    constitutionType: '',
    registeredAddress: '',
    gstin: '',
    pan: '',
    signatoryName: '',
    signatoryEmail: '',
    signatoryPhone: '',
    supportedFiTypes: [],
    serviceableCitiesCsv: '',
    serviceablePincodesCsv: '',
  });

  const steps = [
    { label: 'Firm Identity', icon: <BusinessIcon /> },
    { label: 'Compliance Details', icon: <GavelIcon /> },
    { label: 'Authorized Signatory', icon: <AssignmentIcon /> },
    { label: 'Review & Submit', icon: <SecurityIcon /> }
  ];

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const fiTypes = useMemo(() => ['FI', 'Valuation', 'Legal', 'PD', 'FCU'], []);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const parseCsv = (value) => {
    return String(value || '')
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean);
  };

  const canSubmit =
    formData.companyName &&
    formData.pan &&
    formData.signatoryName &&
    formData.signatoryEmail &&
    formData.signatoryPhone;

  const handleSubmit = () => {
    if (!canSubmit) {
      alert('Please complete required fields before submission.');
      return;
    }
    alert(`Company onboarding submitted for scrutiny.\nCompany: ${formData.companyName}`);
    try {
      window.close();
    } catch {
      window.location.href = '/bank-admin/onboard';
    }
  };

  const stepInfo = [
    "We need your registered company information to identify your business entity.",
    "Statutory records like GST and PAN are required for regulatory compliance.",
    "Provide details of the person legally authorized to sign agreements on behalf of the firm.",
    "Carefully review all company data before initializing the digital scrutiny protocol."
  ];

  return (
    <Box sx={{ 
      bgcolor: '#f8fafc', 
      minHeight: '100vh', 
      py: { xs: 4, md: 8 },
      backgroundImage: 'radial-gradient(at 0% 0%, rgba(16, 185, 129, 0.03) 0, transparent 50%), radial-gradient(at 50% 0%, rgba(13, 70, 137, 0.03) 0, transparent 50%)' 
    }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h3" fontWeight={900} color="#065f46" sx={{ fontFamily: '"Poppins", sans-serif', letterSpacing: '-1px', mb: 1 }}>
            AGENCY REGISTRATION
          </Typography>
          <Typography variant="h6" color="text.secondary" fontWeight={500} sx={{ opacity: 0.8 }}>
            Corporate Partner Enrollment Interface
          </Typography>
        </Box>

        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', lg: '350px 1fr' }, 
          gap: 4,
          alignItems: 'start'
        }}>
          
          {/* Left Navigation Card */}
          <Card sx={{ 
            borderRadius: 4, 
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)', 
            border: '1px solid #e2e8f0',
            position: { lg: 'sticky' },
            top: 40
          }}>
            <CardContent sx={{ p: 4 }}>
              <Stepper 
                activeStep={activeStep} 
                orientation="vertical"
                sx={{
                  '& .MuiStepLabel-label': { fontWeight: 700, fontSize: '0.9rem', color: '#64748b' },
                  '& .MuiStepLabel-label.Mui-active': { color: '#059669', fontSize: '1rem' },
                  '& .MuiStepLabel-label.Mui-completed': { color: '#0d4689' },
                  '& .MuiStepIcon-root': { width: 32, height: 32 },
                  '& .MuiStepIcon-root.Mui-active': { color: '#10b981' },
                  '& .MuiStepIcon-root.Mui-completed': { color: '#0d4689' }
                }}
              >
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel StepIconComponent={() => (
                      <Avatar sx={{ 
                        width: 32, 
                        height: 32, 
                        bgcolor: activeStep === index ? '#10b981' : activeStep > index ? '#0d4689' : '#e2e8f0',
                        fontSize: '0.9rem',
                        fontWeight: 700
                      }}>
                        {activeStep > index ? <CheckCircleIcon sx={{ fontSize: 18 }} /> : index + 1}
                      </Avatar>
                    )}>
                      {step.label}
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>

              <Box sx={{ mt: 4, p: 2, bgcolor: '#f0fdf4', borderRadius: 3, border: '1px dashed #bbf7d0' }}>
                <Stack direction="row" spacing={1.5}>
                  <InfoIcon sx={{ color: '#059669', fontSize: 20 }} />
                  <Typography variant="caption" fontWeight={600} color="#166534">
                    {stepInfo[activeStep]}
                  </Typography>
                </Stack>
              </Box>

              <Divider sx={{ my: 3 }} />
              
              <Stack spacing={2}>
                 <Box>
                    <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', fontWeight: 800 }}>ESTIMATED TIME</Typography>
                    <Typography variant="body2" fontWeight={700}>~15 Minutes</Typography>
                 </Box>
                 <Box>
                    <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', fontWeight: 800 }}>SECURITY RANK</Typography>
                    <Chip label="Level 4 (Audit)" size="small" sx={{ bgcolor: '#0d4689', color: 'white', fontWeight: 800, mt: 0.5 }} />
                 </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Main Form Area */}
          <Card sx={{ 
            borderRadius: 4, 
            boxShadow: '0 20px 50px rgba(16, 185, 129, 0.05)', 
            border: '1px solid #e2e8f0',
            overflow: 'visible'
          }}>
            <CardContent sx={{ p: { xs: 3, md: 6 } }}>
              
              {activeStep === 0 && (
                <Box sx={{ display: 'grid', gap: 4 }}>
                  <Box>
                    <Typography variant="h5" fontWeight={900} color="#1e293b" sx={{ mb: 1 }}>Firm Specifications</Typography>
                    <Typography variant="body2" color="text.secondary">Register your enterprise with official incorporation data.</Typography>
                    <Divider sx={{ mt: 2 }} />
                  </Box>
                  
                  <Box sx={{ 
                    display: 'grid', 
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, 
                    gap: 3 
                  }}>
                    <Box sx={{ gridColumn: 'span 2' }}>
                      <TextField fullWidth label="Registered Company Name" value={formData.companyName} onChange={handleChange('companyName')} variant="outlined" placeholder="e.g. Acme Audit Services Pvt Ltd" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    </Box>
                    <TextField fullWidth label="Incorporation Date" value={formData.incorporationDate} onChange={handleChange('incorporationDate')} type="date" InputLabelProps={{ shrink: true }} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <FormControl fullWidth variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
                      <InputLabel>Constitution Type</InputLabel>
                      <Select label="Constitution Type" value={formData.constitutionType} onChange={handleChange('constitutionType')}>
                        <MenuItem value="pvt">Private Limited</MenuItem>
                        <MenuItem value="llp">LLP</MenuItem>
                        <MenuItem value="prop">Proprietorship</MenuItem>
                      </Select>
                    </FormControl>
                    <Box sx={{ gridColumn: 'span 2' }}>
                       <TextField fullWidth label="Registered Office Address" value={formData.registeredAddress} onChange={handleChange('registeredAddress')} multiline rows={2} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    </Box>
                    <Box sx={{ gridColumn: 'span 2' }}>
                      <FormControl fullWidth variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
                        <InputLabel>FI Types Supported</InputLabel>
                        <Select
                          multiple
                          label="FI Types Supported"
                          value={formData.supportedFiTypes}
                          onChange={handleChange('supportedFiTypes')}
                        >
                          {fiTypes.map((t) => (
                            <MenuItem key={t} value={t}>
                              {t}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                    <TextField
                      fullWidth
                      label="Serviceable Cities (comma-separated)"
                      value={formData.serviceableCitiesCsv}
                      onChange={handleChange('serviceableCitiesCsv')}
                      placeholder="e.g. Mumbai, Pune"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                    <TextField
                      fullWidth
                      label="Serviceable Pincodes (comma-separated)"
                      value={formData.serviceablePincodesCsv}
                      onChange={handleChange('serviceablePincodesCsv')}
                      placeholder="e.g. 400053, 400001"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                  </Box>
                </Box>
              )}

              {activeStep === 1 && (
                <Box sx={{ display: 'grid', gap: 4 }}>
                  <Box>
                    <Typography variant="h5" fontWeight={900} color="#1e293b" sx={{ mb: 1 }}>Compliance & Statutory</Typography>
                    <Typography variant="body2" color="text.secondary">Tax identification and certificate validation.</Typography>
                    <Divider sx={{ mt: 2 }} />
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                    <TextField fullWidth label="GSTIN Number" value={formData.gstin} onChange={handleChange('gstin')} variant="outlined" placeholder="22AAAAA0000A1Z5" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField fullWidth label="Company PAN" value={formData.pan} onChange={handleChange('pan')} variant="outlined" placeholder="ABCDE1234F" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    
                    <Box sx={{ gridColumn: 'span 2' }}>
                      <Paper sx={{ 
                        p: 4, 
                        border: '2px dashed #e2e8f0', 
                        borderRadius: 3, 
                        bgcolor: '#f8fafc',
                        textAlign: 'center',
                        transition: '0.2s',
                        '&:hover': { borderColor: '#10b981', bgcolor: '#f0fdf4' }
                      }}>
                        <Avatar sx={{ bgcolor: '#10b981', width: 56, height: 56, mx: 'auto', mb: 2 }}>
                          <CloudUploadIcon />
                        </Avatar>
                        <Typography variant="subtitle1" fontWeight={800}>Certificate of Incorporation</Typography>
                        <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2 }}>
                          Upload the scanned copy of your firm's registration certificate (PDF only).
                        </Typography>
                        <Button variant="outlined" color="success" sx={{ borderRadius: 2, fontWeight: 700 }}>Upload Certificate</Button>
                      </Paper>
                    </Box>
                  </Box>
                </Box>
              )}

              {activeStep === 2 && (
                <Box sx={{ display: 'grid', gap: 4 }}>
                  <Box>
                    <Typography variant="h5" fontWeight={900} color="#1e293b" sx={{ mb: 1 }}>Authorized Signatory</Typography>
                    <Typography variant="body2" color="text.secondary">Details of the person legally authorized to sign for the firm.</Typography>
                    <Divider sx={{ mt: 2 }} />
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                    <TextField fullWidth label="Full Name of Signatory" value={formData.signatoryName} onChange={handleChange('signatoryName')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField fullWidth label="DIN / Identity Number" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField fullWidth label="Official Contact Phone" value={formData.signatoryPhone} onChange={handleChange('signatoryPhone')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <Box sx={{ gridColumn: 'span 2' }}>
                       <TextField fullWidth label="Official Contact Email" value={formData.signatoryEmail} onChange={handleChange('signatoryEmail')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    </Box>
                  </Box>
                </Box>
              )}

              {activeStep === 3 && (
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ 
                    width: 100, 
                    height: 100, 
                    bgcolor: '#ecfdf5', 
                    color: '#10b981', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    mx: 'auto', 
                    mb: 3,
                    boxShadow: '0 10px 20px rgba(16, 185, 129, 0.1)'
                  }}>
                    <SecurityIcon sx={{ fontSize: 50 }} />
                  </Box>
                  <Typography variant="h4" fontWeight={900} color="#1e293b" sx={{ mb: 2 }}>Submission Protocol</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 450, mx: 'auto' }}>
                    You are initializing the corporate scrutiny process. The bank will verify the company records against global databases.
                  </Typography>

                  <Paper variant="outlined" sx={{ p: 4, borderRadius: 4, textAlign: 'left', bgcolor: '#f8fafc' }}>
                    <Typography variant="subtitle2" fontWeight={800} color="#065f46" gutterBottom>Corporate Digital Scrutiny Protocol</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                       By clicking submit, the firm agrees to the digital scrutiny protocol and allows background checks on all listed directors and signatories.
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#10b981' }} />
                      <Typography variant="caption" fontWeight={700}>Entity Data scrubbing enabled</Typography>
                    </Stack>
                  </Paper>
                </Box>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 8 }}>
                <Button 
                  disabled={activeStep === 0} 
                  onClick={handleBack}
                  sx={{ 
                    px: 4, 
                    py: 1.5, 
                    borderRadius: 2, 
                    fontWeight: 800,
                    color: '#64748b'
                  }}
                >
                  PREVIOUS
                </Button>
                <Button 
                  variant="contained" 
                  onClick={activeStep === steps.length - 1 ? handleSubmit : handleNext}
                  sx={{ 
                    bgcolor: '#10b981', 
                    px: 6, 
                    py: 1.5, 
                    borderRadius: 2, 
                    fontWeight: 800,
                    boxShadow: '0 10px 20px rgba(16, 185, 129, 0.2)',
                    '&:hover': { bgcolor: '#059669', boxShadow: '0 15px 30px rgba(16, 185, 129, 0.3)' }
                  }}
                >
                  {activeStep === steps.length - 1 ? 'SUBMIT FOR SCRUTINY' : 'NEXT STEP'}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
