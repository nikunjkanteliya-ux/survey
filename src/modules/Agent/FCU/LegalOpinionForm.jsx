import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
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
  StepLabel,
  Paper,
  IconButton
} from '@mui/material';
import { 
  ArrowBack,
  Send,
  Gavel,
  CheckCircle,
  QuestionAnswer,
  Save as SaveIcon,
  ManageSearch,
  FactCheck,
  AssignmentTurnedIn
} from '@mui/icons-material';
import WizardLayout from '../../../components/WizardLayout';

import AutosaveIndicator from '../../../components/AutosaveIndicator';
import QueryDialog from '../../../components/QueryDialog';
import useAutosave from '../../../hooks/useAutosave';
import { emitAuditEvent } from '../../../los/audit';
import { countOpenQueries } from '../../../los/queries';
import toast from 'react-hot-toast';
import { mockCases } from '../../../los/mockCases';
import SubmissionReceipt from '../../../components/SubmissionReceipt';

export default function LegalOpinionForm() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [queryDialogOpen, setQueryDialogOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const effectiveCaseId = caseId || 'FCU-2001';
  const rawCase = mockCases.find(c => c.id === effectiveCaseId) || mockCases[0];
  
  const caseData = {
    id: rawCase.id,
    applicantName: rawCase.borrowerName || 'N/A'
  };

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
    { label: 'Title Search History', icon: ManageSearch },
    { label: 'Legal & Litigation Check', icon: Gavel },
    { label: 'Statutory Compliance', icon: FactCheck },
    { label: 'Final Legal Opinion', icon: AssignmentTurnedIn }
  ];

  const handleChange = (field, value) => {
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
      case 2: return true;
      case 3: return formData.finalLegalOpinion;
      default: return true;
    }
  };

  const canSubmit = () => steps.every((_, index) => validateStep(index));

  const handleSubmit = () => {
    // Check for open queries
    const openQueries = countOpenQueries(effectiveCaseId);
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
        caseId: effectiveCaseId,
        submittedAt: new Date().toISOString(),
        submittedBy: 'LEGAL_AGENT_1',
        agentName: 'Legal Expert',
        status: 'Submitted',
        borrowerName: caseData.applicantName,
        loanType: 'Home Loan',
        amount: 2500000,
        formType: 'Legal Opinion Report',
        data: {
          'Title Search Details': {
            'Search Period': formData.titleSearchPeriod + ' years',
            'Previous Owners': formData.previousOwnersCount,
            'Property History Status': formData.propertyHistoryStatus,
            'Documents Verified': formData.chainOfDocuments.join(', ')
          },
          'Legal & Litigation Check': {
            'Legal Risk Level': formData.legalRiskLevel.toUpperCase(),
            'Court Cases Found': formData.courtCasesFound ? 'Yes' : 'No',
            'Court Case Details': formData.courtCaseDetails || 'N/A',
            'Encumbrance Certificate': formData.encumbranceCertificateStatus
          },
          'Statutory Compliance': {
            'Tax Paid Receipts': formData.taxPaidReceipts ? 'Available' : 'Not Available',
            'Approved Plan': formData.approvedPlanAvailable ? 'Available' : 'Not Available',
            'Property Tax Clearance': formData.propertyTaxClearance
          },
          'Final Legal Opinion': {
            'Opinion': formData.finalLegalOpinion,
            'Conditions for Sanction': formData.conditionsForSanction || 'None',
            'Lawyer Remarks': formData.lawyerRemarks
          }
        },
        photos: {} // Legal forms typically don't have photos
      };

      // Save to localStorage for report page
      localStorage.setItem(`form_report_${effectiveCaseId}`, JSON.stringify(reportData));

      emitAuditEvent({
        caseId: effectiveCaseId,
        action: 'LEGAL_OPINION_SUBMITTED',
        meta: {
          opinion: formData.finalLegalOpinion,
          riskLevel: formData.legalRiskLevel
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
          {/* Step 0: Title Search */}
                {activeStep === 0 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <TextField 
                      fullWidth 
                      required
                      label="Title Search Period (Years)" 
                      type="number"
                      value={formData.titleSearchPeriod}
                      onChange={(e) => handleChange('titleSearchPeriod', e.target.value)}
                    />
                    <TextField 
                      fullWidth 
                      label="Number of Previous Owners" 
                      type="number"
                      value={formData.previousOwnersCount}
                      onChange={(e) => handleChange('previousOwnersCount', e.target.value)}
                    />
                    <FormControl fullWidth required sx={{ gridColumn: '1 / -1' }}>
                      <InputLabel>Property History Status</InputLabel>
                      <Select value={formData.propertyHistoryStatus} label="Property History Status" onChange={(e) => handleChange('propertyHistoryStatus', e.target.value)}>
                        <MenuItem value="clear">Clear - No Issues Found</MenuItem>
                        <MenuItem value="minor">Minor Issues - Resolvable</MenuItem>
                        <MenuItem value="major">Major Issues - Legal Concerns</MenuItem>
                      </Select>
                    </FormControl>
                    
                    <Box sx={{ gridColumn: '1 / -1', p: 3, bgcolor: '#f8fafc', borderRadius: '16px' }}>
                      <Typography variant="subtitle2" fontWeight={800} mb={2}>Chain of Documents Verified</Typography>
                      <Stack spacing={1}>
                        <FormControlLabel control={<Checkbox checked={formData.chainOfDocuments.includes('sale_deed')} onChange={(e) => {
                          const val = 'sale_deed';
                          handleChange('chainOfDocuments', e.target.checked ? [...formData.chainOfDocuments, val] : formData.chainOfDocuments.filter(v => v !== val));
                        }} />} label="Sale Deed" />
                        <FormControlLabel control={<Checkbox checked={formData.chainOfDocuments.includes('mutation_records')} onChange={(e) => {
                          const val = 'mutation_records';
                          handleChange('chainOfDocuments', e.target.checked ? [...formData.chainOfDocuments, val] : formData.chainOfDocuments.filter(v => v !== val));
                        }} />} label="Mutation Records" />
                        <FormControlLabel control={<Checkbox checked={formData.chainOfDocuments.includes('encumbrance_cert')} onChange={(e) => {
                          const val = 'encumbrance_cert';
                          handleChange('chainOfDocuments', e.target.checked ? [...formData.chainOfDocuments, val] : formData.chainOfDocuments.filter(v => v !== val));
                        }} />} label="Encumbrance Certificate" />
                        <FormControlLabel control={<Checkbox checked={formData.chainOfDocuments.includes('7_12_extract')} onChange={(e) => {
                          const val = '7_12_extract';
                          handleChange('chainOfDocuments', e.target.checked ? [...formData.chainOfDocuments, val] : formData.chainOfDocuments.filter(v => v !== val));
                        }} />} label="7/12 Extract (Maharashtra)" />
                      </Stack>
                    </Box>
                  </Box>
                )}

                {/* Step 1: Legal & Litigation */}
                {activeStep === 1 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <FormControl fullWidth required>
                      <InputLabel>Legal Risk Level</InputLabel>
                      <Select value={formData.legalRiskLevel} label="Legal Risk Level" onChange={(e) => handleChange('legalRiskLevel', e.target.value)}>
                        <MenuItem value="low">Low Risk - Clean Title</MenuItem>
                        <MenuItem value="medium">Medium Risk - Minor Concerns</MenuItem>
                        <MenuItem value="high">High Risk - Litigation/Disputes</MenuItem>
                      </Select>
                    </FormControl>
                    
                    <Box sx={{ p: 3, bgcolor: '#fef2f2', borderRadius: '16px', border: '1px solid #fecaca' }}>
                      <FormControlLabel 
                        control={<Checkbox checked={formData.courtCasesFound} onChange={(e) => handleChange('courtCasesFound', e.target.checked)} />} 
                        label={<Typography fontWeight={800}>Court Cases Found Against Property</Typography>}
                      />
                      {formData.courtCasesFound && (
                        <TextField 
                          fullWidth 
                          multiline 
                          rows={4} 
                          label="Court Case Details" 
                          placeholder="Provide case number, court name, nature of dispute..."
                          value={formData.courtCaseDetails}
                          onChange={(e) => handleChange('courtCaseDetails', e.target.value)}
                          sx={{ mt: 2 }}
                        />
                      )}
                    </Box>

                    <FormControl fullWidth>
                      <InputLabel>Encumbrance Certificate Status</InputLabel>
                      <Select value={formData.encumbranceCertificateStatus} label="Encumbrance Certificate Status" onChange={(e) => handleChange('encumbranceCertificateStatus', e.target.value)}>
                        <MenuItem value="clear">Clear - No Encumbrances</MenuItem>
                        <MenuItem value="minor_charge">Minor Charge (e.g., Agricultural Loan)</MenuItem>
                        <MenuItem value="major_charge">Major Charge/Mortgage Existing</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                )}

                {/* Step 2: Statutory Compliance */}
                {activeStep === 2 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <Alert severity="info" sx={{ borderRadius: '16px' }}>
                      Verify all statutory compliance requirements for loan approval
                    </Alert>
                    
                    <Box sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: '16px' }}>
                      <Typography variant="subtitle2" fontWeight={800} mb={2}>Compliance Checklist</Typography>
                      <Stack spacing={2}>
                        <FormControlLabel 
                          control={<Checkbox checked={formData.taxPaidReceipts} onChange={(e) => handleChange('taxPaidReceipts', e.target.checked)} />} 
                          label="Property Tax Paid Receipts Available"
                        />
                        <FormControlLabel 
                          control={<Checkbox checked={formData.approvedPlanAvailable} onChange={(e) => handleChange('approvedPlanAvailable', e.target.checked)} />} 
                          label="Approved Building Plan Available"
                        />
                      </Stack>
                    </Box>

                    <FormControl fullWidth>
                      <InputLabel>Property Tax Clearance</InputLabel>
                      <Select value={formData.propertyTaxClearance} label="Property Tax Clearance" onChange={(e) => handleChange('propertyTaxClearance', e.target.value)}>
                        <MenuItem value="clear">All Taxes Paid & Up-to-date</MenuItem>
                        <MenuItem value="pending">Some Pending Dues</MenuItem>
                        <MenuItem value="arrears">Significant Arrears</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                )}

                {/* Step 3: Final Opinion */}
                {activeStep === 3 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <FormControl fullWidth required>
                      <InputLabel>Final Legal Opinion</InputLabel>
                      <Select value={formData.finalLegalOpinion} label="Final Legal Opinion" onChange={(e) => handleChange('finalLegalOpinion', e.target.value)}>
                        <MenuItem value="positive">Positive - Title is Clear & Marketable</MenuItem>
                        <MenuItem value="conditional">Conditional - Subject to Minor Compliance</MenuItem>
                        <MenuItem value="negative">Negative - Legal Risks Identified</MenuItem>
                      </Select>
                    </FormControl>

                    <TextField 
                      fullWidth 
                      multiline 
                      rows={4} 
                      label="Conditions for Sanction (if any)" 
                      placeholder="List any conditions that must be met before loan approval..."
                      value={formData.conditionsForSanction}
                      onChange={(e) => handleChange('conditionsForSanction', e.target.value)}
                    />

                    <TextField 
                      fullWidth 
                      multiline 
                      rows={6} 
                      label="Lawyer's Detailed Remarks" 
                      placeholder="Provide comprehensive legal opinion, risk assessment, and any recommendations..."
                      value={formData.lawyerRemarks}
                      onChange={(e) => handleChange('lawyerRemarks', e.target.value)}
                    />

                    {formData.finalLegalOpinion && (
                      <Alert severity={
                        formData.finalLegalOpinion === 'positive' ? 'success' : 
                        formData.finalLegalOpinion === 'conditional' ? 'warning' : 'error'
                      } sx={{ borderRadius: '16px' }}>
                        <Typography variant="subtitle2" fontWeight={800}>
                          {formData.finalLegalOpinion === 'positive' && 'Property is legally sound for loan disbursement'}
                          {formData.finalLegalOpinion === 'conditional' && 'Property can be approved subject to conditions'}
                          {formData.finalLegalOpinion === 'negative' && 'Legal issues identified - Not recommended for approval'}
                        </Typography>
                      </Alert>
                    )}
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
