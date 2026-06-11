import { useState, useMemo, useEffect } from 'react';
import { measureRenderTime, PerformanceMonitor } from '../utils/performanceUtils';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Grid,
  Stack,
  Chip,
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
  Divider
} from '@mui/material';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';

import PhotoCaptureWithGeo from './PhotoCaptureWithGeo';
import useAutosave from '../hooks/useAutosave';
import AutosaveIndicator from './AutosaveIndicator';
import { emitAuditEvent } from '../los/audit';

/**
 * FI Agent Verification Form
 * 
 * Multi-step mobile-optimized form for FI verification
 * Features:
 * - Mandatory field validation
 * - Photo capture with geolocation
 * - Location mismatch retry
 * - Autosave
 * - Hard stop on unresolved queries
 */
export default function FIVerificationForm({ caseData, onSubmit, hasOpenQueries }) {
  const [activeStep, setActiveStep] = useState(0);
  const [photoCaptureOpen, setPhotoCaptureOpen] = useState(false);
  const [currentPhotoType, setCurrentPhotoType] = useState(null);
  
  // Form data
  const [formData, setFormData] = useState({
    // Step 1: Applicant Verification
    applicantMet: '',
    applicantName: caseData?.applicantName || '',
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
    
    // Compliance Flags
    locationMismatchFlag: false
  });

  const [mismatchedPhotos, setMismatchedPhotos] = useState(new Set());

  const steps = useMemo(() => [
    'Applicant Details',
    'Residence Verification',
    'Employment Verification',
    'Neighborhood Check',
    'Photo Documentation',
    'Final Remarks'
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
    // Save to localStorage or API
    localStorage.setItem(`fi_form_${caseData?.id}`, JSON.stringify(data));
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

  const canProceed = () => {
    return validateStep(activeStep);
  };

  const canSubmit = () => {
    // All steps must be valid
    const allStepsValid = steps.every((_, index) => validateStep(index));
    // No open queries
    const noOpenQueries = !hasOpenQueries;
    return allStepsValid && noOpenQueries;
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
    PerformanceMonitor.start('FI_FORM_SUBMIT');
    if (canSubmit()) {
      const finalData = {
        ...formData,
        mismatchedPhotos: Array.from(mismatchedPhotos),
        locationMismatchFlag: mismatchedPhotos.size > 0
      };

      if (finalData.locationMismatchFlag) {
        // Raise flag to COE via audit event
        emitAuditEvent({
          caseId: caseData?.id,
          action: 'FI_LOCATION_MISMATCH_ALERT',
          severity: 'HIGH',
          meta: {
            mismatchedPhotos: finalData.mismatchedPhotos
          }
        });
      }

      onSubmit(finalData);
      PerformanceMonitor.end('FI_FORM_SUBMIT');
    }
  };

  const getExpectedLocation = () => {
    // Get expected location from case data
    return {
      lat: 28.4595,
      lng: 77.0266,
      pincode: caseData?.pincode || '122003',
      tolerance: 0.5 // 500m
    };
  };

  return (
    <Box>
      {/* Autosave Indicator */}
      <Box sx={{ position: 'fixed', top: 70, right: 16, zIndex: 1000 }}>
        <AutosaveIndicator isSaving={isSaving} lastSaved={lastSaved} error={autosaveError} />
      </Box>

      {/* Hard Stop Alert */}
      {hasOpenQueries && (
        <Alert severity="error" sx={{ mb: 2 }}>
          <Typography variant="body2" fontWeight={600}>
            Hard Stop: Cannot submit with open queries
          </Typography>
          <Typography variant="caption">
            Please resolve all queries before submitting the verification.
          </Typography>
        </Alert>
      )}

      {/* Stepper */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label, index) => (
              <Step key={label} completed={validateStep(index)}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardContent>
          {/* Step 1: Applicant Details */}
          {activeStep === 0 && (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
              <Box sx={{ gridColumn: '1 / -1' }}>
                <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                  Applicant Verification
                </Typography>
                <Divider sx={{ mb: 2 }} />
              </Box>
              
              <Box sx={{ gridColumn: '1 / -1' }}>
                <FormControl component="fieldset" required sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 1, border: '1px solid #e2e8f0', width: '100%' }}>
                  <FormLabel sx={{ fontWeight: 600, mb: 1, color: '#475569' }}>Did you meet the applicant?</FormLabel>
                  <RadioGroup
                    row
                    value={formData.applicantMet}
                    onChange={(e) => handleChange('applicantMet', e.target.value)}
                  >
                    <FormControlLabel value="yes" control={<Radio size="small" />} label={<Typography variant="body2">Yes</Typography>} />
                    <FormControlLabel value="no" control={<Radio size="small" />} label={<Typography variant="body2">No</Typography>} />
                  </RadioGroup>
                </FormControl>
              </Box>

              <TextField
                fullWidth
                required
                label="Applicant Name"
                variant="outlined"
                value={formData.applicantName}
                onChange={(e) => handleChange('applicantName', e.target.value)}
              />

              <TextField
                fullWidth
                label="Relation with Applicant (if not met)"
                variant="outlined"
                value={formData.relationWithApplicant}
                onChange={(e) => handleChange('relationWithApplicant', e.target.value)}
                disabled={formData.applicantMet === 'yes'}
                helperText="Required if applicant was not met"
              />

              <FormControl fullWidth required variant="outlined">
                <InputLabel>Identity Proof Verified</InputLabel>
                <Select
                  value={formData.identityProof}
                  onChange={(e) => handleChange('identityProof', e.target.value)}
                  label="Identity Proof Verified"
                >
                  <MenuItem value="aadhaar">Aadhaar Card</MenuItem>
                  <MenuItem value="pan">PAN Card</MenuItem>
                  <MenuItem value="driving_license">Driving License</MenuItem>
                  <MenuItem value="voter_id">Voter ID</MenuItem>
                  <MenuItem value="passport">Passport</MenuItem>
                </Select>
              </FormControl>

              <FormControl component="fieldset" required sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 1, border: '1px solid #e2e8f0' }}>
                <FormLabel sx={{ fontWeight: 600, mb: 1, color: '#475569' }}>Age Verified</FormLabel>
                <RadioGroup
                  row
                  value={formData.ageVerified}
                  onChange={(e) => handleChange('ageVerified', e.target.value)}
                >
                  <FormControlLabel value="yes" control={<Radio size="small" />} label={<Typography variant="body2">Matches records</Typography>} />
                  <FormControlLabel value="no" control={<Radio size="small" />} label={<Typography variant="body2">Discrepancy</Typography>} />
                </RadioGroup>
              </FormControl>
            </Box>
          )}

          {/* Step 2: Residence Verification */}
          {activeStep === 1 && (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
              <Box sx={{ gridColumn: '1 / -1' }}>
                <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                  Residence Verification
                </Typography>
                <Divider sx={{ mb: 2 }} />
              </Box>

              <FormControl fullWidth required>
                <InputLabel>Residence Type</InputLabel>
                <Select
                  value={formData.residenceType}
                  onChange={(e) => handleChange('residenceType', e.target.value)}
                  label="Residence Type"
                >
                  <MenuItem value="independent_house">Independent House</MenuItem>
                  <MenuItem value="apartment">Apartment</MenuItem>
                  <MenuItem value="villa">Villa</MenuItem>
                  <MenuItem value="chawl">Chawl</MenuItem>
                  <MenuItem value="slum">Slum</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth required>
                <InputLabel>Ownership</InputLabel>
                <Select
                  value={formData.residenceOwnership}
                  onChange={(e) => handleChange('residenceOwnership', e.target.value)}
                  label="Ownership"
                >
                  <MenuItem value="owned">Owned</MenuItem>
                  <MenuItem value="rented">Rented</MenuItem>
                  <MenuItem value="company_provided">Company Provided</MenuItem>
                  <MenuItem value="parental">Parental</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth required>
                <InputLabel>Condition</InputLabel>
                <Select
                  value={formData.residenceCondition}
                  onChange={(e) => handleChange('residenceCondition', e.target.value)}
                  label="Condition"
                >
                  <MenuItem value="excellent">Excellent</MenuItem>
                  <MenuItem value="good">Good</MenuItem>
                  <MenuItem value="average">Average</MenuItem>
                  <MenuItem value="poor">Poor</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth required>
                <InputLabel>Locality</InputLabel>
                <Select
                  value={formData.residenceLocality}
                  onChange={(e) => handleChange('residenceLocality', e.target.value)}
                  label="Locality"
                >
                  <MenuItem value="posh">Posh</MenuItem>
                  <MenuItem value="upper_middle">Upper Middle Class</MenuItem>
                  <MenuItem value="middle">Middle Class</MenuItem>
                  <MenuItem value="lower_middle">Lower Middle Class</MenuItem>
                  <MenuItem value="poor">Poor</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth required sx={{ gridColumn: { md: '1 / -1' } }}>
                <InputLabel>Accessibility</InputLabel>
                <Select
                  value={formData.residenceAccessibility}
                  onChange={(e) => handleChange('residenceAccessibility', e.target.value)}
                  label="Accessibility"
                >
                  <MenuItem value="easy">Easy to Locate</MenuItem>
                  <MenuItem value="moderate">Moderate</MenuItem>
                  <MenuItem value="difficult">Difficult to Locate</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Residence Remarks"
                variant="outlined"
                sx={{ gridColumn: '1 / -1' }}
                value={formData.residenceRemarks}
                onChange={(e) => handleChange('residenceRemarks', e.target.value)}
                placeholder="Any additional observations about the residence..."
              />
            </Box>
          )}

          {/* Step 3: Employment Verification */}
          {activeStep === 2 && (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
              <Box sx={{ gridColumn: '1 / -1' }}>
                <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                  Employment Verification
                </Typography>
                <Divider sx={{ mb: 2 }} />
              </Box>

              <FormControl fullWidth required sx={{ gridColumn: '1 / -1' }}>
                <InputLabel>Employment Type</InputLabel>
                <Select
                  value={formData.employmentType}
                  onChange={(e) => handleChange('employmentType', e.target.value)}
                  label="Employment Type"
                >
                  <MenuItem value="Salaried">Salaried</MenuItem>
                  <MenuItem value="Self Employed">Self Employed</MenuItem>
                  <MenuItem value="Professional">Professional</MenuItem>
                  <MenuItem value="Retired">Retired</MenuItem>
                </Select>
              </FormControl>

              {formData.employmentType === 'Self Employed' && (
                <>
                  <TextField
                    fullWidth
                    required
                    label="Business Name"
                    variant="outlined"
                    value={formData.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                  />

                  <TextField
                    fullWidth
                    required
                    label="Business Nature"
                    variant="outlined"
                    value={formData.businessNature}
                    onChange={(e) => handleChange('businessNature', e.target.value)}
                  />

                  <FormControl fullWidth variant="outlined">
                    <InputLabel>Business Vintage</InputLabel>
                    <Select
                      value={formData.businessVintage}
                      onChange={(e) => handleChange('businessVintage', e.target.value)}
                      label="Business Vintage"
                    >
                      <MenuItem value="<1">Less than 1 year</MenuItem>
                      <MenuItem value="1-3">1-3 years</MenuItem>
                      <MenuItem value="3-5">3-5 years</MenuItem>
                      <MenuItem value="5-10">5-10 years</MenuItem>
                      <MenuItem value=">10">More than 10 years</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth variant="outlined">
                    <InputLabel>Office Type</InputLabel>
                    <Select
                      value={formData.officeType}
                      onChange={(e) => handleChange('officeType', e.target.value)}
                      label="Office Type"
                    >
                      <MenuItem value="owned">Owned</MenuItem>
                      <MenuItem value="rented">Rented</MenuItem>
                      <MenuItem value="shared">Shared</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth variant="outlined" sx={{ gridColumn: '1 / -1' }}>
                    <InputLabel>Office Condition</InputLabel>
                    <Select
                      value={formData.officeCondition}
                      onChange={(e) => handleChange('officeCondition', e.target.value)}
                      label="Office Condition"
                    >
                      <MenuItem value="excellent">Excellent</MenuItem>
                      <MenuItem value="good">Good</MenuItem>
                      <MenuItem value="average">Average</MenuItem>
                      <MenuItem value="poor">Poor</MenuItem>
                    </Select>
                  </FormControl>
                </>
              )}

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Employment Remarks"
                variant="outlined"
                sx={{ gridColumn: '1 / -1' }}
                value={formData.employmentRemarks}
                onChange={(e) => handleChange('employmentRemarks', e.target.value)}
                placeholder="Any additional observations about employment..."
              />
            </Box>
          )}

          {/* Step 4: Neighborhood Check */}
          {activeStep === 3 && (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
              <Box sx={{ gridColumn: '1 / -1' }}>
                <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                  Neighborhood Check
                </Typography>
                <Divider sx={{ mb: 2 }} />
              </Box>

              <FormControl fullWidth required>
                <InputLabel>Neighborhood Feedback</InputLabel>
                <Select
                  value={formData.neighborhoodFeedback}
                  onChange={(e) => handleChange('neighborhoodFeedback', e.target.value)}
                  label="Neighborhood Feedback"
                >
                  <MenuItem value="positive">Positive</MenuItem>
                  <MenuItem value="neutral">Neutral</MenuItem>
                  <MenuItem value="negative">Negative</MenuItem>
                  <MenuItem value="not_available">Not Available</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth required>
                <InputLabel>Reputation Check</InputLabel>
                <Select
                  value={formData.reputationCheck}
                  onChange={(e) => handleChange('reputationCheck', e.target.value)}
                  label="Reputation Check"
                >
                  <MenuItem value="good">Good</MenuItem>
                  <MenuItem value="average">Average</MenuItem>
                  <MenuItem value="poor">Poor</MenuItem>
                </Select>
              </FormControl>

              <Box sx={{ gridColumn: '1 / -1' }}>
                <FormControl component="fieldset" required sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 1, border: '1px solid #e2e8f0', width: '100%' }}>
                  <FormLabel sx={{ fontWeight: 600, mb: 1, color: '#475569' }}>Any Negative Information?</FormLabel>
                  <RadioGroup
                    row
                    value={formData.negativeInfo}
                    onChange={(e) => handleChange('negativeInfo', e.target.value)}
                  >
                    <FormControlLabel value="no" control={<Radio size="small" />} label={<Typography variant="body2">No</Typography>} />
                    <FormControlLabel value="yes" control={<Radio size="small" />} label={<Typography variant="body2">Yes</Typography>} />
                  </RadioGroup>
                </FormControl>
              </Box>

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Neighborhood Remarks"
                variant="outlined"
                sx={{ gridColumn: '1 / -1' }}
                value={formData.neighborhoodRemarks}
                onChange={(e) => handleChange('neighborhoodRemarks', e.target.value)}
                placeholder="Details about neighborhood feedback..."
              />
            </Box>
          )}

          {/* Step 5: Photo Documentation */}
          {activeStep === 4 && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>
                  Photo Documentation
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Alert severity="info" sx={{ mb: 2 }}>
                  All photos must be captured with geolocation. Photos marked with * are mandatory.
                </Alert>
              </Grid>

              {photoRequirements.map((photo) => (
                <Grid item xs={12} sm={6} key={photo.id}>
                  <Card variant="outlined">
                    <CardContent>
                      <Stack spacing={1}>
                        <Typography variant="subtitle2">
                          {photo.label} {photo.required && '*'}
                        </Typography>
                        
                        {formData.photos[photo.id] ? (
                          <>
                            <Chip
                              icon={formData.photos[photo.id].locationMismatch ? <WarningIcon /> : <CheckCircleIcon />}
                              label={formData.photos[photo.id].locationMismatch ? "Location Mismatch (Flagged)" : "Photo Captured"}
                              color={formData.photos[photo.id].locationMismatch ? "error" : "success"}
                              size="small"
                            />
                            <Typography variant="caption" color="text.secondary">
                              Location: {formData.photos[photo.id].geolocation.latitude.toFixed(6)}, 
                              {formData.photos[photo.id].geolocation.longitude.toFixed(6)}
                            </Typography>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => openPhotoCapture(photo.id)}
                              color={formData.photos[photo.id].locationMismatch ? "error" : "primary"}
                            >
                              Retake Photo
                            </Button>
                          </>
                        ) : (
                          <Button
                            variant="contained"
                            startIcon={<CameraAltIcon />}
                            onClick={() => openPhotoCapture(photo.id)}
                            color={photo.required ? 'primary' : 'inherit'}
                          >
                            Capture Photo
                          </Button>
                        )}
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Step 6: Final Remarks */}
          {activeStep === 5 && (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
              <Box sx={{ gridColumn: '1 / -1' }}>
                <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                  Final Remarks & Recommendation
                </Typography>
                <Divider sx={{ mb: 2 }} />
              </Box>

              <FormControl fullWidth required variant="outlined">
                <InputLabel>Overall Recommendation</InputLabel>
                <Select
                  value={formData.overallRecommendation}
                  onChange={(e) => handleChange('overallRecommendation', e.target.value)}
                  label="Overall Recommendation"
                >
                  <MenuItem value="positive">Positive</MenuItem>
                  <MenuItem value="negative">Negative</MenuItem>
                  <MenuItem value="refer_to_credit">Refer to Credit</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth required variant="outlined">
                <InputLabel>Risk Level</InputLabel>
                <Select
                  value={formData.riskLevel}
                  onChange={(e) => handleChange('riskLevel', e.target.value)}
                  label="Risk Level"
                >
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Final Remarks"
                variant="outlined"
                sx={{ gridColumn: '1 / -1' }}
                value={formData.finalRemarks}
                onChange={(e) => handleChange('finalRemarks', e.target.value)}
                placeholder="Summarize your overall findings and recommendations..."
              />

              <Box sx={{ gridColumn: '1 / -1' }}>
                <Alert severity="info" variant="outlined" sx={{ borderStyle: 'dashed' }}>
                  <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 700 }}>
                    Verification Summary
                  </Typography>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
                    <Typography variant="caption" display="block">
                      • Applicant Met: <b>{formData.applicantMet === 'yes' ? 'Yes' : 'No'}</b>
                    </Typography>
                    <Typography variant="caption" display="block">
                      • Residence Type: <b>{formData.residenceType || 'Not Selected'}</b>
                    </Typography>
                    <Typography variant="caption" display="block">
                      • Employment: <b>{formData.employmentType || 'Not Selected'}</b>
                    </Typography>
                    <Typography variant="caption" display="block">
                      • Photos Captured: <b>{Object.values(formData.photos).filter(p => p).length}/{photoRequirements.filter(p => p.required).length} required</b>
                    </Typography>
                  </Box>
                </Alert>
              </Box>
            </Box>
          )}

          {/* Validation Messages & Navigation Buttons */}
          <Box sx={{ mt: 4 }}>
            {!canProceed() && (
              <Alert severity="warning" sx={{ mb: 2, border: '1px solid #ff9800' }}>
                <Typography variant="body2" fontWeight={600}>
                  Please fill all mandatory fields to proceed to the next step.
                </Typography>
              </Alert>
            )}

            {activeStep === steps.length - 1 && !canSubmit() && (
              <Alert severity="error" sx={{ mb: 2, border: '1px solid #f44336' }}>
                <Typography variant="body2" fontWeight={600}>
                  {hasOpenQueries 
                    ? 'Cannot submit: Please resolve all open queries first.'
                    : 'Cannot submit: Please complete all required fields and photos.'}
                </Typography>
              </Alert>
            )}

            <Divider sx={{ mb: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Button
                variant="outlined"
                onClick={handleBack}
                disabled={activeStep === 0}
                sx={{ px: 4, py: 1, fontWeight: 700 }}
              >
                Back
              </Button>

              <Box sx={{ display: 'flex', gap: 2 }}>
                {activeStep < steps.length - 1 ? (
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    endIcon={<SaveIcon />}
                    sx={{ px: 4, py: 1, fontWeight: 700, bgcolor: '#0d4689', '&:hover': { bgcolor: '#0a3a71' } }}
                  >
                    Save & Next
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    color="success"
                    onClick={handleSubmit}
                    disabled={!canSubmit()}
                    endIcon={<SendIcon />}
                    sx={{ px: 4, py: 1, fontWeight: 700 }}
                  >
                    Submit Verification
                  </Button>
                )}
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Photo Capture Dialog */}
      {currentPhotoType && (
        <PhotoCaptureWithGeo
          open={photoCaptureOpen}
          onClose={() => {
            setPhotoCaptureOpen(false);
            setCurrentPhotoType(null);
          }}
          onCapture={handlePhotoCapture}
          expectedLocation={getExpectedLocation()}
          maxRetries={3}
          photoLabel={photoRequirements.find(p => p.id === currentPhotoType)?.label || 'Photo'}
        />
      )}
    </Box>
  );
}
