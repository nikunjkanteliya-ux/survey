import { useState } from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import RateReviewIcon from '@mui/icons-material/RateReview';

import WizardLayout from '../../../components/WizardLayout';

// Step Components
import EmployeeBasicDetails from './components/EmployeeBasicDetails';
import EmployeeRoleAccess from './components/EmployeeRoleAccess';
import EmployeeDocuments from './components/EmployeeDocuments';
import EmployeeVerification from './components/EmployeeVerification';
import EmployeeReviewSubmit from './components/EmployeeReviewSubmit';

const P = '#0d4689';

const STEPS = [
  { label: 'Basic Details', sub: 'Name, Contact, Type', icon: InfoIcon },
  { label: 'Role & Mapping', sub: 'Department & Case Access', icon: AssignmentIndIcon },
  { label: 'Document Upload', sub: 'KYC & Authorizations', icon: UploadFileIcon },
  { label: 'Verification', sub: 'Check statuses', icon: VerifiedUserIcon },
  { label: 'Review & Submit', sub: 'Final review & login invite', icon: RateReviewIcon }
];

export default function AddEmployee() {
  const [activeStep, setActiveStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  // Global Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    role: '',
    department: '',
    caseVisibility: ''
  });

  const handleNext = () => {
    if (activeStep === STEPS.length - 1) {
      setSubmitted(true);
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0: return <EmployeeBasicDetails formData={formData} setFormData={setFormData} />;
      case 1: return <EmployeeRoleAccess formData={formData} setFormData={setFormData} />;
      case 2: return <EmployeeDocuments formData={formData} setFormData={setFormData} />;
      case 3: return <EmployeeVerification formData={formData} setFormData={setFormData} />;
      case 4: return <EmployeeReviewSubmit formData={formData} setFormData={setFormData} />;
      default: return null;
    }
  };

  const footer = (
    <>
      <Button 
        disabled={activeStep === 0} 
        onClick={handleBack} 
        sx={{ textTransform: 'none', fontWeight: 600, color: '#475569', fontFamily: '"Poppins",sans-serif', px: 3 }}
      >
        Back
      </Button>
      <Button 
        onClick={handleNext} 
        variant="contained" 
        sx={{ bgcolor: P, textTransform: 'none', fontWeight: 700, fontFamily: '"Poppins",sans-serif', px: 4, borderRadius: 2 }}
      >
        {activeStep === STEPS.length - 1 ? 'Submit & Generate Login' : 'Save & Next Step'}
      </Button>
    </>
  );

  const successNode = submitted ? (
    <Paper elevation={0} sx={{ maxWidth: 500, width: '100%', p: 5, textAlign: 'center', borderRadius: '16px', border: `1px solid #e2e8f0` }}>
      <Box sx={{ width: 80, height: 80, borderRadius: '50%', bgcolor: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
        <CheckCircleIcon sx={{ fontSize: 40 }} />
      </Box>
      <Typography sx={{ fontSize: 22, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 1 }}>Employee Onboarded</Typography>
      <Typography sx={{ fontSize: 14, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
        The employee record has been submitted successfully. Login credentials and instructions have been generated.
      </Typography>
      <Button variant="contained" onClick={() => window.close()} sx={{ bgcolor: P, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, px: 4 }}>Close Tab</Button>
    </Paper>
  ) : null;

  return (
    <WizardLayout
      steps={STEPS}
      currentStep={activeStep}
      title="Agency Employee Onboarding"
      formType="Register and map agency employees to specific roles and modules"
      completionPct={Math.round(((activeStep + 1) / STEPS.length) * 100)}
      footer={footer}
      successNode={successNode}
    >
      <Paper elevation={0} sx={{ p: { xs: 2, md: 4 }, borderRadius: '12px', border: `1px solid #e2e8f0`, bgcolor: '#fff', minHeight: { xs: 'auto', md: '500px' } }}>
        {renderStepContent(activeStep)}
      </Paper>
    </WizardLayout>
  );
}
