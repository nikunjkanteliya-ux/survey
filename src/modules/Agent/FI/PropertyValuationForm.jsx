import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  Stepper,
  Step,
  StepLabel,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Paper,
  IconButton
} from '@mui/material';
import { 
  ArrowBack,
  CameraAlt,
  CheckCircle,
  Calculate,
  Send,
  Home,
  QuestionAnswer,
  Save as SaveIcon,
  Search,
  Straighten,
  TrendingUp,
  AddAPhoto,
  AssignmentTurnedIn
} from '@mui/icons-material';
import WizardLayout from '../../../components/WizardLayout';

import PhotoCaptureWithGeo from '../../../components/PhotoCaptureWithGeo';
import AutosaveIndicator from '../../../components/AutosaveIndicator';
import QueryDialog from '../../../components/QueryDialog';
import useAutosave from '../../../hooks/useAutosave';
import { emitAuditEvent } from '../../../los/audit';
import { mockCases } from '../../../los/mockCases';
import { countOpenQueries } from '../../../los/queries';
import toast from 'react-hot-toast';
import SubmissionReceipt from '../../../components/SubmissionReceipt';

export default function PropertyValuationForm() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [photoCaptureOpen, setPhotoCaptureOpen] = useState(false);
  const [currentPhotoType, setCurrentPhotoType] = useState(null);
  const [queryDialogOpen, setQueryDialogOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const effectiveCaseId = caseId || 'FI-1001';
  const rawCase = mockCases.find(c => c.id === effectiveCaseId) || mockCases[0];
  
  const caseData = {
    id: rawCase.id,
    applicantName: rawCase.borrowerName || 'N/A',
    pincode: rawCase.pincode
  };

  const [formData, setFormData] = useState({
    propertyType: '',
    occupancyStatus: '',
    ageOfBuilding: '',
    landAreaLength: '',
    landAreaWidth: '',
    landAreaTotal: 0,
    builtUpAreaLength: '',
    builtUpAreaWidth: '',
    builtUpAreaTotal: 0,
    marketRatePerSqFt: '',
    guidelineRatePerSqFt: '',
    marketValue: 0,
    forcedSaleValue: 0,
    photos: {
      property_front: null,
      property_side: null,
      surroundings: null,
      interior: null
    },
    valuationRemarks: '',
    recommendation: ''
  });

  const steps = [
    { label: 'Property Inspection', icon: Search },
    { label: 'Area Measurement', icon: Straighten },
    { label: 'Market Valuation', icon: TrendingUp },
    { label: 'Photo Documentation', icon: AddAPhoto },
    { label: 'Final Report', icon: AssignmentTurnedIn }
  ];

  const photoRequirements = [
    { id: 'property_front', label: 'Property - Front View', required: true },
    { id: 'property_side', label: 'Property - Side View', required: true },
    { id: 'surroundings', label: 'Surroundings', required: false },
    { id: 'interior', label: 'Interior View', required: false }
  ];

  const calculateDerivedValues = (data) => {
    const newData = { ...data };
    if (data.landAreaLength && data.landAreaWidth) {
      newData.landAreaTotal = parseFloat(data.landAreaLength) * parseFloat(data.landAreaWidth);
    }
    if (data.builtUpAreaLength && data.builtUpAreaWidth) {
      newData.builtUpAreaTotal = parseFloat(data.builtUpAreaLength) * parseFloat(data.builtUpAreaWidth);
    }
    if (newData.builtUpAreaTotal && data.marketRatePerSqFt) {
      newData.marketValue = newData.builtUpAreaTotal * parseFloat(data.marketRatePerSqFt);
      newData.forcedSaleValue = newData.marketValue * 0.8;
    }
    return newData;
  };

  const handleChange = (field, value) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      return calculateDerivedValues(updated);
    });
  };

  const saveFormData = async (data) => {
    localStorage.setItem(`valuation_form_${caseData.id}`, JSON.stringify(data));
  };

  const { isSaving, lastSaved, error: autosaveError } = useAutosave(
    saveFormData,
    formData,
    { delay: 3000 }
  );

  const handlePhotoCapture = (photoData) => {
    setFormData(prev => ({
      ...prev,
      photos: {
        ...prev.photos,
        [currentPhotoType]: photoData
      }
    }));
    setPhotoCaptureOpen(false);
  };

  const validateStep = (step) => {
    switch(step) {
      case 0: return formData.propertyType && formData.occupancyStatus;
      case 1: return formData.landAreaTotal > 0 && formData.builtUpAreaTotal > 0;
      case 2: return formData.marketRatePerSqFt > 0;
      case 3: 
        const requiredPhotos = photoRequirements.filter(p => p.required);
        return requiredPhotos.every(p => formData.photos[p.id]);
      case 4: return formData.recommendation && formData.valuationRemarks;
      default: return true;
    }
  };

  const canSubmit = () => steps.every((_, index) => validateStep(index));

  const handleSubmit = () => {
    // Check for open queries
    const openQueries = countOpenQueries(caseData.id);
    if (openQueries > 0) {
      toast.error(`Cannot submit: ${openQueries} unresolved ${openQueries === 1 ? 'query' : 'queries'} exist on this case. Please resolve all queries before submission.`);
      return;
    }

    if (!canSubmit()) {
      toast.error('Please complete all required fields');
      return;
    }

    if (canSubmit()) {
      // Save comprehensive report data
      const reportData = {
        caseId: caseData.id,
        submittedAt: new Date().toISOString(),
        submittedBy: 'VALUATION_AGENT_1',
        agentName: 'Valuator Name',
        status: 'Submitted',
        borrowerName: caseData.applicantName,
        loanType: 'Home Loan',
        amount: 2500000,
        formType: 'Property Valuation Report',
        data: {
          'Property Details': {
            'Property Type': formData.propertyType,
            'Occupancy Status': formData.occupancyStatus,
            'Age of Building': formData.ageOfBuilding + ' years'
          },
          'Area Measurements': {
            'Land Area': formData.landAreaTotal.toLocaleString() + ' Sq.Ft',
            'Built-up Area': formData.builtUpAreaTotal.toLocaleString() + ' Sq.Ft',
            'Land Dimensions': `${formData.landAreaLength} × ${formData.landAreaWidth} ft`,
            'Built-up Dimensions': `${formData.builtUpAreaLength} × ${formData.builtUpAreaWidth} ft`
          },
          'Market Valuation': {
            'Market Rate per Sq.Ft': '₹' + parseFloat(formData.marketRatePerSqFt).toLocaleString(),
            'Guideline Rate per Sq.Ft': '₹' + parseFloat(formData.guidelineRatePerSqFt || 0).toLocaleString(),
            'Total Market Value': '₹' + formData.marketValue.toLocaleString(),
            'Forced Sale Value (80%)': '₹' + formData.forcedSaleValue.toLocaleString()
          },
          'Final Assessment': {
            'Recommendation': formData.recommendation,
            'Detailed Remarks': formData.valuationRemarks
          }
        },
        photos: formData.photos
      };

      // Save to localStorage for report page
      localStorage.setItem(`form_report_${caseData.id}`, JSON.stringify(reportData));

      emitAuditEvent({
        caseId: caseData.id,
        action: 'PROPERTY_VALUATION_SUBMITTED',
        meta: {
          marketValue: formData.marketValue,
          builtUpArea: formData.builtUpAreaTotal,
          recommendation: formData.recommendation
        }
      });
      
      // Navigate to receipt
      toast.success('Verification submitted to agency successfully!');
    setReceiptOpen(true);
    }
  };

  return (
    <>
      <WizardLayout
        steps={steps}
        currentStep={activeStep}
        title={`${caseData.id} | ${caseData.applicantName}`}
        formType="Property Valuation Report"
        onRaiseQuery={() => setQueryDialogOpen(true)}
        quickSummary={
          <Stack spacing={1.5}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" fontWeight={600}>Photos</Typography>
              <Typography variant="caption" fontWeight={800}>
                {Object.values(formData.photos).filter(p => p).length}/{photoRequirements.filter(p => p.required).length}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" fontWeight={600}>Current Step</Typography>
              <Typography variant="caption" fontWeight={800} color={validateStep(activeStep) ? 'success.main' : 'warning.main'}>
                {validateStep(activeStep) ? 'Complete' : 'Incomplete'}
              </Typography>
            </Box>
            {formData.marketValue > 0 && (
              <Box sx={{ mt: 2, p: 2, bgcolor: '#f0f9ff', borderRadius: '12px' }}>
                <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5 }}>ESTIMATED VALUE</Typography>
                <Typography variant="h6" fontWeight={900} color="#0d4689">₹ {formData.marketValue.toLocaleString()}</Typography>
              </Box>
            )}
          </Stack>
        }
        footer={
          <Stack direction="row" spacing={1} justifyContent="space-between" alignItems="center" width="100%">
            <Button 
              disabled={activeStep === 0} 
              onClick={() => setActiveStep(prev => prev - 1)} 
              variant="text" 
              sx={{ fontWeight: 800, color: '#64748b', minWidth: 'auto', px: { xs: 1, sm: 2 } }}
            >
              Previous Phase
            </Button>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <AutosaveIndicator isSaving={isSaving} lastSaved={lastSaved} error={autosaveError} />
              </Box>
              {activeStep < steps.length - 1 ? (
                <Button variant="contained" onClick={() => setActiveStep(prev => prev + 1)} disabled={!validateStep(activeStep)} sx={{ bgcolor: '#0d4689', px: { xs: 2, sm: 6 }, fontWeight: 800, borderRadius: '12px', whiteSpace: 'nowrap' }}>
                  Save & Continue
                </Button>
              ) : (
                <Button variant="contained" onClick={handleSubmit} startIcon={<CheckCircle />} sx={{ bgcolor: '#059669', px: { xs: 2, sm: 6 }, fontWeight: 800, borderRadius: '12px', '&:hover': { bgcolor: '#047857' }, whiteSpace: 'nowrap' }}>
                  Final Submission
                </Button>
              )}
            </Stack>
          </Stack>
        }
      >
        <Box sx={{ 
          minHeight: '400px',
          '& .MuiOutlinedInput-root': { borderRadius: '12px' },
          '& .MuiInputLabel-root': { fontWeight: 500 }
        }}>
          {activeStep === 0 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl fullWidth required>
                      <InputLabel>Property Type</InputLabel>
                      <Select value={formData.propertyType} label="Property Type" onChange={(e) => handleChange('propertyType', e.target.value)}>
                        <MenuItem value="residential">Residential House</MenuItem>
                        <MenuItem value="apartment">Apartment/Flat</MenuItem>
                        <MenuItem value="commercial">Commercial Building</MenuItem>
                        <MenuItem value="plot">Vacant Plot</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth required>
                      <InputLabel>Occupancy Status</InputLabel>
                      <Select value={formData.occupancyStatus} label="Occupancy Status" onChange={(e) => handleChange('occupancyStatus', e.target.value)}>
                        <MenuItem value="self">Self Occupied</MenuItem>
                        <MenuItem value="tenant">Tenanted</MenuItem>
                        <MenuItem value="vacant">Vacant</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth label="Age of Building (Years)" type="number" value={formData.ageOfBuilding} onChange={(e) => handleChange('ageOfBuilding', e.target.value)} />
                  </Box>
                )}

                {activeStep === 1 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <Box sx={{ display: 'grid', gap: 3, p: 3, bgcolor: '#F1F5F9', borderRadius: '16px' }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Calculate sx={{ color: '#0d4689' }} />
                        <Typography variant="subtitle2" color="#0d4689" fontWeight={800}>LAND / PLOT AREA</Typography>
                      </Stack>
                      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto 1fr auto 1fr' }, alignItems: 'center', gap: 2 }}>
                        <TextField fullWidth label="Length (ft)" type="number" value={formData.landAreaLength} onChange={(e) => handleChange('landAreaLength', e.target.value)} />
                        <Typography sx={{ fontWeight: 700, textAlign: 'center' }}>×</Typography>
                        <TextField fullWidth label="Width (ft)" type="number" value={formData.landAreaWidth} onChange={(e) => handleChange('landAreaWidth', e.target.value)} />
                        <Typography sx={{ fontWeight: 700, textAlign: 'center' }}>=</Typography>
                        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: '12px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
                          <Typography variant="caption" sx={{ color: '#64748B', display: 'block' }}>TOTAL</Typography>
                          <Typography variant="h6" fontWeight={800} color="#0d4689">{formData.landAreaTotal.toLocaleString()} Sq.Ft</Typography>
                        </Box>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'grid', gap: 3, p: 3, bgcolor: '#F0F9FF', borderRadius: '16px' }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Home sx={{ color: '#0d4689' }} />
                        <Typography variant="subtitle2" color="#0d4689" fontWeight={800}>BUILT-UP AREA</Typography>
                      </Stack>
                      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto 1fr auto 1fr' }, alignItems: 'center', gap: 2 }}>
                        <TextField fullWidth label="Length (ft)" type="number" value={formData.builtUpAreaLength} onChange={(e) => handleChange('builtUpAreaLength', e.target.value)} />
                        <Typography sx={{ fontWeight: 700, textAlign: 'center' }}>×</Typography>
                        <TextField fullWidth label="Width (ft)" type="number" value={formData.builtUpAreaWidth} onChange={(e) => handleChange('builtUpAreaWidth', e.target.value)} />
                        <Typography sx={{ fontWeight: 700, textAlign: 'center' }}>=</Typography>
                        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: '12px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
                          <Typography variant="caption" sx={{ color: '#64748B', display: 'block' }}>TOTAL</Typography>
                          <Typography variant="h6" fontWeight={800} color="#0d4689">{formData.builtUpAreaTotal.toLocaleString()} Sq.Ft</Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                )}

                {activeStep === 2 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                      <TextField fullWidth required label="Market Rate (per Sq.Ft)" type="number" InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }} value={formData.marketRatePerSqFt} onChange={(e) => handleChange('marketRatePerSqFt', e.target.value)} />
                      <TextField fullWidth label="Guideline Rate (per Sq.Ft)" type="number" InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }} value={formData.guidelineRatePerSqFt} onChange={(e) => handleChange('guidelineRatePerSqFt', e.target.value)} />
                    </Box>
                    <Box sx={{ p: 4, bgcolor: '#0F172A', color: 'white', borderRadius: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.2)' }}>
                      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
                        <Box>
                          <Typography variant="subtitle2" sx={{ opacity: 0.7, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#38BDF8' }} />
                            ESTIMATED MARKET VALUE
                          </Typography>
                          <Typography variant="h3" fontWeight={800} sx={{ color: '#38BDF8' }}>₹ {formData.marketValue.toLocaleString()}</Typography>
                        </Box>
                        <Box sx={{ borderLeft: { md: '1px solid rgba(255,255,255,0.1)' }, pl: { md: 4 } }}>
                          <Typography variant="subtitle2" sx={{ opacity: 0.7, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#F87171' }} />
                            FORCED SALE VALUE (80%)
                          </Typography>
                          <Typography variant="h3" fontWeight={800} sx={{ color: '#F87171' }}>₹ {formData.forcedSaleValue.toLocaleString()}</Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                )}

                {activeStep === 3 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                    {photoRequirements.map((photo) => (
                      <Paper key={photo.id} variant="outlined" sx={{ p: 3, borderRadius: '20px', border: '2px solid #f1f5f9', transition: '0.3s', '&:hover': { borderColor: '#0d4689' } }}>
                        <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 2 }}>{photo.label}</Typography>
                        {formData.photos[photo.id] ? (
                          <Box sx={{ textAlign: 'center' }}>
                            <CheckCircle sx={{ color: '#059669', fontSize: 32, mb: 1 }} />
                            <Typography variant="caption" sx={{ display: 'block', fontWeight: 900, color: '#059669', mb: 1 }}>CAPTURED & STAMPED</Typography>
                            <Box sx={{ bgcolor: '#f8fafc', p: 1.5, borderRadius: '12px', border: '1px solid #e2e8f0', mb: 2 }}>
                              <Typography variant="caption" sx={{ color: '#64748b', display: 'block', fontSize: '0.6rem', fontWeight: 800 }}>COORDINATES</Typography>
                              <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>
                                {formData.photos[photo.id].geolocation.latitude.toFixed(6)}, {formData.photos[photo.id].geolocation.longitude.toFixed(6)}
                              </Typography>
                            </Box>
                            <Button size="small" variant="text" sx={{ fontWeight: 800, color: '#64748b' }} onClick={() => { setCurrentPhotoType(photo.id); setPhotoCaptureOpen(true); }}>Retake Photo</Button>
                          </Box>
                        ) : (
                          <Button fullWidth variant="outlined" startIcon={<CameraAlt />} onClick={() => { setCurrentPhotoType(photo.id); setPhotoCaptureOpen(true); }} sx={{ py: 3, borderStyle: 'dashed', borderWidth: '2px', borderRadius: '12px', fontWeight: 700 }}>Capture Now</Button>
                        )}
                      </Paper>
                    ))}
                  </Box>
                )}

                {activeStep === 4 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl fullWidth required>
                      <InputLabel>Overall Recommendation</InputLabel>
                      <Select value={formData.recommendation} label="Overall Recommendation" onChange={(e) => handleChange('recommendation', e.target.value)}>
                        <MenuItem value="low_risk">Recommended (Low Risk)</MenuItem>
                        <MenuItem value="medium_risk">Recommended with Caveats (Medium Risk)</MenuItem>
                        <MenuItem value="high_risk">Not Recommended (High Risk)</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth multiline rows={6} label="Detailed Valuation Remarks" placeholder="Add any additional context regarding the property valuation, market trends in the area, or specific risk factors noticed..." value={formData.valuationRemarks} onChange={(e) => handleChange('valuationRemarks', e.target.value)} sx={{ gridColumn: '1 / -1' }} />
                  </Box>
                )}
        </Box>
      </WizardLayout>

      {photoCaptureOpen && (
        <PhotoCaptureWithGeo
          open={photoCaptureOpen}
          onClose={() => setPhotoCaptureOpen(false)}
          onCapture={handlePhotoCapture}
          expectedPincode={caseData.pincode}
        />
      )}

      {/* Query Dialog */}
      <QueryDialog
        open={queryDialogOpen}
        onClose={() => setQueryDialogOpen(false)}
        caseId={caseData.id}
        onQueryCreated={() => {
          toast.success('Query raised successfully!');
        }}
      />

      <SubmissionReceipt 
        open={receiptOpen} 
        onClose={() => { setReceiptOpen(false); navigate(-1); }}
        data={JSON.parse(localStorage.getItem(`form_report_${caseData.id}`)) || {}}
      />
    </>
  );
}
