import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Stack,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Alert,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import GavelIcon from '@mui/icons-material/Gavel';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';

import WizardLayout from '../../../components/WizardLayout';
import AutosaveIndicator from '../../../components/AutosaveIndicator';
import QueryDialog from '../../../components/QueryDialog';
import useAutosave from '../../../hooks/useAutosave';
import { emitAuditEvent } from '../../../los/audit';
import { mockCases } from '../../../los/mockCases';
import toast from 'react-hot-toast';
import SubmissionReceipt from '../../../components/SubmissionReceipt';

export default function LegalOpinionForm() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [queryDialogOpen, setQueryDialogOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const effectiveCaseId = caseId || 'FCU-2001';
  const rawCase = mockCases.find(c => c.id === effectiveCaseId) || mockCases[0];

  const [formData, setFormData] = useState({
    // Step 1: Title Search
    titleSearchPeriod: '',
    previousOwnersCount: '',
    propertyHistoryStatus: '',
    chainOfDocuments: [],
    
    // Step 2: Legal Findings
    legalRiskLevel: 'low',
    courtCasesFound: false,
    courtCaseDetails: '',
    encumbranceCertificateStatus: '',
    
    // Step 3: Statutory Compliance
    taxPaidReceipts: false,
    approvedPlanAvailable: false,
    propertyTaxClearance: '',
    
    // Step 4: Final Recommendation
    finalLegalOpinion: '',
    conditionsForSanction: '',
    lawyerRemarks: ''
  });

  const steps = [
    { label: 'Title Search History', icon: ManageSearchIcon },
    { label: 'Legal & Litigation Check', icon: GavelIcon },
    { label: 'Statutory Compliance', icon: FactCheckIcon },
    { label: 'Final Legal Opinion', icon: AssignmentTurnedInIcon }
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Autosave
  const saveFormData = async (data) => {
    localStorage.setItem(`legal_opinion_${effectiveCaseId}`, JSON.stringify(data));
  };

  const { isSaving, lastSaved, error: autosaveError } = useAutosave(
    saveFormData,
    formData,
    { delay: 3000 }
  );

  const validateStep = (step) => {
    switch(step) {
      case 0: return formData.titleSearchPeriod && formData.propertyHistoryStatus;
      case 1: return formData.legalRiskLevel;
      case 2: return true; // Statutory checks are optional for draft
      case 3: return formData.finalLegalOpinion;
      default: return true;
    }
  };

  const canSubmit = () => steps.every((_, index) => validateStep(index));

  const handleSubmit = () => {
    if (!canSubmit()) {
      toast.error('Please complete all required fields');
      return;
    }

    emitAuditEvent({
      caseId: effectiveCaseId,
      action: 'LEGAL_OPINION_SUBMITTED',
      meta: {
        opinion: formData.finalLegalOpinion,
        risk: formData.legalRiskLevel
      }
    });

    const reportData = {
      caseId: effectiveCaseId,
      submittedAt: new Date().toISOString(),
      agentName: 'Legal Expert',
      status: 'Submitted',
      borrowerName: rawCase.borrowerName,
      loanType: rawCase.loanType || 'Home Loan',
      amount: rawCase.amount || 2500000,
      formType: 'Legal Opinion Report',
      data: {
        'Title Search': {
          'Search Period': formData.titleSearchPeriod + ' Years',
          'History Status': formData.propertyHistoryStatus,
        },
        'Legal Findings': {
          'Risk Level': formData.legalRiskLevel,
          'Court Cases': formData.courtCasesFound ? 'Yes' : 'No',
          'Details': formData.courtCaseDetails || 'N/A'
        },
        'Final Recommendation': {
          'Opinion': formData.finalLegalOpinion,
          'Conditions': formData.conditionsForSanction || 'None',
          'Remarks': formData.lawyerRemarks || 'None'
        }
      },
      photos: {}
    };

    localStorage.setItem(`form_report_${effectiveCaseId}`, JSON.stringify(reportData));
    toast.success('Verification submitted to agency successfully!');
    setReceiptOpen(true);
  };

  return (
    <>
      <WizardLayout
        steps={steps}
        currentStep={activeStep}
        title={`${effectiveCaseId} | ${rawCase.borrowerName}`}
        formType="Legal Opinion Report"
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
                <Button variant="contained" onClick={handleSubmit} startIcon={<CheckCircleIcon />} sx={{ bgcolor: '#059669', px: { xs: 2, sm: 6 }, fontWeight: 800, borderRadius: '12px', '&:hover': { bgcolor: '#047857' }, whiteSpace: 'nowrap' }}>
                  Final Submission
                </Button>
              )}
            </Stack>
          </Stack>
        }
      >
        <Box sx={{ minHeight: '400px' }}>
          {activeStep === 0 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                      <TextField fullWidth label="Search Period (Years)" type="number" value={formData.titleSearchPeriod} onChange={(e) => handleChange('titleSearchPeriod', e.target.value)} placeholder="e.g. 13 or 30 years" />
                      <FormControl fullWidth>
                        <InputLabel>Property History Status</InputLabel>
                        <Select value={formData.propertyHistoryStatus} label="Property History Status" onChange={(e) => handleChange('propertyHistoryStatus', e.target.value)}>
                          <MenuItem value="clear">Clear Title</MenuItem>
                          <MenuItem value="minor_issues">Minor Discrepancies</MenuItem>
                          <MenuItem value="major_issues">Major Title Issues</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                    <Box sx={{ bgcolor: '#F8FAFC', p: 3, borderRadius: 2, border: '1px solid #E2E8F0' }}>
                      <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#64748B' }}>CHAIN OF DOCUMENTS VERIFIED</Typography>
                      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 1 }}>
                        {['Sale Deed', 'Mother Deed', 'Possession Certificate', 'Mutation Certificate', 'Encumbrance Certificate', 'Tax Receipts'].map(doc => (
                           <FormControlLabel key={doc} control={<Checkbox sx={{ '&.Mui-checked': { color: '#0d4689' } }} />} label={<Typography variant="body2">{doc}</Typography>} />
                        ))}
                      </Box>
                    </Box>
                  </Box>
                )}

                {activeStep === 1 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                      <FormControl fullWidth>
                        <InputLabel>Legal Risk Level</InputLabel>
                        <Select value={formData.legalRiskLevel} label="Legal Risk Level" onChange={(e) => handleChange('legalRiskLevel', e.target.value)}>
                          <MenuItem value="low">Low Risk - Safe for Lending</MenuItem>
                          <MenuItem value="medium">Medium Risk - Requires Indemnity</MenuItem>
                          <MenuItem value="high">High Risk - Not Recommended</MenuItem>
                        </Select>
                      </FormControl>
                      <Box sx={{ display: 'flex', alignItems: 'center', p: 1, bgcolor: formData.courtCasesFound ? '#FFF5F5' : 'transparent', borderRadius: 2, transition: 'all 0.3s ease' }}>
                        <FormControlLabel control={<Checkbox checked={formData.courtCasesFound} onChange={(e) => handleCheckboxChange('courtCasesFound', e.target.checked)} color="error" />} label={<Typography variant="body2" fontWeight={formData.courtCasesFound ? 700 : 400}>Court Cases / Litigations Found?</Typography>} />
                      </Box>
                    </Box>
                    {formData.courtCasesFound && (
                      <TextField fullWidth multiline rows={5} label="Detailed Litigation Findings" placeholder="Provide case numbers, court details, and current status of any ongoing legal disputes..." value={formData.courtCaseDetails} onChange={(e) => handleChange('courtCaseDetails', e.target.value)} variant="filled" />
                    )}
                    <Alert severity="info" sx={{ borderRadius: 2 }}>
                      Verification includes checking against District Court records and High Court registries for the last 15 years.
                    </Alert>
                  </Box>
                )}

                {activeStep === 2 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                       {[ "Conversion Certificate (NA) Verified", "Approved Building Plan Available", "Property Tax Clear Till Date", "Occupancy Certificate (OC) Issued", "Commencement Certificate", "Khata / Patta Verified" ].map((item, idx) => (
                         <Box key={idx} sx={{ p: 2, border: '1px solid #E2E8F0', borderRadius: 2, display: 'flex', alignItems: 'center', '&:hover': { bgcolor: '#F8FAFC' } }}>
                            <FormControlLabel control={<Checkbox />} label={<Typography variant="body2">{item}</Typography>} />
                         </Box>
                       ))}
                    </Box>
                  </Box>
                )}

                {activeStep === 3 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <Box sx={{ display: 'grid', gap: 3 }}>
                      <FormControl fullWidth>
                        <InputLabel>Final Legal Opinion</InputLabel>
                        <Select value={formData.finalLegalOpinion} label="Final Legal Opinion" onChange={(e) => handleChange('finalLegalOpinion', e.target.value)} sx={{ fontWeight: 700, color: formData.finalLegalOpinion === 'rejected' ? 'error.main' : 'inherit' }}>
                          <MenuItem value="approved">Title is Clear, Marketable & Valid</MenuItem>
                          <MenuItem value="conditional">Conditional Approval (Refer Conditions)</MenuItem>
                          <MenuItem value="rejected">Unclear Title - NOT RECOMMENDED</MenuItem>
                        </Select>
                      </FormControl>
                      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                        <TextField fullWidth multiline rows={4} label="Conditions for Sanction" placeholder="List any legal conditions that must be met prior to disbursement (e.g. original parent deed submission)..." value={formData.conditionsForSanction} onChange={(e) => handleChange('conditionsForSanction', e.target.value)} />
                        <TextField fullWidth multiline rows={4} label="Additional Lawyer Remarks" placeholder="Confidential remarks for the credit committee regarding the legal stability of the asset..." value={formData.lawyerRemarks} onChange={(e) => handleChange('lawyerRemarks', e.target.value)} />
                      </Box>
                    </Box>
                  </Box>
                )}
        </Box>
      </WizardLayout>
      <QueryDialog open={queryDialogOpen} onClose={() => setQueryDialogOpen(false)} caseId={effectiveCaseId} onQueryCreated={() => { toast.success('Query raised successfully!'); }} />
      <SubmissionReceipt 
        open={receiptOpen} 
        onClose={() => { setReceiptOpen(false); navigate(-1); }}
        data={JSON.parse(localStorage.getItem(`form_report_${effectiveCaseId}`)) || {}} 
      />
    </>
  );
}
