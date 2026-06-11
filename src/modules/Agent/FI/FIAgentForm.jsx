import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Avatar,
  IconButton,
  Stack,
  Stepper,
  Step,
  StepLabel,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Divider,
  Chip,
  Paper
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import SaveIcon from '@mui/icons-material/Save';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import SendIcon from '@mui/icons-material/Send';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import WorkIcon from '@mui/icons-material/Work';
import MapIcon from '@mui/icons-material/Map';
import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import WizardLayout from '../../../components/WizardLayout';

import PhotoCaptureWithGeo from '../../../components/PhotoCaptureWithGeo';
import AutosaveIndicator from '../../../components/AutosaveIndicator';
import QueryDialog from '../../../components/QueryDialog';
import useAutosave from '../../../hooks/useAutosave';
import { emitAuditEvent } from '../../../los/audit';
import { getUser } from '../../../los/rbac';
import toast from 'react-hot-toast';
import { mockCases } from '../../../los/mockCases';
import { countOpenQueries } from '../../../los/queries';
import SubmissionReceipt from '../../../components/SubmissionReceipt';

import { useRef, useEffect } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import HistoryIcon from '@mui/icons-material/History';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';

const SignaturePad = ({ onSave }) => {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
  }, []);

  const startDrawing = (e) => {
    isDrawing.current = true;
    const { offsetX, offsetY } = e.nativeEvent;
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
  };

  const draw = (e) => {
    if (!isDrawing.current) return;
    const { offsetX, offsetY } = e.nativeEvent;
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    isDrawing.current = false;
    onSave(canvasRef.current.toDataURL());
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onSave(null);
  };

  return (
    <Box sx={{ border: '2px dashed #cbd5e1', borderRadius: '12px', bgcolor: 'white', overflow: 'hidden', width: '100%', maxWidth: 400 }}>
      <canvas
        ref={canvasRef}
        width={400}
        height={150}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        style={{ cursor: 'crosshair', width: '100%', height: '150px', touchAction: 'none' }}
      />
      <Box sx={{ p: 1, borderTop: '1px solid #e2e8f0', textAlign: 'right' }}>
        <Button size="small" onClick={clear}>Clear</Button>
      </Box>
    </Box>
  );
};

export default function FIAgentForm() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [photoCaptureOpen, setPhotoCaptureOpen] = useState(false);
  const [currentPhotoType, setCurrentPhotoType] = useState(null);
  const [aiSuggestion, setAiSuggestion] = useState({ risk: 'low', recommendation: 'positive', redFlags: [] });
  const [isOcrVerifying, setIsOcrVerifying] = useState(false);
  const [ocrStatus, setOcrStatus] = useState('pending'); // pending, success, mismatch
  const [queryDialogOpen, setQueryDialogOpen] = useState(false);
  const [openQueriesCount, setOpenQueriesCount] = useState(0);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const effectiveCaseId = caseId || 'FI-1001';
  const rawCase = mockCases.find(c => c.id === effectiveCaseId) || mockCases[0];
  
  const caseData = {
    id: rawCase.id,
    applicantName: rawCase.borrowerName || 'N/A',
    pincode: rawCase.pincode
  };

  const [formData, setFormData] = useState({
    // Step 1: Applicant Details
    applicantMet: '',
    applicantName: caseData.applicantName,
    relationWithApplicant: '',
    ageVerified: '',
    identityProof: '',
    
    // Step 2: Residence Verification
    residenceType: '',
    residenceOwnership: '',
    residenceCondition: '',
    residenceLocality: '',
    residenceAccessibility: '',
    residenceRemarks: '',
    
    // Step 3: Employment Verification
    employmentType: '',
    businessName: '',
    businessNature: '',
    businessVintage: '',
    officeType: '',
    officeCondition: '',
    employmentRemarks: '',
    
    // Step 4: Neighborhood Check
    neighborhoodFeedback: '',
    reputationCheck: '',
    negativeInfo: '',
    neighborhoodRemarks: '',
    
    // Step 5: Photos
    photos: {
      residence_front: null,
      residence_nameplate: null,
      applicant_photo: null,
      office_front: null,
      business_signboard: null
    },
    
    // Step 6: Final Remarks
    overallRecommendation: '',
    riskLevel: '',
    finalRemarks: '',
    
    // New Business Logic Fields
    applicantSignature: null,
    ocrDataMatch: null,
    supervisorComments: [
      { id: 1, author: 'S. Mehta (Supervisor)', text: 'Please ensure nameplate photo is clear.', date: '2026-01-28 10:30' }
    ],
    
    locationMismatchFlag: false
  });

  const [mismatchedPhotos, setMismatchedPhotos] = useState(new Set());

  const steps = useMemo(() => [
    { label: 'Applicant Details', icon: PersonIcon },
    { label: 'Residence Verification', icon: HomeIcon },
    { label: 'Employment Verification', icon: WorkIcon },
    { label: 'Neighborhood Check', icon: MapIcon },
    { label: 'Photo Documentation', icon: AddAPhotoIcon },
    { label: 'Final Remarks', icon: FactCheckIcon }
  ], []);

  const photoRequirements = useMemo(() => [
    { id: 'residence_front', label: 'Residence - Front View', required: true },
    { id: 'residence_nameplate', label: 'Residence - Nameplate', required: true },
    { id: 'applicant_photo', label: 'Applicant Photo', required: true },
    { id: 'office_front', label: 'Office/Business - Front View', required: formData.employmentType === 'Self Employed' },
    { id: 'business_signboard', label: 'Business Signboard', required: formData.employmentType === 'Self Employed' }
  ], [formData.employmentType]);

  // Autosave
  const saveFormData = async (data) => {
    localStorage.setItem(`fi_form_${caseData.id}`, JSON.stringify(data));
    console.log('Form autosaved:', data);
  };

  const { isSaving, lastSaved, error: autosaveError } = useAutosave(
    saveFormData,
    formData,
    { delay: 3000 }
  );

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Smart Recommendation Logic Engine
  useMemo(() => {
    let suggestedRisk = 'low';
    let suggestedRec = 'positive';
    let redFlags = [];

    if (formData.negativeInfo === 'yes') {
      suggestedRisk = 'high';
      suggestedRec = 'negative';
      redFlags.push('Negative Neighborhood Information Reported');
    }
    if (formData.neighborhoodFeedback === 'negative') {
      suggestedRisk = 'high';
      suggestedRec = 'negative';
      redFlags.push('Negative Social Standing/Feedback');
    }
    if (formData.applicantMet === 'no') {
      if (suggestedRisk !== 'high') suggestedRisk = 'medium';
      if (suggestedRec === 'positive') suggestedRec = 'refer_to_credit';
      redFlags.push('Applicant Not Met in Person');
    }
    if (formData.residenceCondition === 'poor') {
       if (suggestedRisk !== 'high') suggestedRisk = 'medium';
    }
    if (mismatchedPhotos.size > 0) {
      suggestedRisk = 'high';
      suggestedRec = 'negative';
      redFlags.push('Security Alert: GPS Coordinates Mismatch');
    }

    setAiSuggestion({ risk: suggestedRisk, recommendation: suggestedRec, redFlags });
  }, [formData.negativeInfo, formData.neighborhoodFeedback, formData.applicantMet, formData.residenceCondition, mismatchedPhotos.size]);

  const handlePhotoCapture = (photoData) => {
    const isMismatched = photoData.locationMismatch;
    
    setMismatchedPhotos(prev => {
      const next = new Set(prev);
      if (isMismatched) next.add(currentPhotoType);
      else next.delete(currentPhotoType);
      return next;
    });

    setFormData(prev => ({
      ...prev,
      photos: {
        ...prev.photos,
        [currentPhotoType]: photoData
      }
    }));
    
    setPhotoCaptureOpen(false);
    setCurrentPhotoType(null);
  };

  const openPhotoCapture = (photoType) => {
    setCurrentPhotoType(photoType);
    setPhotoCaptureOpen(true);
  };

  const validateStep = (step) => {
    switch (step) {
      case 0: // Applicant Details
        return formData.applicantMet && formData.applicantName && formData.identityProof;
      case 1: // Residence
        return formData.residenceType && formData.residenceOwnership && formData.residenceCondition;
      case 2: // Employment
        return formData.employmentType && (
          formData.employmentType === 'Salaried' ||
          (formData.businessName && formData.businessNature)
        );
      case 3: // Neighborhood
        return formData.neighborhoodFeedback && formData.reputationCheck;
      case 4: // Photos
        const requiredPhotos = photoRequirements.filter(p => p.required);
        return requiredPhotos.every(p => formData.photos[p.id]);
      case 5: // Final
        return formData.overallRecommendation && formData.riskLevel;
      default:
        return true;
    }
  };

  const canProceed = () => validateStep(activeStep);

  const canSubmit = () => {
    return steps.every((_, index) => validateStep(index));
  };

  const handleNext = () => {
    if (canProceed()) {
      setActiveStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    setActiveStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    // ⚠️ DEV MODE: Query validation disabled for testing
    // Check for open queries
    // const openQueries = countOpenQueries(effectiveCaseId);
    // if (openQueries > 0) {
    //   toast.error(`Cannot submit: ${openQueries} unresolved ${openQueries === 1 ? 'query' : 'queries'} exist on this case. Please resolve all queries before submission.`);
    //   return;
    // }

    if (canSubmit()) {
      const finalData = {
        ...formData,
        mismatchedPhotos: Array.from(mismatchedPhotos),
        locationMismatchFlag: mismatchedPhotos.size > 0
      };

      // Save data for report
      localStorage.setItem(`form_report_${caseData.id}`, JSON.stringify({
        caseId: caseData.id,
        submittedAt: new Date().toISOString(),
        submittedBy: 'FI_AGENT_1',
        agentName: 'Rajesh Kumar',
        status: 'Submitted',
        borrowerName: caseData.applicantName,
        loanType: 'Home Loan',
        amount: 2500000,
        formType: 'Field Investigation Report',
        data: {
          'Applicant Details': {
            'Name': formData.applicantName,
            'Applicant Met': formData.applicantMet === 'yes' ? 'Yes' : 'No',
            'Identity Proof': formData.identityProof,
            'Age Verified': formData.ageVerified === 'yes' ? 'Yes' : 'No',
          },
          'Residence Verification': {
            'Type': formData.residenceType,
            'Ownership': formData.residenceOwnership,
            'Condition': formData.residenceCondition,
            'Locality': formData.residenceLocality,
            'Accessibility': formData.residenceAccessibility,
            'Remarks': formData.residenceRemarks,
          },
          'Neighborhood Check': {
            'Feedback': formData.neighborhoodFeedback,
            'Reputation': formData.reputationCheck,
            'Negative Info': formData.negativeInfo === 'yes' ? 'Yes' : 'No',
            'Remarks': formData.neighborhoodRemarks,
          },
          'Final Assessment': {
            'Recommendation': formData.overallRecommendation,
            'Risk Level': formData.riskLevel,
            'Remarks': formData.finalRemarks,
          },
        },
        photos: formData.photos
      }));

      emitAuditEvent({
        caseId: caseData.id,
        action: 'FI_VERIFICATION_SUBMITTED',
        meta: {
          recommendation: finalData.overallRecommendation,
          riskLevel: finalData.riskLevel
        }
      });

      toast.success('Verification submitted to agency successfully!');
      setReceiptOpen(true);
    }
  };

  const getExpectedLocation = () => {
    return {
      lat: 28.4595,
      lng: 77.0266,
      pincode: caseData.pincode || '122003',
      tolerance: 0.5
    };
  };

  return (
    <>
      <WizardLayout
        steps={steps}
        currentStep={activeStep}
        title={`${caseData.id} | ${caseData.applicantName}`}
        formType="Field Investigation Report"
        onRaiseQuery={() => setQueryDialogOpen(true)}
        quickSummary={
          <Stack spacing={1.5}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" fontWeight={600}>Photos</Typography>
              <Typography variant="caption" fontWeight={800}>{Object.values(formData.photos).filter(p => p).length}/{photoRequirements.filter(p => p.required).length}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" fontWeight={600}>Mandatory Fields</Typography>
              <Typography variant="caption" fontWeight={800} color={canProceed() ? 'success.main' : 'warning.main'}>
                {canProceed() ? 'Cleared' : 'Incomplete'}
              </Typography>
            </Box>
            <Box sx={{ mt: 4 }}>
               <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, mb: 2, display: 'block' }}>AUDIT LOG & REWORK INSTRUCTIONS</Typography>
               {formData.supervisorComments.map(comment => (
                 <Box key={comment.id} sx={{ p: 2, bgcolor: '#fff1f2', border: '1px solid #fecdd3', borderRadius: '12px', mb: 1.5 }}>
                    <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                       <AssignmentReturnIcon sx={{ fontSize: 16, color: '#e11d48' }} />
                       <Typography variant="caption" fontWeight={900} color="#e11d48">SUPERVISOR FEEDBACK</Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ color: '#881337', fontWeight: 600 }}>{comment.text}</Typography>
                    <Typography variant="caption" sx={{ color: '#9f1239', fontSize: '0.65rem', mt: 1, display: 'block' }}>— {comment.author} | {comment.date}</Typography>
                 </Box>
               ))}
            </Box>
          </Stack>
        }
        footer={
          <Stack direction="row" spacing={1} justifyContent="space-between" alignItems="center" width="100%">
            <Button 
              disabled={activeStep === 0} 
              onClick={handleBack} 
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
                <Button variant="contained" onClick={handleNext} disabled={!validateStep(activeStep)} sx={{ bgcolor: '#0d4689', px: { xs: 2, sm: 6 }, fontWeight: 800, borderRadius: '12px', whiteSpace: 'nowrap' }}>
                  Save & Continue
                </Button>
              ) : (
                <Button variant="contained" onClick={handleSubmit} startIcon={<CheckCircleIcon />} sx={{ bgcolor: '#059669', px: { xs: 2, sm: 6 }, fontWeight: 800, borderRadius: '12px', '&:hover': { bgcolor: '#047857' }, whiteSpace: 'nowrap' }}>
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
                    <Box sx={{ gridColumn: '1 / -1' }}>
                      <FormControl component="fieldset" required sx={{ bgcolor: '#F8FAFC', p: 3, borderRadius: '16px', border: '1px solid #E2E8F0', width: '100%' }}>
                        <FormLabel sx={{ fontWeight: 800, mb: 2, color: '#1e293b', fontSize: '0.9rem' }}>DID YOU PHYSICALLY MEET THE APPLICANT?</FormLabel>
                        <RadioGroup row value={formData.applicantMet} onChange={(e) => handleChange('applicantMet', e.target.value)}>
                          <FormControlLabel value="yes" control={<Radio color="primary" />} label={<Typography fontWeight={600}>Yes, met in person</Typography>} />
                          <FormControlLabel value="no" control={<Radio color="primary" />} label={<Typography fontWeight={600}>No, met representative</Typography>} />
                        </RadioGroup>
                      </FormControl>
                    </Box>
                    <TextField fullWidth required label="Full Name Verification" value={formData.applicantName} onChange={(e) => handleChange('applicantName', e.target.value)} />
                    <TextField fullWidth label="Relation (if not met)" value={formData.relationWithApplicant} onChange={(e) => handleChange('relationWithApplicant', e.target.value)} disabled={formData.applicantMet === 'yes'} />
                    <FormControl fullWidth required>
                      <InputLabel>KYC Document Produced</InputLabel>
                      <Select value={formData.identityProof} onChange={(e) => handleChange('identityProof', e.target.value)} label="KYC Document Produced">
                        <MenuItem value="aadhaar">Aadhaar Card</MenuItem>
                        <MenuItem value="pan">PAN Card</MenuItem>
                        <MenuItem value="voter_id">Voter ID Card</MenuItem>
                        <MenuItem value="passport">Indian Passport</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl component="fieldset" required sx={{ bgcolor: '#F8FAFC', p: 3, borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                      <FormLabel sx={{ fontWeight: 800, mb: 1, color: '#1e293b', fontSize: '0.9rem' }}>AGE VERIFICATION</FormLabel>
                      <RadioGroup row value={formData.ageVerified} onChange={(e) => handleChange('ageVerified', e.target.value)}>
                        <FormControlLabel value="yes" control={<Radio />} label="Confirmed" />
                        <FormControlLabel value="no" control={<Radio />} label="Mismatched" />
                      </RadioGroup>
                    </FormControl>

                    {/* EVIDENCE CONSISTENCY (AI-OCR) — Commented out (future feature)
                    <Box sx={{ gridColumn: '1 / -1', mt: 2 }}>
                      <Paper sx={{ p: 3, border: '1px solid #0d4689', borderRadius: '16px', bgcolor: 'rgba(13, 70, 137, 0.02)' }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Box>
                            <Typography variant="subtitle2" fontWeight={900} color="#0d4689">EVIDENCE CONSISTENCY (AI-OCR)</Typography>
                            <Typography variant="caption" sx={{ color: '#64748b' }}>Audit check: Form fields vs Identity Document</Typography>
                          </Box>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => {
                              setIsOcrVerifying(true);
                              setTimeout(() => {
                                setIsOcrVerifying(false);
                                setOcrStatus('success');
                              }, 2000);
                            }}
                            disabled={ocrStatus === 'success' || !formData.identityProof}
                            sx={{ bgcolor: '#0d4689', borderRadius: '8px', fontWeight: 700 }}
                          >
                            {isOcrVerifying ? 'Analyzing...' : ocrStatus === 'success' ? 'Verified ✓' : 'Run OCR Audit'}
                          </Button>
                        </Stack>
                        {ocrStatus === 'success' && (
                          <Alert severity="success" sx={{ mt: 2, borderRadius: '12px' }}>
                            Success: Applicant Name and Pincode match with ID Document evidence.
                          </Alert>
                        )}
                      </Paper>
                    </Box>
                    */}
                  </Box>
                )}

                {activeStep === 1 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl fullWidth required><InputLabel>Residence Type</InputLabel><Select value={formData.residenceType} onChange={(e) => handleChange('residenceType', e.target.value)} label="Residence Type"><MenuItem value="apartment">Apartment / Flat</MenuItem><MenuItem value="independent_house">Independent House</MenuItem><MenuItem value="villa">Villa / Bungalow</MenuItem></Select></FormControl>
                    <FormControl fullWidth required><InputLabel>Ownership Status</InputLabel><Select value={formData.residenceOwnership} onChange={(e) => handleChange('residenceOwnership', e.target.value)} label="Ownership Status"><MenuItem value="owned">Self Owned</MenuItem><MenuItem value="rented">Rented</MenuItem><MenuItem value="parental">Parental Property</MenuItem></Select></FormControl>
                    <FormControl fullWidth required><InputLabel>Property Condition</InputLabel><Select value={formData.residenceCondition} onChange={(e) => handleChange('residenceCondition', e.target.value)} label="Property Condition"><MenuItem value="excellent">Excellent</MenuItem><MenuItem value="good">Good / Well Maintained</MenuItem><MenuItem value="average">Average</MenuItem></Select></FormControl>
                    <FormControl fullWidth required><InputLabel>Neighborhood Locality</InputLabel><Select value={formData.residenceLocality} onChange={(e) => handleChange('residenceLocality', e.target.value)} label="Neighborhood Locality"><MenuItem value="posh">Elite / Posh</MenuItem><MenuItem value="upper_middle">Upper Middle Class</MenuItem><MenuItem value="middle">Middle Class</MenuItem></Select></FormControl>
                    <FormControl fullWidth required><InputLabel>Logical Accessibility</InputLabel><Select value={formData.residenceAccessibility} onChange={(e) => handleChange('residenceAccessibility', e.target.value)} label="Logical Accessibility"><MenuItem value="easy">Easy Access (Main Road)</MenuItem><MenuItem value="moderate">Moderate (Inner Streets)</MenuItem><MenuItem value="difficult">Difficult (Congested/Remote)</MenuItem></Select></FormControl>
                    <TextField fullWidth multiline rows={4} label="Detailed Physical Observation Remarks" sx={{ gridColumn: '1 / -1' }} value={formData.residenceRemarks} onChange={(e) => handleChange('residenceRemarks', e.target.value)} />
                  </Box>
                )}

                {activeStep === 4 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                    <Box sx={{ gridColumn: '1 / -1' }}>
                      <Alert severity="info" sx={{ borderRadius: '16px', mb: 2 }}>Ensure GPS is enabled. Photos are stamped with timestamp and lat/long coordinates.</Alert>
                    </Box>
                    {photoRequirements.map((photo) => (
                      <Paper key={photo.id} variant="outlined" sx={{ p: 3, borderRadius: '20px', border: '2px solid #f1f5f9', transition: '0.3s', '&:hover': { borderColor: '#0d4689' } }}>
                        <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 2 }}>{photo.label}</Typography>
                        {formData.photos[photo.id] ? (
                          <Box sx={{ textAlign: 'center' }}>
                            <CheckCircleIcon sx={{ color: '#059669', fontSize: 32, mb: 1 }} />
                            <Typography variant="caption" sx={{ display: 'block', fontWeight: 900, color: '#059669', mb: 1 }}>CAPTURED & STAMPED</Typography>
                            
                            <Box sx={{ bgcolor: '#f8fafc', p: 1.5, borderRadius: '12px', border: '1px solid #e2e8f0', mb: 2 }}>
                              <Box sx={{ mb: 1 }}>
                                <Typography variant="caption" sx={{ color: '#64748b', display: 'block', fontSize: '0.6rem', fontWeight: 800 }}>COORDINATES</Typography>
                                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>
                                  {formData.photos[photo.id].geolocation.latitude.toFixed(6)}, 
                                  {formData.photos[photo.id].geolocation.longitude.toFixed(6)}
                                </Typography>
                              </Box>
                              <Box>
                                <Typography variant="caption" sx={{ color: '#64748b', display: 'block', fontSize: '0.6rem', fontWeight: 800 }}>TIMESTAMP</Typography>
                                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>
                                  {new Date(formData.photos[photo.id].capturedAt).toLocaleString()}
                                </Typography>
                              </Box>
                            </Box>

                            <Button size="small" variant="text" sx={{ fontWeight: 800, color: '#64748b' }} onClick={() => openPhotoCapture(photo.id)}>Retake Photo</Button>
                          </Box>
                        ) : (
                          <Button fullWidth variant="outlined" startIcon={<CameraAltIcon />} onClick={() => openPhotoCapture(photo.id)} sx={{ py: 3, borderStyle: 'dashed', borderWidth: '2px', borderRadius: '12px', fontWeight: 700 }}>Capture Now</Button>
                        )}
                      </Paper>
                    ))}
                  </Box>
                )}

                {/* Other steps follow similar grid patterns... */}
                {(activeStep === 2 || activeStep === 3 || activeStep === 5) && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    {activeStep === 2 && (
                       <>
                        <FormControl fullWidth required sx={{ gridColumn: '1 / -1' }}><InputLabel>Employment Type</InputLabel><Select value={formData.employmentType} onChange={(e) => handleChange('employmentType', e.target.value)} label="Employment Type"><MenuItem value="Salaried">Salaried</MenuItem><MenuItem value="Self Employed">Self Employed</MenuItem></Select></FormControl>
                        {formData.employmentType === 'Self Employed' && (
                          <>
                            <TextField fullWidth label="Business Name" value={formData.businessName} onChange={(e) => handleChange('businessName', e.target.value)} />
                            <TextField fullWidth label="Nature of Business" value={formData.businessNature} onChange={(e) => handleChange('businessNature', e.target.value)} />
                          </>
                        )}
                        <TextField fullWidth multiline rows={4} label="Employment Verification Remarks" sx={{ gridColumn: '1 / -1' }} value={formData.employmentRemarks} onChange={(e) => handleChange('employmentRemarks', e.target.value)} />
                       </>
                    )}
                    {activeStep === 3 && (
                      <>
                        <FormControl fullWidth required><InputLabel>Neighborhood Feedback</InputLabel><Select value={formData.neighborhoodFeedback} onChange={(e) => handleChange('neighborhoodFeedback', e.target.value)} label="Neighborhood Feedback"><MenuItem value="positive">Positive</MenuItem><MenuItem value="neutral">Neutral</MenuItem><MenuItem value="negative">Negative</MenuItem></Select></FormControl>
                        <FormControl fullWidth required><InputLabel>Reputation Check</InputLabel><Select value={formData.reputationCheck} onChange={(e) => handleChange('reputationCheck', e.target.value)} label="Reputation Check"><MenuItem value="good">Good</MenuItem><MenuItem value="average">Average</MenuItem><MenuItem value="poor">Poor</MenuItem></Select></FormControl>
                        <TextField fullWidth multiline rows={4} label="Neighborhood Remarks" sx={{ gridColumn: '1 / -1' }} value={formData.neighborhoodRemarks} onChange={(e) => handleChange('neighborhoodRemarks', e.target.value)} />
                      </>
                    )}
                    {activeStep === 5 && (
                      <Box sx={{ gridColumn: '1 / -1' }}>
                        {/* Antigravity Smart Suggestion Board */}
                        <Paper sx={{ p: 4, mb: 5, bgcolor: '#f0f9ff', borderRadius: '24px', border: '1px solid #bae6fd', boxShadow: '0 4px 20px rgba(186, 230, 253, 0.2)' }}>
                          <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                            <Box sx={{ p: 1, bgcolor: '#0d4689', borderRadius: '12px', color: 'white', display: 'flex' }}>
                              <TrendingUpIcon />
                            </Box>
                            <Box>
                               <Typography variant="h6" fontWeight={900} sx={{ color: '#0d4689', lineHeight: 1.2 }}>Antigravity Smart Suggestion</Typography>
                               <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>AI ANALYZED FIELD SIGNALS</Typography>
                            </Box>
                          </Stack>
                          <Divider sx={{ my: 2, bgcolor: '#e0f2fe' }} />
                          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3 }}>
                            <Box>
                              <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5, fontWeight: 800 }}>SUGGESTED ACTION</Typography>
                              <Chip size="small" label={aiSuggestion.recommendation.toUpperCase().replace('_', ' ')} color={aiSuggestion.recommendation === 'positive' ? 'success' : 'error'} sx={{ fontWeight: 900, borderRadius: '8px' }} />
                            </Box>
                            <Box>
                              <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5, fontWeight: 800 }}>CALCULATED RISK</Typography>
                              <Chip size="small" label={aiSuggestion.risk.toUpperCase()} color={aiSuggestion.risk === 'low' ? 'success' : aiSuggestion.risk === 'medium' ? 'warning' : 'error'} sx={{ fontWeight: 900, borderRadius: '8px' }} />
                            </Box>
                            <Box>
                              <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5, fontWeight: 800 }}>RED FLAGS</Typography>
                              <Typography variant="body2" fontWeight={800} color={aiSuggestion.redFlags.length > 0 ? 'error.main' : 'success.main'}>
                                {aiSuggestion.redFlags.length > 0 ? `${aiSuggestion.redFlags.length} ISSUES DETECTED` : 'CLEAN REPORT'}
                              </Typography>
                            </Box>
                          </Box>
                          {aiSuggestion.redFlags.length > 0 && (
                            <Box sx={{ mt: 3, p: 2, bgcolor: 'rgba(239, 68, 68, 0.05)', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.1)' }}>
                              {aiSuggestion.redFlags.map((flag, i) => (
                                 <Stack key={i} direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                                   <Box sx={{ width: 6, height: 6, bgcolor: '#ef4444', borderRadius: '50%' }} />
                                   <Typography variant="caption" sx={{ color: '#ef4444', fontWeight: 800, letterSpacing: 0.5 }}>{flag}</Typography>
                                 </Stack>
                              ))}
                            </Box>
                          )}
                        </Paper>

                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                          <FormControl fullWidth required><InputLabel>Overall Recommendation</InputLabel><Select value={formData.overallRecommendation} onChange={(e) => handleChange('overallRecommendation', e.target.value)} label="Overall Recommendation"><MenuItem value="positive">Positive / Recommended</MenuItem><MenuItem value="negative">Negative / Rejected</MenuItem><MenuItem value="refer_to_credit">Refer to Credit Manager</MenuItem></Select></FormControl>
                          <FormControl fullWidth required><InputLabel>Risk Assessment</InputLabel><Select value={formData.riskLevel} onChange={(e) => handleChange('riskLevel', e.target.value)} label="Risk Assessment"><MenuItem value="low">Low Risk</MenuItem><MenuItem value="medium">Medium Risk</MenuItem><MenuItem value="high">High Risk (Escalated)</MenuItem></Select></FormControl>
                          
                          <Box sx={{ gridColumn: '1 / -1' }}>
                             <Typography variant="subtitle2" fontWeight={900} sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                               <EditIcon sx={{ fontSize: 18 }} /> APPLICANT CONFIRMATION (DIGITAL SIGNATURE)
                             </Typography>
                             <SignaturePad onSave={(data) => handleChange('applicantSignature', data)} />
                          </Box>

                          <TextField fullWidth multiline rows={6} label="Final Verification Concluding Remarks" sx={{ gridColumn: '1 / -1' }} value={formData.finalRemarks} onChange={(e) => handleChange('finalRemarks', e.target.value)} />
                        </Box>
                      </Box>
                    )}
                  </Box>
                )}
        </Box>
      </WizardLayout>

      {/* Standalone Capture Component */}
      <PhotoCaptureWithGeo
        open={photoCaptureOpen}
        onClose={() => setPhotoCaptureOpen(false)}
        onCapture={handlePhotoCapture}
        expectedLocation={getExpectedLocation()}
      />

      {/* Query Dialog */}
      <QueryDialog
        open={queryDialogOpen}
        onClose={() => setQueryDialogOpen(false)}
        caseId={effectiveCaseId}
        onQueryCreated={() => {
          setOpenQueriesCount(prev => prev + 1);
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

