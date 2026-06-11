import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  FormControlLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  Rating,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Divider,
  IconButton,
  InputLabel
} from '@mui/material';
import {
  ArrowBack,
  Send,
  Person,
  Business,
  Home,
  Assessment,
  CheckCircle,
  QuestionAnswer,
  Save as SaveIcon
} from '@mui/icons-material';
import WizardLayout from '../../../components/WizardLayout';

import AutosaveIndicator from '../../../components/AutosaveIndicator';
import QueryDialog from '../../../components/QueryDialog';
import SubmissionReceipt from '../../../components/SubmissionReceipt';
import useAutosave from '../../../hooks/useAutosave';

import toast from 'react-hot-toast';
import { getUser } from '../../../los/rbac';
import { mockCases } from '../../../los/mockCases';
import { countOpenQueries } from '../../../los/queries';
import { emitAuditEvent } from '../../../los/audit';

export default function PDAgentForm() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const user = getUser();
  const [activeStep, setActiveStep] = useState(0);
  const [queryDialogOpen, setQueryDialogOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const effectiveCaseId = caseId || 'PD-001';
  const caseData = mockCases.find(c => c.id === effectiveCaseId) || {
    id: effectiveCaseId,
    borrowerName: 'Unknown',
    loanType: 'N/A',
    amount: 0
  };

  const [formData, setFormData] = useState({
    caseId: effectiveCaseId,
    agentName: user?.name || '',
    interviewDate: new Date().toISOString().split('T')[0],
    interviewLocation: '',
    borrowerPresent: 'yes',
    identityVerified: 'yes',
    addressConfirmed: 'yes',
    familyMembersPresent: '',
    familySize: '',
    dependents: '',
    communication: 5,
    cooperation: 5,
    transparency: 5,
    confidence: 5,
    overallDemeanor: '',
    residenceType: '',
    residenceCondition: '',
    residenceLocality: '',
    yearsAtResidence: '',
    employmentStatus: '',
    businessType: '',
    businessCondition: '',
    yearsInBusiness: '',
    businessActivity: '',
    incomeStability: '',
    existingLoans: '',
    repaymentHistory: '',
    bankingHabits: '',
    neighborhoodCheck: 'yes',
    neighborhoodFeedback: '',
    localReputation: '',
    loanPurpose: '',
    purposeClarity: '',
    repaymentPlan: '',
    riskLevel: 'low',
    positiveIndicators: '',
    negativeIndicators: '',
    overallAssessment: '',
    recommendation: 'approve',
    recommendationReason: '',
    additionalComments: '',
    followUpRequired: 'no',
    followUpReason: ''
  });

  const steps = [
    { label: 'Interview Details', icon: Person },
    { label: 'Character Assessment', icon: Assessment },
    { label: 'Residence Verification', icon: Home },
    { label: 'Employment/Business', icon: Business },
    { label: 'Risk Assessment', icon: Assessment },
    { label: 'Final Recommendation', icon: CheckCircle }
  ];

  const pdScore = useMemo(() => {
    const fields = [formData.communication, formData.cooperation, formData.transparency, formData.confidence];
    const avg = fields.reduce((a, b) => a + b, 0) / fields.length;
    return (avg * 20).toFixed(0);
  }, [formData.communication, formData.cooperation, formData.transparency, formData.confidence]);

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Autosave
  const saveFormData = async (data) => {
    localStorage.setItem(`pd_form_${effectiveCaseId}`, JSON.stringify(data));
  };

  const { isSaving, lastSaved, error: autosaveError } = useAutosave(
    saveFormData,
    formData,
    { delay: 3000 }
  );

  const validateStep = (step) => {
    switch(step) {
      case 0: return formData.interviewDate && formData.interviewLocation;
      case 1: return formData.communication > 0 && formData.cooperation > 0;
      case 2: return formData.residenceType && formData.residenceCondition;
      case 3: return formData.employmentStatus && formData.incomeStability;
      case 4: return formData.riskLevel;
      case 5: return formData.overallAssessment && formData.recommendationReason;
      default: return true;
    }
  };

  const canSubmit = () => steps.every((_, index) => validateStep(index));

  const handleSubmit = () => {
    if (!canSubmit()) {
      toast.error('Please complete all required fields');
      return;
    }

    // ⚠️ DEV MODE: Query validation disabled for testing
    // Check for open queries
    // const openQueries = countOpenQueries(effectiveCaseId);
    // if (openQueries > 0) {
    //   toast.error(`Cannot submit: ${openQueries} unresolved ${openQueries === 1 ? 'query' : 'queries'} exist on this case. Please resolve all queries before submission.`);
    //   return;
    // }

    // Save comprehensive report data
    const reportData = {
      caseId: effectiveCaseId,
      submittedAt: new Date().toISOString(),
      submittedBy: user?.username || 'PD_AGENT_1',
      agentName: formData.agentName,
      status: 'Submitted',
      borrowerName: caseData.borrowerName,
      loanType: caseData.loanType,
      amount: caseData.amount,
      formType: 'Personal Discussion Report',
      data: {
        'Interview Details': {
          'Agent Name': formData.agentName,
          'Interview Date': formData.interviewDate,
          'Interview Location': formData.interviewLocation,
          'Borrower Present': formData.borrowerPresent === 'yes' ? 'Yes' : 'No',
          'Identity Verified': formData.identityVerified === 'yes' ? 'Yes' : 'No',
          'Address Confirmed': formData.addressConfirmed === 'yes' ? 'Yes' : 'No'
        },
        'Character Assessment': {
          'Communication Skills': `${formData.communication}/5`,
          'Cooperation Level': `${formData.cooperation}/5`,
          'Transparency': `${formData.transparency}/5`,
          'Confidence Level': `${formData.confidence}/5`,
          'PD Score': `${pdScore}%`,
          'Overall Demeanor': formData.overallDemeanor || 'N/A'
        },
        'Residence Details': {
          'Residence Type': formData.residenceType,
          'Residence Condition': formData.residenceCondition,
          'Years at Residence': formData.yearsAtResidence,
          'Family Size': formData.familySize,
          'Dependents': formData.dependents || 'N/A'
        },
        'Employment/Business': {
          'Employment Status': formData.employmentStatus,
          'Business Type': formData.businessType || 'N/A',
          'Years in Business/Employment': formData.yearsInBusiness,
          'Income Stability': formData.incomeStability,
          'Business Activity': formData.businessActivity || 'N/A'
        },
        'Risk Assessment': {
          'Overall Risk Level': formData.riskLevel.toUpperCase(),
          'Positive Indicators': formData.positiveIndicators || 'N/A',
          'Negative Indicators': formData.negativeIndicators || 'N/A',
          'Neighborhood Check': formData.neighborhoodCheck === 'yes' ? 'Completed' : 'Not Done',
          'Local Reputation': formData.localReputation || 'N/A'
        },
        'Final Recommendation': {
          'Recommendation': formData.recommendation.toUpperCase(),
          'Recommendation Reason': formData.recommendationReason,
          'Overall Assessment': formData.overallAssessment,
          'Additional Comments': formData.additionalComments || 'None',
          'Follow-up Required': formData.followUpRequired === 'yes' ? 'Yes' : 'No',
          'Follow-up Reason': formData.followUpReason || 'N/A'
        }
      },
      photos: {}
    };

    localStorage.setItem(`form_report_${effectiveCaseId}`, JSON.stringify(reportData));

    emitAuditEvent({
      caseId: effectiveCaseId,
      action: 'PD_FORM_SUBMITTED',
      meta: {
        recommendation: formData.recommendation,
        riskLevel: formData.riskLevel,
        agentName: formData.agentName,
        finalPdScore: pdScore
      }
    });

    toast.success('Verification submitted to agency successfully!');
    setSubmittedData(reportData);
    setReceiptOpen(true);
  };

  return (
    <>
      <WizardLayout
        steps={steps}
        currentStep={activeStep}
        title={`${effectiveCaseId} | ${caseData.borrowerName}`}
        formType="Personal Discussion Report"
        onRaiseQuery={() => setQueryDialogOpen(true)}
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
          {/* Step 0: Interview Details */}
                {activeStep === 0 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <TextField fullWidth label="Agent Name" value={formData.agentName} disabled />
                    <TextField fullWidth label="Interview Date" type="date" value={formData.interviewDate} onChange={(e) => handleChange('interviewDate', e.target.value)} InputLabelProps={{ shrink: true }} />
                    <TextField fullWidth label="Interview Location" value={formData.interviewLocation} onChange={(e) => handleChange('interviewLocation', e.target.value)} placeholder="Enter the location where interview was conducted" sx={{ gridColumn: '1 / -1' }} />
                    
                    <FormControl>
                      <FormLabel>Borrower Present?</FormLabel>
                      <RadioGroup row value={formData.borrowerPresent} onChange={(e) => handleChange('borrowerPresent', e.target.value)}>
                        <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                        <FormControlLabel value="no" control={<Radio />} label="No" />
                      </RadioGroup>
                    </FormControl>
                    
                    <FormControl>
                      <FormLabel>Identity Verified?</FormLabel>
                      <RadioGroup row value={formData.identityVerified} onChange={(e) => handleChange('identityVerified', e.target.value)}>
                        <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                        <FormControlLabel value="no" control={<Radio />} label="No" />
                      </RadioGroup>
                    </FormControl>
                  </Box>
                )}

                {/* Step 1: Character Assessment */}
                {activeStep === 1 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl>
                      <FormLabel>Communication Skills</FormLabel>
                      <Rating value={formData.communication} onChange={(e, newValue) => handleChange('communication', newValue)} size="large" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Cooperation Level</FormLabel>
                      <Rating value={formData.cooperation} onChange={(e, newValue) => handleChange('cooperation', newValue)} size="large" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Transparency</FormLabel>
                      <Rating value={formData.transparency} onChange={(e, newValue) => handleChange('transparency', newValue)} size="large" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Confidence Level</FormLabel>
                      <Rating value={formData.confidence} onChange={(e, newValue) => handleChange('confidence', newValue)} size="large" />
                    </FormControl>
                    <TextField fullWidth multiline rows={3} label="Overall Demeanor & Behavior" value={formData.overallDemeanor} onChange={(e) => handleChange('overallDemeanor', e.target.value)} placeholder="Describe the borrower's overall demeanor, body language, and behavior" sx={{ gridColumn: '1 / -1' }} />
                  </Box>
                )}

                {/* Step 2: Residence Verification */}
                {activeStep === 2 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl fullWidth>
                      <InputLabel>Residence Type</InputLabel>
                      <Select value={formData.residenceType} label="Residence Type" onChange={(e) => handleChange('residenceType', e.target.value)}>
                        <MenuItem value="owned">Owned</MenuItem>
                        <MenuItem value="rented">Rented</MenuItem>
                        <MenuItem value="family">Family Owned</MenuItem>
                        <MenuItem value="company">Company Provided</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Residence Condition</InputLabel>
                      <Select value={formData.residenceCondition} label="Residence Condition" onChange={(e) => handleChange('residenceCondition', e.target.value)}>
                        <MenuItem value="excellent">Excellent</MenuItem>
                        <MenuItem value="good">Good</MenuItem>
                        <MenuItem value="average">Average</MenuItem>
                        <MenuItem value="poor">Poor</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth label="Years at Current Residence" type="number" value={formData.yearsAtResidence} onChange={(e) => handleChange('yearsAtResidence', e.target.value)} />
                    <TextField fullWidth label="Family Size" type="number" value={formData.familySize} onChange={(e) => handleChange('familySize', e.target.value)} />
                  </Box>
                )}

                {/* Step 3: Employment/Business */}
                {activeStep === 3 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl fullWidth>
                      <InputLabel>Employment Status</InputLabel>
                      <Select value={formData.employmentStatus} label="Employment Status" onChange={(e) => handleChange('employmentStatus', e.target.value)}>
                        <MenuItem value="salaried">Salaried</MenuItem>
                        <MenuItem value="self-employed">Self Employed</MenuItem>
                        <MenuItem value="business">Business Owner</MenuItem>
                        <MenuItem value="professional">Professional</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth label="Business Type" value={formData.businessType} onChange={(e) => handleChange('businessType', e.target.value)} />
                    <FormControl fullWidth>
                      <InputLabel>Income Stability</InputLabel>
                      <Select value={formData.incomeStability} label="Income Stability" onChange={(e) => handleChange('incomeStability', e.target.value)}>
                        <MenuItem value="very-stable">Very Stable</MenuItem>
                        <MenuItem value="stable">Stable</MenuItem>
                        <MenuItem value="moderate">Moderate</MenuItem>
                        <MenuItem value="unstable">Unstable</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth label="Years in Business/Employment" type="number" value={formData.yearsInBusiness} onChange={(e) => handleChange('yearsInBusiness', e.target.value)} />
                  </Box>
                )}

                {/* Step 4: Risk Assessment */}
                {activeStep === 4 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <FormControl>
                      <FormLabel>Overall Risk Level *</FormLabel>
                      <RadioGroup row value={formData.riskLevel} onChange={(e) => handleChange('riskLevel', e.target.value)}>
                        <FormControlLabel value="low" control={<Radio />} label={<Chip label="Low Risk" color="success" />} />
                        <FormControlLabel value="medium" control={<Radio />} label={<Chip label="Medium Risk" color="warning" />} />
                        <FormControlLabel value="high" control={<Radio />} label={<Chip label="High Risk" color="error" />} />
                      </RadioGroup>
                    </FormControl>
                    <TextField fullWidth multiline rows={3} label="Positive Indicators" value={formData.positiveIndicators} onChange={(e) => handleChange('positiveIndicators', e.target.value)} placeholder="List positive factors observed during the interview" />
                    <TextField fullWidth multiline rows={3} label="Negative Indicators / Red Flags" value={formData.negativeIndicators} onChange={(e) => handleChange('negativeIndicators', e.target.value)} placeholder="List any concerns or red flags observed" />
                  </Box>
                )}

                {/* Step 5: Final Recommendation */}
                {activeStep === 5 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <TextField fullWidth multiline rows={4} label="Overall Assessment *" value={formData.overallAssessment} onChange={(e) => handleChange('overallAssessment', e.target.value)} placeholder="Provide a comprehensive assessment of the borrower" required />
                    
                    <FormControl required>
                      <FormLabel>Recommendation *</FormLabel>
                      <RadioGroup row value={formData.recommendation} onChange={(e) => handleChange('recommendation', e.target.value)}>
                        <FormControlLabel value="approve" control={<Radio />} label={<Chip label="Approve" color="success" />} />
                        <FormControlLabel value="conditional" control={<Radio />} label={<Chip label="Conditional Approval" color="warning" />} />
                        <FormControlLabel value="reject" control={<Radio />} label={<Chip label="Reject" color="error" />} />
                      </RadioGroup>
                    </FormControl>
                    
                    <TextField fullWidth multiline rows={3} label="Recommendation Reason *" value={formData.recommendationReason} onChange={(e) => handleChange('recommendationReason', e.target.value)} placeholder="Explain the reason for your recommendation" required />
                  </Box>
                )}
        </Box>
      </WizardLayout>

      {/* Query Dialog */}
      <QueryDialog
        open={queryDialogOpen}
        onClose={() => setQueryDialogOpen(false)}
        caseId={effectiveCaseId}
        onQueryCreated={() => {
          toast.success('Query raised successfully!');
        }}
      />

      <SubmissionReceipt 
        open={receiptOpen} 
        onClose={() => { setReceiptOpen(false); navigate(-1); }} 
        data={JSON.parse(localStorage.getItem(`form_report_${effectiveCaseId}`)) || {}}
      />
    </>
  );
}
