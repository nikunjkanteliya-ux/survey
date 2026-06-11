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
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton
} from '@mui/material';
import {
  ArrowBack,
  Send,
  Security,
  CheckCircle,
  QuestionAnswer,
  Save as SaveIcon,
  FactCheck,
  CreditScore,
  Gavel,
  Description
} from '@mui/icons-material';
import WizardLayout from '../../../components/WizardLayout';

import AutosaveIndicator from '../../../components/AutosaveIndicator';
import QueryDialog from '../../../components/QueryDialog';
import useAutosave from '../../../hooks/useAutosave';
import { emitAuditEvent } from '../../../los/audit';
import { mockCases } from '../../../los/mockCases';
import { countOpenQueries } from '../../../los/queries';
import toast from 'react-hot-toast';
import SubmissionReceipt from '../../../components/SubmissionReceipt';

export default function FCUAgentForm() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [queryDialogOpen, setQueryDialogOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const effectiveCaseId = caseId || 'FCU-001';
  const rawCase = mockCases.find(c => c.id === effectiveCaseId) || mockCases.find(c => c.module === 'FCU') || mockCases[0];
  
  const caseData = {
    id: rawCase.id,
    applicantName: rawCase.borrowerName || 'N/A'
  };

  const [formData, setFormData] = useState({
    documentChecklist: {
      panCard: { received: false, verified: false, remarks: '' },
      aadhaarCard: { received: false, verified: false, remarks: '' },
      incomeProof: { received: false, verified: false, remarks: '' },
      bankStatements: { received: false, verified: false, remarks: '' },
      propertyDocuments: { received: false, verified: false, remarks: '' },
      coApplicantDocs: { received: false, verified: false, remarks: '' }
    },
    panVerification: '',
    aadhaarVerification: '',
    nameMatchStatus: '',
    photoMatch: '',
    addressVerification: '',
    employmentType: '',
    employerName: '',
    designation: '',
    monthlyIncome: '',
    incomeVerificationMethod: '',
    bankStatementAnalysis: '',
    averageBalance: '',
    titleDeedStatus: '',
    propertyOwnership: '',
    encumbranceCheck: '',
    propertyTaxStatus: '',
    legalOpinionRequired: false,
    cibilScore: '',
    bureauRemarks: '',
    previousLoanHistory: '',
    criminalRecordCheck: '',
    overallVerificationStatus: '',
    riskLevel: 'Low',
    deviationsFound: false,
    deviationDetails: '',
    fcuRecommendation: '',
    agentRemarks: '',
    agentSignature: ''
  });

  const steps = [
    { label: 'Document Checklist', icon: Description },
    { label: 'Identity Verification', icon: FactCheck },
    { label: 'Income & Employment', icon: Security },
    { label: 'Property Documents', icon: Gavel },
    { label: 'Credit & Background', icon: CreditScore },
    { label: 'Final Recommendation', icon: CheckCircle }
  ];

  const documentsList = [
    { key: 'panCard', label: 'PAN Card', mandatory: true },
    { key: 'aadhaarCard', label: 'Aadhaar Card', mandatory: true },
    { key: 'incomeProof', label: 'Income Proof (Salary Slips/ITR)', mandatory: true },
    { key: 'bankStatements', label: 'Bank Statements (6 months)', mandatory: true },
    { key: 'propertyDocuments', label: 'Property Documents', mandatory: false },
    { key: 'coApplicantDocs', label: 'Co-Applicant Documents', mandatory: false }
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDocumentChange = (docType, field, value) => {
    setFormData(prev => ({
      ...prev,
      documentChecklist: {
        ...prev.documentChecklist,
        [docType]: {
          ...prev.documentChecklist[docType],
          [field]: value
        }
      }
    }));
  };

  const saveFormData = async (data) => {
    localStorage.setItem(`fcu_form_${effectiveCaseId}`, JSON.stringify(data));
  };

  const { isSaving, lastSaved, error: autosaveError } = useAutosave(
    saveFormData,
    formData,
    { delay: 3000 }
  );

  const validateStep = (step) => {
    switch(step) {
      case 0: return Object.values(formData.documentChecklist).some(doc => doc.received);
      case 1: return formData.panVerification && formData.aadhaarVerification;
      case 2: return formData.employmentType && formData.monthlyIncome;
      case 3: return true;
      case 4: return formData.cibilScore;
      case 5: return formData.fcuRecommendation;
      default: return true;
    }
  };

  const canSubmit = () => steps.every((_, index) => validateStep(index));

  const handleSubmit = () => {
    // ⚠️ DEV MODE: Query validation disabled for testing
    // Check for open queries
    // const openQueries = countOpenQueries(effectiveCaseId);
    // if (openQueries > 0) {
    //   toast.error(`Cannot submit: ${openQueries} unresolved ${openQueries === 1 ? 'query' : 'queries'} exist on this case. Please resolve all queries before submission.`);
    //   return;
    // }

    if (!canSubmit()) {
      toast.error('Please complete all required fields');
      return;
    }

    const reportData = {
      caseId: effectiveCaseId,
      submittedAt: new Date().toISOString(),
      submittedBy: 'FCU_AGENT_1',
      agentName: 'FCU Specialist',
      status: 'Submitted',
      borrowerName: rawCase.borrowerName,
      loanType: 'Home Loan',
      amount: 2500000,
      formType: 'FCU Verification Report',
      data: {
        'Document Checklist': Object.entries(formData.documentChecklist).reduce((acc, [key, val]) => {
          const docName = documentsList.find(d => d.key === key)?.label || key;
          acc[docName] = {
            'Received': val.received ? 'Yes' : 'No',
            'Verified': val.verified ? 'Yes' : 'No',
            'Remarks': val.remarks || 'N/A'
          };
          return acc;
        }, {}),
        'Identity Verification': {
          'PAN Verification': formData.panVerification,
          'Aadhaar Verification': formData.aadhaarVerification,
          'Name Match Status': formData.nameMatchStatus,
          'Photo Match': formData.photoMatch,
          'Address Verification': formData.addressVerification || 'N/A'
        },
        'Income & Employment': {
          'Employment Type': formData.employmentType,
          'Employer Name': formData.employerName,
          'Designation': formData.designation,
          'Monthly Income': '₹' + parseFloat(formData.monthlyIncome || 0).toLocaleString(),
          'Verification Method': formData.incomeVerificationMethod,
          'Average Balance': '₹' + parseFloat(formData.averageBalance || 0).toLocaleString(),
          'Bank Statement Analysis': formData.bankStatementAnalysis || 'N/A'
        },
        'Property Documents': {
          'Title Deed Status': formData.titleDeedStatus || 'N/A',
          'Property Ownership': formData.propertyOwnership || 'N/A',
          'Encumbrance Check': formData.encumbranceCheck || 'N/A',
          'Property Tax Status': formData.propertyTaxStatus || 'N/A',
          'Legal Opinion Required': formData.legalOpinionRequired ? 'Yes' : 'No'
        },
        'Credit & Background': {
          'CIBIL Score': formData.cibilScore,
          'Previous Loan History': formData.previousLoanHistory,
          'Bureau Remarks': formData.bureauRemarks || 'N/A',
          'Criminal Record Check': formData.criminalRecordCheck
        },
        'Final Recommendation': {
          'Overall Status': formData.overallVerificationStatus,
          'Risk Level': formData.riskLevel,
          'Deviations Found': formData.deviationsFound ? 'Yes' : 'No',
          'Deviation Details': formData.deviationDetails || 'None',
          'FCU Recommendation': formData.fcuRecommendation,
          'Agent Remarks': formData.agentRemarks
        }
      },
      photos: {}
    };

    localStorage.setItem(`form_report_${effectiveCaseId}`, JSON.stringify(reportData));

    emitAuditEvent({
      caseId: effectiveCaseId,
      action: 'FCU_VERIFICATION_SUBMITTED',
      meta: {
        recommendation: formData.fcuRecommendation,
        riskLevel: formData.riskLevel,
        verificationStatus: formData.overallVerificationStatus
      }
    });
    
    toast.success('Verification submitted to agency successfully!');
    setReceiptOpen(true);
  };

  return (
    <>
      <WizardLayout
        steps={steps}
        currentStep={activeStep}
        title={`${caseData.id} | ${caseData.applicantName}`}
        formType="FCU Verification Report"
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
          {/* Step 0: Document Checklist */}
                {activeStep === 0 && (
                  <Box sx={{ display: 'grid', gap: 4 }}>
                    <TableContainer component={Paper} variant="outlined">
                      <Table>
                        <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 700 }}>Document Type</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="center">Mandatory</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="center">Received</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="center">Verified</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Remarks</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {documentsList.map((doc) => (
                            <TableRow key={doc.key} hover>
                              <TableCell>{doc.label}</TableCell>
                              <TableCell align="center">
                                {doc.mandatory ? (
                                  <Chip label="Yes" size="small" color="error" sx={{ fontWeight: 700 }} />
                                ) : (
                                  <Chip label="No" size="small" variant="outlined" />
                                )}
                              </TableCell>
                              <TableCell align="center">
                                <Checkbox
                                  checked={formData.documentChecklist[doc.key].received}
                                  onChange={(e) => handleDocumentChange(doc.key, 'received', e.target.checked)}
                                  color="primary"
                                />
                              </TableCell>
                              <TableCell align="center">
                                <Checkbox
                                  checked={formData.documentChecklist[doc.key].verified}
                                  onChange={(e) => handleDocumentChange(doc.key, 'verified', e.target.checked)}
                                  color="success"
                                  disabled={!formData.documentChecklist[doc.key].received}
                                />
                              </TableCell>
                              <TableCell>
                                <TextField
                                  fullWidth
                                  size="small"
                                  placeholder="Add remarks..."
                                  value={formData.documentChecklist[doc.key].remarks}
                                  onChange={(e) => handleDocumentChange(doc.key, 'remarks', e.target.value)}
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                    <Alert severity="info" sx={{ borderRadius: 2 }}>
                      Ensure all mandatory documents are received and verified before proceeding to next step.
                    </Alert>
                  </Box>
                )}

                {/* Step 1: Identity Verification */}
                {activeStep === 1 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl fullWidth>
                      <InputLabel>PAN Verification Status</InputLabel>
                      <Select value={formData.panVerification} label="PAN Verification Status" onChange={(e) => handleChange('panVerification', e.target.value)}>
                        <MenuItem value="verified">Verified - Matches with NSDL</MenuItem>
                        <MenuItem value="mismatch">Name Mismatch</MenuItem>
                        <MenuItem value="invalid">Invalid PAN</MenuItem>
                        <MenuItem value="pending">Pending Verification</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Aadhaar Verification Status</InputLabel>
                      <Select value={formData.aadhaarVerification} label="Aadhaar Verification Status" onChange={(e) => handleChange('aadhaarVerification', e.target.value)}>
                        <MenuItem value="verified">Verified - UIDAI Authenticated</MenuItem>
                        <MenuItem value="mismatch">Details Mismatch</MenuItem>
                        <MenuItem value="maskedNumber">Masked Number Provided</MenuItem>
                        <MenuItem value="pending">Pending Verification</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Name Match Status</InputLabel>
                      <Select value={formData.nameMatchStatus} label="Name Match Status" onChange={(e) => handleChange('nameMatchStatus', e.target.value)}>
                        <MenuItem value="exact">Exact Match Across All Docs</MenuItem>
                        <MenuItem value="minor">Minor Variation (e.g., initials)</MenuItem>
                        <MenuItem value="major">Major Mismatch - Needs Clarification</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Photo Match</InputLabel>
                      <Select value={formData.photoMatch} label="Photo Match" onChange={(e) => handleChange('photoMatch', e.target.value)}>
                        <MenuItem value="matched">Photo Matches Across Documents</MenuItem>
                        <MenuItem value="unclear">Unclear - Low Quality</MenuItem>
                        <MenuItem value="mismatch">Photo Mismatch</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth multiline rows={3} label="Address Verification Notes" placeholder="Compare address on Aadhaar, PAN, and current residence..." value={formData.addressVerification} onChange={(e) => handleChange('addressVerification', e.target.value)} sx={{ gridColumn: '1 / -1' }} />
                  </Box>
                )}

                {/* Step 2: Income & Employment */}
                {activeStep === 2 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl fullWidth>
                      <InputLabel>Employment Type</InputLabel>
                      <Select value={formData.employmentType} label="Employment Type" onChange={(e) => handleChange('employmentType', e.target.value)}>
                        <MenuItem value="salaried">Salaried</MenuItem>
                        <MenuItem value="selfEmployed">Self Employed</MenuItem>
                        <MenuItem value="business">Business Owner</MenuItem>
                        <MenuItem value="professional">Professional</MenuItem>
                        <MenuItem value="retired">Retired</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth label="Employer/Company Name" value={formData.employerName} onChange={(e) => handleChange('employerName', e.target.value)} />
                    <TextField fullWidth label="Designation" value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} />
                    <TextField fullWidth label="Monthly Income (₹)" type="number" value={formData.monthlyIncome} onChange={(e) => handleChange('monthlyIncome', e.target.value)} />
                    <FormControl fullWidth>
                      <InputLabel>Income Verification Method</InputLabel>
                      <Select value={formData.incomeVerificationMethod} label="Income Verification Method" onChange={(e) => handleChange('incomeVerificationMethod', e.target.value)}>
                        <MenuItem value="salarySlips">Salary Slips</MenuItem>
                        <MenuItem value="itr">ITR Returns</MenuItem>
                        <MenuItem value="form16">Form 16</MenuItem>
                        <MenuItem value="bankStatements">Bank Statements</MenuItem>
                        <MenuItem value="businessFinancials">Business Financials</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth label="Average Monthly Bank Balance (₹)" type="number" value={formData.averageBalance} onChange={(e) => handleChange('averageBalance', e.target.value)} />
                    <TextField fullWidth multiline rows={3} label="Bank Statement Analysis" placeholder="Analyze cash flows, salary credits, bounce charges, and overall banking behavior..." value={formData.bankStatementAnalysis} onChange={(e) => handleChange('bankStatementAnalysis', e.target.value)} sx={{ gridColumn: '1 / -1' }} />
                  </Box>
                )}

                {/* Step 3: Property Documents */}
                {activeStep === 3 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <Alert severity="warning" sx={{ gridColumn: '1 / -1', borderRadius: 2 }}>
                      Applicable only for Home Loans, Loan Against Property (LAP), or secured loans.
                    </Alert>
                    <FormControl fullWidth>
                      <InputLabel>Title Deed Status</InputLabel>
                      <Select value={formData.titleDeedStatus} label="Title Deed Status" onChange={(e) => handleChange('titleDeedStatus', e.target.value)}>
                        <MenuItem value="original">Original Received</MenuItem>
                        <MenuItem value="certified">Certified Copy Received</MenuItem>
                        <MenuItem value="pending">Pending Receipt</MenuItem>
                        <MenuItem value="na">Not Applicable</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Property Ownership</InputLabel>
                      <Select value={formData.propertyOwnership} label="Property Ownership" onChange={(e) => handleChange('propertyOwnership', e.target.value)}>
                        <MenuItem value="applicant">Applicant</MenuItem>
                        <MenuItem value="coapplicant">Co-Applicant</MenuItem>
                        <MenuItem value="joint">Joint Ownership</MenuItem>
                        <MenuItem value="thirdParty">Third Party</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Encumbrance Certificate Check</InputLabel>
                      <Select value={formData.encumbranceCheck} label="Encumbrance Certificate Check" onChange={(e) => handleChange('encumbranceCheck', e.target.value)}>
                        <MenuItem value="clear">Clear - No Encumbrance</MenuItem>
                        <MenuItem value="minor">Minor Encumbrance Noted</MenuItem>
                        <MenuItem value="major">Major Encumbrance - Risk</MenuItem>
                        <MenuItem value="pending">Pending Verification</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Property Tax Status</InputLabel>
                      <Select value={formData.propertyTaxStatus} label="Property Tax Status" onChange={(e) => handleChange('propertyTaxStatus', e.target.value)}>
                        <MenuItem value="updated">Updated Till Date</MenuItem>
                        <MenuItem value="overdue">Overdue Taxes</MenuItem>
                        <MenuItem value="pending">Pending Verification</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControlLabel control={<Checkbox checked={formData.legalOpinionRequired} onChange={(e) => handleChange('legalOpinionRequired', e.target.checked)} />} label="Legal Opinion Required for this Property" sx={{ gridColumn: '1 / -1' }} />
                  </Box>
                )}

                {/* Step 4: Credit & Background */}
                {activeStep === 4 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <TextField fullWidth label="CIBIL Score" type="number" value={formData.cibilScore} onChange={(e) => handleChange('cibilScore', e.target.value)} helperText="Credit score (300-900)" />
                    <FormControl fullWidth>
                      <InputLabel>Previous Loan History</InputLabel>
                      <Select value={formData.previousLoanHistory} label="Previous Loan History" onChange={(e) => handleChange('previousLoanHistory', e.target.value)}>
                        <MenuItem value="clean">Clean - No Defaults</MenuItem>
                        <MenuItem value="settled">Settled Accounts Present</MenuItem>
                        <MenuItem value="writeOff">Write-off Accounts Found</MenuItem>
                        <MenuItem value="none">No Previous Loans</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth multiline rows={3} label="Bureau Remarks" placeholder="Detailed analysis of credit report, DPD, utilization ratio, etc..." value={formData.bureauRemarks} onChange={(e) => handleChange('bureauRemarks', e.target.value)} sx={{ gridColumn: '1 / -1' }} />
                    <FormControl fullWidth sx={{ gridColumn: '1 / -1' }}>
                      <InputLabel>Criminal Record Check</InputLabel>
                      <Select value={formData.criminalRecordCheck} label="Criminal Record Check" onChange={(e) => handleChange('criminalRecordCheck', e.target.value)}>
                        <MenuItem value="clear">Clear - No Records Found</MenuItem>
                        <MenuItem value="minorOffense">Minor Offense Noted</MenuItem>
                        <MenuItem value="majorConcern">Major Concern - High Risk</MenuItem>
                        <MenuItem value="pending">Verification Pending</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                )}

                {/* Step 5: Final Recommendation */}
                {activeStep === 5 && (
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
                    <FormControl fullWidth>
                      <InputLabel>Overall Verification Status</InputLabel>
                      <Select value={formData.overallVerificationStatus} label="Overall Verification Status" onChange={(e) => handleChange('overallVerificationStatus', e.target.value)}>
                        <MenuItem value="positive">Positive - All Checks Clear</MenuItem>
                        <MenuItem value="satisfactory">Satisfactory with Minor Deviations</MenuItem>
                        <MenuItem value="negative">Negative - High Risk</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Risk Level</InputLabel>
                      <Select value={formData.riskLevel} label="Risk Level" onChange={(e) => handleChange('riskLevel', e.target.value)}>
                        <MenuItem value="Low">Low Risk</MenuItem>
                        <MenuItem value="Medium">Medium Risk</MenuItem>
                        <MenuItem value="High">High Risk</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControlLabel control={<Checkbox checked={formData.deviationsFound} onChange={(e) => handleChange('deviationsFound', e.target.checked)} color="warning" />} label={<Typography fontWeight={formData.deviationsFound ? 700 : 400}>Deviations Found?</Typography>} sx={{ gridColumn: '1 / -1' }} />
                    {formData.deviationsFound && (
                      <TextField fullWidth multiline rows={4} label="Deviation Details" placeholder="List all deviations found during verification..." value={formData.deviationDetails} onChange={(e) => handleChange('deviationDetails', e.target.value)} variant="filled" sx={{ gridColumn: '1 / -1' }} />
                    )}
                    <FormControl fullWidth required sx={{ gridColumn: '1 / -1' }}>
                      <InputLabel>FCU Recommendation</InputLabel>
                      <Select value={formData.fcuRecommendation} label="FCU Recommendation" onChange={(e) => handleChange('fcuRecommendation', e.target.value)} sx={{ fontWeight: 700 }}>
                        <MenuItem value="approved">Recommend for Approval</MenuItem>
                        <MenuItem value="conditional">Conditional Approval (Refer to Remarks)</MenuItem>
                        <MenuItem value="rejected">Not Recommended - Reject</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField fullWidth multiline rows={4} label="FCU Agent Remarks" placeholder="Provide detailed remarks for credit committee..." value={formData.agentRemarks} onChange={(e) => handleChange('agentRemarks', e.target.value)} sx={{ gridColumn: '1 / -1' }} />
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
