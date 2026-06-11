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
  Avatar
} from '@mui/material';
import { 
  Person as PersonIcon,
  Description as DescriptionIcon,
  AccountBalance as AccountBalanceIcon,
  CheckCircle as CheckCircleIcon,
  CloudUpload as CloudUploadIcon,
  InfoOutlined as InfoIcon
} from '@mui/icons-material';

export default function IndividualOnboarding() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    aadhaar: '',
    pan: '',
    bankName: '',
    ifsc: '',
    accountNumber: '',
    confirmAccountNumber: '',
    supportedFiTypes: [],
    serviceableCitiesCsv: '',
    serviceablePincodesCsv: '',
  });

  const steps = [
    { label: 'Personal Details', icon: <PersonIcon /> },
    { label: 'KYC Verification', icon: <DescriptionIcon /> },
    { label: 'Banking', icon: <AccountBalanceIcon /> },
    { label: 'Confirmation', icon: <CheckCircleIcon /> }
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
    formData.firstName &&
    formData.lastName &&
    formData.email &&
    formData.phone &&
    formData.pan &&
    formData.bankName &&
    formData.ifsc &&
    formData.accountNumber &&
    formData.accountNumber === formData.confirmAccountNumber;

  const handleSubmit = () => {
    if (!canSubmit) {
      alert('Please complete required fields and ensure account numbers match.');
      return;
    }
    alert(`Onboarding submitted for approval.\nName: ${formData.firstName} ${formData.lastName}`);
    try {
      window.close();
    } catch {
      window.location.href = '/bank-admin/onboard';
    }
  };

  const stepInfo = [
    "We need your basic identity information to start the enrollment process.",
    "Upload your government-issued identity documents for verification.",
    "Provide the bank account details where your commissions will be settled.",
    "Review your application and submit for final bank approval."
  ];

  return (
    <Box sx={{ 
      bgcolor: '#f8fafc', 
      minHeight: '100vh', 
      py: { xs: 4, md: 8 },
      backgroundImage: 'radial-gradient(at 0% 0%, rgba(13, 70, 137, 0.03) 0, transparent 50%), radial-gradient(at 50% 0%, rgba(16, 185, 129, 0.03) 0, transparent 50%)' 
    }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h3" fontWeight={900} color="#0d4689" sx={{ fontFamily: '"Poppins", sans-serif', letterSpacing: '-1px', mb: 1 }}>
            AGENT ONBOARDING
          </Typography>
          <Typography variant="h6" color="text.secondary" fontWeight={500} sx={{ opacity: 0.8 }}>
            Individual Partner Enrollment Portal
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
                  '& .MuiStepLabel-label.Mui-active': { color: '#0d4689', fontSize: '1rem' },
                  '& .MuiStepLabel-label.Mui-completed': { color: '#10b981' },
                  '& .MuiStepIcon-root': { width: 32, height: 32 },
                  '& .MuiStepIcon-root.Mui-active': { color: '#0d4689' },
                  '& .MuiStepIcon-root.Mui-completed': { color: '#10b981' }
                }}
              >
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel StepIconComponent={() => (
                      <Avatar sx={{ 
                        width: 32, 
                        height: 32, 
                        bgcolor: activeStep === index ? '#0d4689' : activeStep > index ? '#10b981' : '#e2e8f0',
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

              <Box sx={{ mt: 4, p: 2, bgcolor: '#f1f5f9', borderRadius: 3, border: '1px dashed #cbd5e1' }}>
                <Stack direction="row" spacing={1.5}>
                  <InfoIcon sx={{ color: '#0d4689', fontSize: 20 }} />
                  <Typography variant="caption" fontWeight={600} color="#475569">
                    {stepInfo[activeStep]}
                  </Typography>
                </Stack>
              </Box>
            </CardContent>
          </Card>

          {/* Main Form Area */}
          <Card sx={{ 
            borderRadius: 4, 
            boxShadow: '0 20px 50px rgba(13, 70, 137, 0.05)', 
            border: '1px solid #e2e8f0',
            overflow: 'visible'
          }}>
            <CardContent sx={{ p: { xs: 3, md: 6 } }}>
              
              {activeStep === 0 && (
                <Box sx={{ display: 'grid', gap: 4 }}>
                  <Box>
                    <Typography variant="h5" fontWeight={900} color="#1e293b" sx={{ mb: 1 }}>Personal Information</Typography>
                    <Typography variant="body2" color="text.secondary">Enter your legal details as per government records.</Typography>
                    <Divider sx={{ mt: 2 }} />
                  </Box>
                  
                  <Box sx={{ 
                    display: 'grid', 
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, 
                    gap: 3 
                  }}>
                    <TextField fullWidth label="First Name" value={formData.firstName} onChange={handleChange('firstName')} variant="outlined" placeholder="e.g. Rahul" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField fullWidth label="Last Name" value={formData.lastName} onChange={handleChange('lastName')} variant="outlined" placeholder="e.g. Sharma" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField fullWidth label="Email Address" value={formData.email} onChange={handleChange('email')} variant="outlined" placeholder="rahul@example.com" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField fullWidth label="Phone Number" value={formData.phone} onChange={handleChange('phone')} variant="outlined" placeholder="+91 9876543210" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <Box sx={{ gridColumn: 'span 2' }}>
                       <TextField fullWidth label="Permanent Address" value={formData.address} onChange={handleChange('address')} multiline rows={3} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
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
                    <Typography variant="h5" fontWeight={900} color="#1e293b" sx={{ mb: 1 }}>KYC Verification</Typography>
                    <Typography variant="body2" color="text.secondary">Securely upload your identification documents.</Typography>
                    <Divider sx={{ mt: 2 }} />
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                    <TextField fullWidth label="Aadhaar Number" value={formData.aadhaar} onChange={handleChange('aadhaar')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField fullWidth label="PAN Number" value={formData.pan} onChange={handleChange('pan')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    
                    <Box sx={{ gridColumn: 'span 2' }}>
                      <Paper sx={{ 
                        p: 4, 
                        border: '2px dashed #e2e8f0', 
                        borderRadius: 3, 
                        bgcolor: '#f8fafc',
                        textAlign: 'center',
                        transition: '0.2s',
                        '&:hover': { borderColor: '#0d4689', bgcolor: '#f0f7ff' }
                      }}>
                        <Avatar sx={{ bgcolor: '#0d4689', width: 56, height: 56, mx: 'auto', mb: 2 }}>
                          <CloudUploadIcon />
                        </Avatar>
                        <Typography variant="subtitle1" fontWeight={800}>Upload KYC Bundle</Typography>
                        <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2 }}>
                          Combine Aadhaar & PAN into a single PDF or upload high-res images.
                        </Typography>
                        <Button variant="outlined" sx={{ borderRadius: 2, fontWeight: 700 }}>Select Files</Button>
                      </Paper>
                    </Box>
                  </Box>
                </Box>
              )}

              {activeStep === 2 && (
                <Box sx={{ display: 'grid', gap: 4 }}>
                  <Box>
                    <Typography variant="h5" fontWeight={900} color="#1e293b" sx={{ mb: 1 }}>Settlement Account</Typography>
                    <Typography variant="body2" color="text.secondary">Bank details for commission payouts and reimbursements.</Typography>
                    <Divider sx={{ mt: 2 }} />
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                    <TextField fullWidth label="Bank Name" value={formData.bankName} onChange={handleChange('bankName')} placeholder="e.g. HDFC Bank" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField fullWidth label="IFSC Code" value={formData.ifsc} onChange={handleChange('ifsc')} placeholder="HDFC0001234" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <Box sx={{ gridColumn: 'span 2' }}>
                       <TextField fullWidth label="Account Number" value={formData.accountNumber} onChange={handleChange('accountNumber')} placeholder="501XXXXXXXXXXXX" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    </Box>
                    <Box sx={{ gridColumn: 'span 2' }}>
                       <TextField fullWidth label="Confirm Account Number" value={formData.confirmAccountNumber} onChange={handleChange('confirmAccountNumber')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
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
                    <CheckCircleIcon sx={{ fontSize: 50 }} />
                  </Box>
                  <Typography variant="h4" fontWeight={900} color="#1e293b" sx={{ mb: 2 }}>Ready to Submit</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 450, mx: 'auto' }}>
                    Your application data has been validated. Please ensure all details are correct before finishing the onboarding.
                  </Typography>

                  <Paper variant="outlined" sx={{ p: 4, borderRadius: 4, textAlign: 'left', bgcolor: '#f8fafc' }}>
                    <Typography variant="subtitle2" fontWeight={800} color="#0d4689" gutterBottom>Enrollment Agreement</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                      I hereby authorize the bank to perform background checks and verify my identity records through provided documents. I agree to the terms of engagement as a Field Partner.
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#10b981' }} />
                      <Typography variant="caption" fontWeight={700}>System validated IP check successful</Typography>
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
                    bgcolor: '#0d4689', 
                    px: 6, 
                    py: 1.5, 
                    borderRadius: 2, 
                    fontWeight: 800,
                    boxShadow: '0 10px 20px rgba(13, 70, 137, 0.2)',
                    '&:hover': { bgcolor: '#0a3a72', boxShadow: '0 15px 30px rgba(13, 70, 137, 0.3)' }
                  }}
                >
                  {activeStep === steps.length - 1 ? 'FINISH & SUBMIT' : 'NEXT STEP'}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
