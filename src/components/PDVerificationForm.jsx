import { useState, useEffect, useMemo } from 'react';
import { PerformanceMonitor } from '../utils/performanceUtils';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  Stack,
  Alert,
  Divider,
  Grid,
  Chip
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import CameraAltIcon from '@mui/icons-material/CameraAlt';

import PhotoCaptureWithGeo from './PhotoCaptureWithGeo';
import useAutosave from '../hooks/useAutosave';
import AutosaveIndicator from './AutosaveIndicator';
import { emitAuditEvent } from '../los/audit';

/**
 * PD (Personal Discussion) Verification Form
 * 
 * Multi-step form for PD agents with:
 * - Geotagged photo capture
 * - Autosave functionality
 * - Cross-device continuation
 * - Hard stop on open queries
 */


export default function PDVerificationForm({ caseData, onSubmit, hasOpenQueries = false }) {
  const steps = useMemo(() => [
    'Applicant Verification',
    'Business Details',
    'Financial Assessment',
    'Photo Documentation',
    'Final Remarks'
  ], []);

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    // Step 1: Applicant Verification
    applicantMet: '',
    applicantName: caseData?.applicantName || '',
    identityProof: '',
    ageVerified: '',
    
    // Step 2: Business Details
    businessName: '',
    businessNature: '',
    businessVintage: '',
    businessPremises: '',
    officeType: '',
    officeCondition: '',
    
    // Step 3: Financial Assessment
    monthlyIncome: '',
    monthlyExpenses: '',
    existingLoans: '',
    repaymentCapacity: '',
    
    // Step 4: Photos
    applicantPhoto: null,
    businessFrontPhoto: null,
    businessSignboardPhoto: null,
    
    // Step 5: Final Remarks
    recommendation: '',
    finalRemarks: '',
    
    // Compliance Flags
    locationMismatchFlag: false
  });

  const [mismatchedPhotos, setMismatchedPhotos] = useState(new Set());

  // Autosave
  const storageKey = `pd_form_${caseData?.id || 'draft'}`;
  const { saveStatus, lastSaved, triggerSave } = useAutosave(formData, storageKey, 2000);

  // Load saved data on mount
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Failed to load saved data:', error);
      }
    }
  }, [storageKey]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoCapture = (field, photoData) => {
    const isMismatched = photoData.locationMismatch;
    
    setMismatchedPhotos(prev => {
      const next = new Set(prev);
      if (isMismatched) next.add(field);
      else next.delete(field);
      return next;
    });

    setFormData(prev => ({ 
      ...prev, 
      [field]: photoData,
      locationMismatchFlag: isMismatched || prev.locationMismatchFlag
    }));
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => prev + 1);
      triggerSave();
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const validateStep = (step) => {
    switch (step) {
      case 0:
        return formData.applicantMet && formData.identityProof && formData.ageVerified;
      case 1:
        return formData.businessName && formData.businessNature && formData.businessVintage;
      case 2:
        return formData.monthlyIncome && formData.repaymentCapacity;
      case 3:
        return formData.applicantPhoto && formData.businessFrontPhoto;
      case 4:
        return formData.overallAssessment && formData.riskLevel && formData.recommendation;
      default:
        return true;
    }
  };

  const canSubmit = () => {
    // All steps must be valid
    for (let i = 0; i < steps.length; i++) {
      if (!validateStep(i)) return false;
    }
    // No open queries
    if (hasOpenQueries) return false;
    return true;
  };

  const handleSubmit = () => {
    PerformanceMonitor.start('PD_FORM_SUBMIT');
    if (!canSubmit()) return;
    
    // Clear autosave
    localStorage.removeItem(storageKey);
    
    const finalData = {
      ...formData,
      mismatchedPhotos: Array.from(mismatchedPhotos),
      locationMismatchFlag: mismatchedPhotos.size > 0
    };

    if (finalData.locationMismatchFlag) {
      // Raise alert to COE via audit event
      emitAuditEvent({
        caseId: caseData?.id,
        action: 'PD_LOCATION_MISMATCH_ALERT',
        severity: 'HIGH',
        meta: {
          mismatchedPhotos: finalData.mismatchedPhotos
        }
      });
    }
    
    onSubmit(finalData);
    PerformanceMonitor.end('PD_FORM_SUBMIT');
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <Box sx={{ gridColumn: '1 / -1' }}>
              <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                Applicant Verification
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Box>

            <FormControl fullWidth required sx={{ gridColumn: '1 / -1' }}>
              <InputLabel>Applicant Met?</InputLabel>
              <Select
                value={formData.applicantMet}
                onChange={(e) => handleChange('applicantMet', e.target.value)}
                label="Applicant Met?"
              >
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
                <MenuItem value="representative">Met Representative</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              required
              label="Applicant Name"
              variant="outlined"
              value={formData.applicantName}
              onChange={(e) => handleChange('applicantName', e.target.value)}
            />

            <FormControl fullWidth required variant="outlined">
              <InputLabel>Identity Proof Verified</InputLabel>
              <Select
                value={formData.identityProof}
                onChange={(e) => handleChange('identityProof', e.target.value)}
                label="Identity Proof Verified"
              >
                <MenuItem value="pan">PAN Card</MenuItem>
                <MenuItem value="aadhaar">Aadhaar Card</MenuItem>
                <MenuItem value="driving_license">Driving License</MenuItem>
                <MenuItem value="passport">Passport</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth required variant="outlined" sx={{ gridColumn: { md: '1 / -1' } }}>
              <InputLabel>Age Verified?</InputLabel>
              <Select
                value={formData.ageVerified}
                onChange={(e) => handleChange('ageVerified', e.target.value)}
                label="Age Verified?"
              >
                <MenuItem value="yes">Yes - Matches Documents</MenuItem>
                <MenuItem value="no">No - Discrepancy Found</MenuItem>
              </Select>
            </FormControl>
          </Box>
        );

      case 1:
        return (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <Box sx={{ gridColumn: '1 / -1' }}>
              <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                Business Details
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Box>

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
              label="Nature of Business"
              variant="outlined"
              value={formData.businessNature}
              onChange={(e) => handleChange('businessNature', e.target.value)}
              placeholder="e.g., Retail, Manufacturing, Services"
            />

            <TextField
              fullWidth
              required
              label="Business Vintage (Years)"
              type="number"
              variant="outlined"
              value={formData.businessVintage}
              onChange={(e) => handleChange('businessVintage', e.target.value)}
            />

            <FormControl fullWidth required variant="outlined">
              <InputLabel>Business Premises</InputLabel>
              <Select
                value={formData.businessPremises}
                onChange={(e) => handleChange('businessPremises', e.target.value)}
                label="Business Premises"
              >
                <MenuItem value="owned">Owned</MenuItem>
                <MenuItem value="rented">Rented</MenuItem>
                <MenuItem value="leased">Leased</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth variant="outlined">
              <InputLabel>Office Type</InputLabel>
              <Select
                value={formData.officeType}
                onChange={(e) => handleChange('officeType', e.target.value)}
                label="Office Type"
              >
                <MenuItem value="shop">Shop</MenuItem>
                <MenuItem value="office">Office</MenuItem>
                <MenuItem value="factory">Factory</MenuItem>
                <MenuItem value="warehouse">Warehouse</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth variant="outlined">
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
          </Box>
        );

      case 2:
        return (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <Box sx={{ gridColumn: '1 / -1' }}>
              <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                Financial Assessment
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Box>

            <TextField
              fullWidth
              required
              label="Monthly Income (₹)"
              type="number"
              variant="outlined"
              value={formData.monthlyIncome}
              onChange={(e) => handleChange('monthlyIncome', e.target.value)}
            />

            <TextField
              fullWidth
              label="Monthly Expenses (₹)"
              type="number"
              variant="outlined"
              value={formData.monthlyExpenses}
              onChange={(e) => handleChange('monthlyExpenses', e.target.value)}
            />

            <TextField
              fullWidth
              label="Existing Loans (₹)"
              type="number"
              variant="outlined"
              value={formData.existingLoans}
              onChange={(e) => handleChange('existingLoans', e.target.value)}
            />

            <FormControl fullWidth required variant="outlined">
              <InputLabel>Repayment Capacity</InputLabel>
              <Select
                value={formData.repaymentCapacity}
                onChange={(e) => handleChange('repaymentCapacity', e.target.value)}
                label="Repayment Capacity"
              >
                <MenuItem value="excellent">Excellent</MenuItem>
                <MenuItem value="good">Good</MenuItem>
                <MenuItem value="moderate">Moderate</MenuItem>
                <MenuItem value="weak">Weak</MenuItem>
              </Select>
            </FormControl>
          </Box>
        );

      case 3:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom color="primary">
                Photo Documentation
              </Typography>
              <Divider sx={{ mb: 3 }} />
              <Alert severity="info" sx={{ mb: 2 }}>
                All photos must be captured with geolocation. Location must match the business address.
              </Alert>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CameraAltIcon color="primary" />
                      <Typography variant="subtitle1" fontWeight={600}>
                        Applicant Photo *
                      </Typography>
                    </Stack>
                    <PhotoCaptureWithGeo
                      label="Capture Applicant Photo"
                      onCapture={(data) => handlePhotoCapture('applicantPhoto', data)}
                      required
                      expectedPincode={caseData?.pincode}
                    />
                    {formData.applicantPhoto && (
                      <Chip 
                        label={formData.applicantPhoto.locationMismatch ? "Location Mismatch (Flagged)" : "Photo Captured"} 
                        color={formData.applicantPhoto.locationMismatch ? "error" : "success"}
                        size="small" 
                      />
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CameraAltIcon color="primary" />
                      <Typography variant="subtitle1" fontWeight={600}>
                        Business Front Photo *
                      </Typography>
                    </Stack>
                    <PhotoCaptureWithGeo
                      label="Capture Business Front"
                      onCapture={(data) => handlePhotoCapture('businessFrontPhoto', data)}
                      required
                      expectedPincode={caseData?.pincode}
                    />
                    {formData.businessFrontPhoto && (
                      <Chip 
                        label={formData.businessFrontPhoto.locationMismatch ? "Location Mismatch (Flagged)" : "Photo Captured"} 
                        color={formData.businessFrontPhoto.locationMismatch ? "error" : "success"}
                        size="small" 
                      />
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CameraAltIcon color="primary" />
                      <Typography variant="subtitle1" fontWeight={600}>
                        Business Signboard Photo
                      </Typography>
                    </Stack>
                    <PhotoCaptureWithGeo
                      label="Capture Signboard (Optional)"
                      onCapture={(data) => handlePhotoCapture('businessSignboardPhoto', data)}
                      expectedPincode={caseData?.pincode}
                    />
                    {formData.businessSignboardPhoto && (
                      <Chip 
                        label={formData.businessSignboardPhoto.locationMismatch ? "Location Mismatch (Flagged)" : "Photo Captured"} 
                        color={formData.businessSignboardPhoto.locationMismatch ? "error" : "success"}
                        size="small" 
                      />
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 4:
        return (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <Box sx={{ gridColumn: '1 / -1' }}>
              <Typography variant="h6" sx={{ color: '#0d4689', fontWeight: 700, mb: 0.5 }}>
                Final Assessment & Recommendation
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Box>

            <Box sx={{ gridColumn: '1 / -1' }}>
              <FormControl component="fieldset" required sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 1, border: '1px solid #e2e8f0', width: '100%' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#475569' }}>Overall Assessment</Typography>
                <RadioGroup
                  row
                  value={formData.overallAssessment}
                  onChange={(e) => handleChange('overallAssessment', e.target.value)}
                >
                  <FormControlLabel value="positive" control={<Radio size="small" />} label={<Typography variant="body2">Positive</Typography>} />
                  <FormControlLabel value="neutral" control={<Radio size="small" />} label={<Typography variant="body2">Neutral</Typography>} />
                  <FormControlLabel value="negative" control={<Radio size="small" />} label={<Typography variant="body2">Negative</Typography>} />
                </RadioGroup>
              </FormControl>
            </Box>

            <FormControl fullWidth required variant="outlined">
              <InputLabel>Risk Level</InputLabel>
              <Select
                value={formData.riskLevel}
                onChange={(e) => handleChange('riskLevel', e.target.value)}
                label="Risk Level"
              >
                <MenuItem value="low">Low Risk</MenuItem>
                <MenuItem value="medium">Medium Risk</MenuItem>
                <MenuItem value="high">High Risk</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth required variant="outlined">
              <InputLabel>Recommendation</InputLabel>
              <Select
                value={formData.recommendation}
                onChange={(e) => handleChange('recommendation', e.target.value)}
                label="Recommendation"
              >
                <MenuItem value="approve">Approve</MenuItem>
                <MenuItem value="approve_with_conditions">Approve with Conditions</MenuItem>
                <MenuItem value="reject">Reject</MenuItem>
                <MenuItem value="refer_to_credit">Refer to Credit Team</MenuItem>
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
              placeholder="Add any additional observations or comments..."
            />
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box>
      {/* Autosave Indicator */}
      <Box sx={{ position: 'fixed', top: 80, right: 20, zIndex: 1000 }}>
        <AutosaveIndicator status={saveStatus} lastSaved={lastSaved} />
      </Box>

      {/* Hard Stop Alert */}
      {hasOpenQueries && (
        <Alert severity="error" sx={{ mb: 2 }}>
          <Typography variant="body2" fontWeight={600}>
            Hard Stop: Cannot submit with open queries
          </Typography>
          <Typography variant="caption">
            Please resolve all queries before submitting PD verification.
          </Typography>
        </Alert>
      )}

      {/* Stepper */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardContent sx={{ p: 4 }}>
          {renderStepContent(activeStep)}

          {/* Validation Messages & Navigation Buttons */}
          <Box sx={{ mt: 4 }}>
            {!validateStep(activeStep) && (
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
                startIcon={<NavigateBeforeIcon />}
                sx={{ px: 4, py: 1, fontWeight: 700 }}
              >
                Back
              </Button>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<SaveIcon />}
                  onClick={triggerSave}
                  sx={{ display: { xs: 'none', sm: 'inline-flex' }, fontWeight: 600 }}
                >
                  Save Draft
                </Button>

                {activeStep === steps.length - 1 ? (
                  <Button
                    variant="contained"
                    color="success"
                    startIcon={<SendIcon />}
                    onClick={handleSubmit}
                    disabled={!canSubmit()}
                    sx={{ px: 4, py: 1, fontWeight: 700 }}
                  >
                    Submit PD Verification
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    endIcon={<NavigateNextIcon />}
                    disabled={!validateStep(activeStep)}
                    sx={{ px: 4, py: 1, fontWeight: 700, bgcolor: '#0d4689', '&:hover': { bgcolor: '#0a3a71' } }}
                  >
                    Next
                  </Button>
                )}
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
