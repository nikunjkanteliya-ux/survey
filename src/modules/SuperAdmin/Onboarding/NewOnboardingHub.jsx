import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Box, Typography, Paper, Stack, Button, TextField, Select,
  MenuItem, FormControl, InputLabel, Checkbox, FormControlLabel,
  Stepper, Step, StepLabel, Divider, Grid, LinearProgress,
  IconButton, Chip, Alert
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import PersonIcon from '@mui/icons-material/Person';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
// Layout component
import WizardLayout from '../../../components/WizardLayout';

import AssignmentIcon from '@mui/icons-material/Assignment';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import VerifiedIcon from '@mui/icons-material/Verified';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import QrCodeIcon from '@mui/icons-material/QrCode';
import PreviewIcon from '@mui/icons-material/Preview';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import MapIcon from '@mui/icons-material/Map';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import AssuredWorkloadIcon from '@mui/icons-material/AssuredWorkload';
import HandshakeIcon from '@mui/icons-material/Handshake';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import AccountTreeIcon from '@mui/icons-material/AccountTree';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

const INDIVIDUAL_STEPS = [
  { label: 'Basic Details', sub: 'Name, DOB, PAN, Aadhaar', icon: AssignmentIcon },
  { label: 'Contact Details', sub: 'Mobile, Email, Address', icon: ContactPhoneIcon },
  { label: 'Role & Mapping', sub: 'Requested role and agency', icon: ManageAccountsIcon },
  { label: 'KPROS / KYC', sub: 'Verification status', icon: VerifiedIcon },
  { label: 'Document Upload', sub: 'ID and proof uploads', icon: FileUploadIcon },
  { label: 'Bank Details', sub: 'Account info and cheque', icon: AccountBalanceIcon },
  { label: 'QR / Invite', sub: 'Send onboarding invite', icon: QrCodeIcon },
  { label: 'Review & Submit', sub: 'Final review', icon: PreviewIcon }
];

const NON_INDIVIDUAL_STEPS = [
  { label: 'Entity Details', sub: 'Company Name, PAN, GST', icon: CorporateFareIcon },
  { label: 'Owner Details', sub: 'Authorized person info', icon: PersonPinIcon },
  { label: 'Address Details', sub: 'Reg & Op addresses', icon: MapIcon },
  { label: 'Bank Mapping', sub: 'Branch and admin mapping', icon: AccountBalanceIcon },
  { label: 'Service Module', sub: 'FI, FCU, Legal, etc.', icon: SettingsSuggestIcon },
  { label: 'Business KYC', sub: 'Entity verifications', icon: AssuredWorkloadIcon },
  { label: 'Agreement', sub: 'Template & signatures', icon: HandshakeIcon },
  { label: 'Rate Card', sub: 'Base rates & penalties', icon: RequestQuoteIcon },
  { label: 'Hierarchy Setup', sub: 'Managers and Agents', icon: AccountTreeIcon },
  { label: 'Territory & Loan Products', sub: 'Coverage area & products', icon: MapIcon },
  { label: 'QR / Invite', sub: 'Send onboarding invite', icon: QrCodeIcon },
  { label: 'Review & Submit', sub: 'Final review', icon: PreviewIcon }
];

function SectionTitle({ title }) {
  return (
    <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
      {title}
    </Typography>
  );
}

function SectionBox({ children }) {
  return (
    <Box sx={{ mb: 4, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
      {children}
    </Box>
  );
}

const STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi','Chandigarh','Jammu & Kashmir','Ladakh','Puducherry'];

const LOAN_PRODUCTS = ['Home Loan','Loan Against Property (LAP)','Auto Loan','Personal Loan','Education Loan','Business Loan','MSME Loan','Gold Loan','Two-Wheeler Loan','Commercial Vehicle Loan'];

function TerritoryLoanStep() {
  const [territories, setTerritories] = useState([
    { id: 1, state: 'Maharashtra', cities: 'Mumbai, Pune, Thane', pincodeRange: '400001 - 400099', jurisdictionType: 'Urban' }
  ]);
  const [loanProducts, setLoanProducts] = useState(['Home Loan', 'Loan Against Property (LAP)', 'Auto Loan']);
  const [productScope, setProductScope] = useState('Both');
  const [casePriority, setCasePriority] = useState('Normal');
  const [maxCases, setMaxCases] = useState('200');

  const addTerritory = () => {
    setTerritories(prev => [
      ...prev,
      { id: Date.now(), state: 'Delhi', cities: '', pincodeRange: '', jurisdictionType: 'Urban' }
    ]);
  };

  const removeTerritory = (id) => {
    if (territories.length === 1) return; // keep at least 1
    setTerritories(prev => prev.filter(t => t.id !== id));
  };

  const updateTerritory = (id, field, value) => {
    setTerritories(prev => prev.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  const toggleLoanProduct = (product) => {
    setLoanProducts(prev =>
      prev.includes(product) ? prev.filter(p => p !== product) : [...prev, product]
    );
  };

  return (
    <>
      {/* Territory Section */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>
          Territory / Coverage Areas
        </Typography>
        <Button
          size="small"
          startIcon={<AddIcon />}
          onClick={addTerritory}
          variant="outlined"
          sx={{ borderColor: P, color: P, textTransform: 'none', fontWeight: 700, fontFamily: '"Poppins",sans-serif', borderRadius: 2, fontSize: 12 }}
        >
          Add Territory
        </Button>
      </Stack>

      <Stack spacing={2} sx={{ mb: 3 }}>
        {territories.map((t, idx) => (
          <Paper key={t.id} elevation={0} sx={{ p: 2.5, border: `1px solid #e2e8f0`, borderRadius: 2, position: 'relative', bgcolor: '#fff' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocationOnIcon sx={{ fontSize: 16, color: P }} />
                <Typography sx={{ fontSize: 12, fontWeight: 700, color: P, fontFamily: '"Poppins",sans-serif' }}>
                  Territory {idx + 1}
                </Typography>
                <Chip label={t.state} size="small" sx={{ fontSize: 10, fontWeight: 700, bgcolor: `${P}15`, color: P, fontFamily: '"Poppins",sans-serif' }} />
              </Stack>
              {territories.length > 1 && (
                <IconButton size="small" onClick={() => removeTerritory(t.id)} sx={{ color: '#ef4444', '&:hover': { bgcolor: '#fee2e2' } }}>
                  <DeleteOutlineIcon sx={{ fontSize: 18 }} />
                </IconButton>
              )}
            </Stack>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <FormControl fullWidth size="small">
                <InputLabel>State</InputLabel>
                <Select label="State" value={t.state} onChange={e => updateTerritory(t.id, 'state', e.target.value)}
                  sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
                  {STATES.map(s => <MenuItem key={s} value={s} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{s}</MenuItem>)}
                </Select>
              </FormControl>
              <FormControl fullWidth size="small">
                <InputLabel>Jurisdiction Type</InputLabel>
                <Select label="Jurisdiction Type" value={t.jurisdictionType} onChange={e => updateTerritory(t.id, 'jurisdictionType', e.target.value)}
                  sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
                  {['Urban', 'Semi-Urban', 'Rural', 'Pan India'].map(j => <MenuItem key={j} value={j} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{j}</MenuItem>)}
                </Select>
              </FormControl>
              <TextField
                size="small" fullWidth label="Cities / Districts"
                placeholder="e.g. Mumbai, Pune, Thane"
                value={t.cities}
                onChange={e => updateTerritory(t.id, 'cities', e.target.value)}
                InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
                InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
              />
              <TextField
                size="small" fullWidth label="Pincode Range"
                placeholder="e.g. 400001 - 400099"
                value={t.pincodeRange}
                onChange={e => updateTerritory(t.id, 'pincodeRange', e.target.value)}
                InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
                InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
              />
            </Box>
          </Paper>
        ))}
      </Stack>

      {territories.length > 0 && (
        <Alert severity="info" sx={{ mb: 3, borderRadius: 2, fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>
          <b>{territories.length} territory area{territories.length > 1 ? 's' : ''}</b> assigned covering: {territories.map(t => t.state).join(', ')}
        </Alert>
      )}

      {/* Loan Products Section */}
      <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 1.5 }}>Loan Product Mapping</Typography>
      <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {LOAN_PRODUCTS.map(product => (
            <Chip
              key={product}
              label={product}
              onClick={() => toggleLoanProduct(product)}
              variant={loanProducts.includes(product) ? 'filled' : 'outlined'}
              sx={{
                fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 600,
                cursor: 'pointer',
                bgcolor: loanProducts.includes(product) ? `${P}15` : 'transparent',
                color: loanProducts.includes(product) ? P : '#64748b',
                borderColor: loanProducts.includes(product) ? P : '#e2e8f0',
                '&:hover': { bgcolor: `${P}10` }
              }}
            />
          ))}
        </Box>
      </Paper>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
        <FormControl fullWidth size="small">
          <InputLabel>Product Scope</InputLabel>
          <Select label="Product Scope" value={productScope} onChange={e => setProductScope(e.target.value)}
            sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
            <MenuItem value="Residential" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Residential</MenuItem>
            <MenuItem value="Commercial" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Commercial</MenuItem>
            <MenuItem value="Both" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Both</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Case Priority Level</InputLabel>
          <Select label="Case Priority Level" value={casePriority} onChange={e => setCasePriority(e.target.value)}
            sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
            <MenuItem value="High" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>High</MenuItem>
            <MenuItem value="Normal" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Normal</MenuItem>
            <MenuItem value="Low" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Low</MenuItem>
          </Select>
        </FormControl>
        <TextField size="small" fullWidth label="Bank Product Code" placeholder="e.g. HL-MH-001"
          InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
          InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
        />
        <TextField size="small" fullWidth label="Max Cases Per Month" value={maxCases} onChange={e => setMaxCases(e.target.value)}
          InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
          InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
        />
      </Box>
    </>
  );
}

export default function NewOnboardingHub() {
  const location = useLocation();
  const [type, setType] = useState('non-individual');
  const [activeStep, setActiveStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const qType = searchParams.get('type');
    if (qType === 'individual') setType('individual');
    else setType('non-individual');
  }, [location]);

  const steps = type === 'individual' ? INDIVIDUAL_STEPS : NON_INDIVIDUAL_STEPS;
  const progressPercent = Math.round(((activeStep + 1) / steps.length) * 100);

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      setSubmitted(true);
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  if (submitted) {
    return (
      <Box sx={{ bgcolor: BG, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
        <Paper elevation={0} sx={{ maxWidth: 500, width: '100%', p: 5, textAlign: 'center', borderRadius: '16px', border: `1px solid ${BORDER}` }}>
          <Box sx={{ width: 80, height: 80, borderRadius: '50%', bgcolor: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
            <CheckCircleIcon sx={{ fontSize: 40 }} />
          </Box>
          <Typography sx={{ fontSize: 22, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 1 }}>Onboarding Initiated</Typography>
          <Typography sx={{ fontSize: 14, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
            The {type} record has been created. A QR Code and onboarding invite has been sent to the specified email ID for remaining verification steps.
          </Typography>
          <Button variant="contained" onClick={() => window.close()} sx={{ bgcolor: P, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, px: 4 }}>Close Tab</Button>
        </Paper>
      </Box>
    );
  }

  const renderIndividualStep = (step) => {
    switch (step) {
      case 0: return (
        <>
          <SectionTitle title="Basic Details" />
          <SectionBox>
            <TextField fullWidth size="small" label="Full Name" />
            <TextField fullWidth size="small" type="date" label="Date of Birth" InputLabelProps={{ shrink: true }} />
            <FormControl fullWidth size="small"><InputLabel>Gender</InputLabel><Select label="Gender" defaultValue="Male"><MenuItem value="Male">Male</MenuItem><MenuItem value="Female">Female</MenuItem></Select></FormControl>
            <TextField fullWidth size="small" label="PAN" />
            <TextField fullWidth size="small" label="Aadhaar / KYC Reference" />
            <Box sx={{ border: `1px dashed ${BORDER}`, borderRadius: 1, p: 1.5, textAlign: 'center', cursor: 'pointer', bgcolor: '#f8fafc', '&:hover': { borderColor: P, bgcolor: `${P}05` } }}><UploadFileIcon fontSize="small" sx={{ color: '#94a3b8', mb: 0.5 }} /> <Typography sx={{ fontSize: 12, fontWeight: 700, color: P }}>Upload Photo</Typography></Box>
          </SectionBox>
        </>
      );
      case 1: return (
        <>
          <SectionTitle title="Contact Details" />
          <SectionBox>
            <TextField fullWidth size="small" label="Mobile Number" />
            <TextField fullWidth size="small" label="Email ID" type="email" />
            <TextField fullWidth size="small" label="Address Line 1" />
            <TextField fullWidth size="small" label="Address Line 2" />
            <TextField fullWidth size="small" label="State" />
            <TextField fullWidth size="small" label="City" />
            <TextField fullWidth size="small" label="Pincode" />
          </SectionBox>
        </>
      );
      case 2: return (
        <>
          <SectionTitle title="Role & Mapping" />
          <SectionBox>
            <FormControl fullWidth size="small">
              <InputLabel>Role Requested</InputLabel>
              <Select label="Role Requested" defaultValue="FI Agent">
                <MenuItem value="Agency Manager">Agency Manager</MenuItem>
                <MenuItem value="FI Agent">FI Agent</MenuItem>
                <MenuItem value="FCU Agent">FCU Agent</MenuItem>
                <MenuItem value="PD Agent">PD Agent</MenuItem>
                <MenuItem value="Legal Agent">Legal Agent</MenuItem>
                <MenuItem value="Valuation Agent">Valuation Agent</MenuItem>
              </Select>
            </FormControl>
            <TextField fullWidth size="small" label="Agency Mapping" />
            <TextField fullWidth size="small" label="Bank Mapping" />
            <TextField fullWidth size="small" label="Reporting Manager" />
            <FormControl fullWidth size="small"><InputLabel>Service Module</InputLabel><Select label="Service Module" defaultValue="FI"><MenuItem value="FI">FI</MenuItem><MenuItem value="FCU">FCU</MenuItem><MenuItem value="PD">PD</MenuItem><MenuItem value="Legal">Legal</MenuItem><MenuItem value="Valuation">Valuation</MenuItem></Select></FormControl>
            <TextField fullWidth size="small" label="Location Coverage" />
          </SectionBox>
        </>
      );
      case 3: return (
        <>
          <SectionTitle title="KPROS / KYC Details" />
          <SectionBox>
            <FormControl fullWidth size="small"><InputLabel>Identity Verification</InputLabel><Select label="Identity Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>PAN Verification</InputLabel><Select label="PAN Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Aadhaar / KYC Verification</InputLabel><Select label="Aadhaar / KYC Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Address Verification</InputLabel><Select label="Address Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Compliance Status</InputLabel><Select label="Compliance Status" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Clear">Clear</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Risk Status</InputLabel><Select label="Risk Status" defaultValue="Low"><MenuItem value="Low">Low</MenuItem><MenuItem value="High">High</MenuItem></Select></FormControl>
          </SectionBox>
        </>
      );
      case 4: return (
        <>
          <SectionTitle title="Document Upload" />
          <Box sx={{ mb: 4, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
            {['PAN Card', 'Aadhaar / KYC Proof', 'Address Proof', 'Photo', 'Bank Proof / Cancelled Cheque', 'Experience Certificate'].map(doc => (
              <Box key={doc} sx={{ border: `1px dashed ${BORDER}`, borderRadius: 2, p: 3, textAlign: 'center', cursor: 'pointer', bgcolor: '#f8fafc', '&:hover': { borderColor: P, bgcolor: `${P}05` } }}>
                <UploadFileIcon sx={{ color: '#94a3b8', mb: 1, fontSize: 28 }} />
                <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>{doc}</Typography>
              </Box>
            ))}
          </Box>
        </>
      );
      case 5: return (
        <>
          <SectionTitle title="Bank Details" />
          <SectionBox>
            <TextField fullWidth size="small" label="Account Holder Name" />
            <TextField fullWidth size="small" label="Bank Name" />
            <TextField fullWidth size="small" label="Account Number" />
            <TextField fullWidth size="small" label="IFSC Code" />
            <Box sx={{ border: `1px dashed ${BORDER}`, borderRadius: 1, p: 1.5, textAlign: 'center', cursor: 'pointer', bgcolor: '#f8fafc', '&:hover': { borderColor: P, bgcolor: `${P}05` } }}><UploadFileIcon fontSize="small" sx={{ color: '#94a3b8', mb: 0.5 }} /> <Typography sx={{ fontSize: 12, fontWeight: 700, color: P }}>Cancelled Cheque Upload</Typography></Box>
            <FormControl fullWidth size="small"><InputLabel>Bank Verification Status</InputLabel><Select label="Bank Verification Status" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
          </SectionBox>
        </>
      );
      case 6: return (
        <>
          <SectionTitle title="QR / Invite Generation" />
          <SectionBox>
            <TextField fullWidth size="small" label="Email ID" type="email" />
            <TextField fullWidth size="small" label="Mobile Number" />
            <TextField fullWidth size="small" type="date" label="QR Expiry Date" InputLabelProps={{ shrink: true }} />
          </SectionBox>
          <Button variant="outlined" sx={{ borderColor: P, color: P, textTransform: 'none', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>Generate & Send QR Invite</Button>
        </>
      );
      case 7: return (
        <>
          <SectionTitle title="Review & Submit" />
          <Paper elevation={0} sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: 2, border: `1px solid ${BORDER}`, mb: 3 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b', mb: 2, fontFamily: '"Poppins",sans-serif' }}>Onboarding Summary</Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Personal Details: <b style={{ color: '#059669' }}>Completed</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Role Mapping: <b style={{ color: '#059669' }}>Completed</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>KYC Status: <b>Pending</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Documents: <b style={{ color: '#059669' }}>Uploaded</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Bank Details: <b style={{ color: '#059669' }}>Added</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>QR Status: <b>Sent</b></Typography></Grid>
            </Grid>
          </Paper>
        </>
      );
      default: return null;
    }
  };

  const renderNonIndividualStep = (step) => {
    switch (step) {
      case 0: return (
        <>
          <SectionTitle title="Entity Details" />
          <SectionBox>
            <TextField fullWidth size="small" label="Agency / Company Name" />
            <TextField fullWidth size="small" label="Agency Code" />
            <FormControl fullWidth size="small">
              <InputLabel>Entity Type</InputLabel>
              <Select label="Entity Type" defaultValue="Pvt Ltd">
                <MenuItem value="Proprietorship">Proprietorship</MenuItem>
                <MenuItem value="Partnership">Partnership</MenuItem>
                <MenuItem value="Pvt Ltd">Pvt Ltd</MenuItem>
                <MenuItem value="LLP">LLP</MenuItem>
                <MenuItem value="Freelancer / Vendor">Freelancer / Vendor</MenuItem>
              </Select>
            </FormControl>
            <TextField fullWidth size="small" label="PAN" />
            <TextField fullWidth size="small" label="GST" />
            <TextField fullWidth size="small" label="Registration Number" />
            <TextField fullWidth size="small" type="date" label="Business Start Date" InputLabelProps={{ shrink: true }} />
          </SectionBox>
        </>
      );
      case 1: return (
        <>
          <SectionTitle title="Owner / Authorized Person Details" />
          <SectionBox>
            <TextField fullWidth size="small" label="Owner Name" />
            <TextField fullWidth size="small" label="Owner Mobile" />
            <TextField fullWidth size="small" label="Owner Email" type="email" />
            <TextField fullWidth size="small" label="Owner PAN" />
            <TextField fullWidth size="small" label="Owner Aadhaar / KYC Reference" />
            <TextField fullWidth size="small" label="Designation" />
          </SectionBox>
        </>
      );
      case 2: return (
        <>
          <SectionTitle title="Address Details" />
          <SectionBox>
            <TextField fullWidth size="small" label="Registered Address" />
            <TextField fullWidth size="small" label="Operational Address" />
            <TextField fullWidth size="small" label="State" />
            <TextField fullWidth size="small" label="City" />
            <TextField fullWidth size="small" label="Pincode" />
            <TextField fullWidth size="small" label="Serviceable Locations" />
          </SectionBox>
        </>
      );
      case 3: return (
        <>
          <SectionTitle title="Bank Mapping" />
          <SectionBox>
            <TextField fullWidth size="small" label="Bank Name" />
            <TextField fullWidth size="small" label="Branch" />
            <TextField fullWidth size="small" label="Bank Admin" />
            <TextField fullWidth size="small" label="Bank Manager" />
            <TextField fullWidth size="small" label="Product Mapping" />
          </SectionBox>
        </>
      );
      case 4: return (
        <>
          <SectionTitle title="Service Module Selection" />
          <Box sx={{ mb: 4, display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <FormControlLabel control={<Checkbox defaultChecked />} label={<Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 14 }}>FI (Field Investigation)</Typography>} />
            <FormControlLabel control={<Checkbox defaultChecked />} label={<Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 14 }}>FCU (Fraud Control Unit)</Typography>} />
            <FormControlLabel control={<Checkbox />} label={<Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 14 }}>PD (Personal Discussion)</Typography>} />
            <FormControlLabel control={<Checkbox />} label={<Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 14 }}>Legal Opinion</Typography>} />
            <FormControlLabel control={<Checkbox />} label={<Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 14 }}>Property Valuation</Typography>} />
          </Box>
        </>
      );
      case 5: return (
        <>
          <SectionTitle title="Business KYC" />
          <SectionBox>
            <FormControl fullWidth size="small"><InputLabel>PAN Verification</InputLabel><Select label="PAN Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>GST Verification</InputLabel><Select label="GST Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Business Registration</InputLabel><Select label="Business Registration" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Address Verification</InputLabel><Select label="Address Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Owner KYC Verification</InputLabel><Select label="Owner KYC Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Bank Account Verification</InputLabel><Select label="Bank Account Verification" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Verified">Verified</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Compliance Status</InputLabel><Select label="Compliance Status" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Clear">Clear</MenuItem></Select></FormControl>
            <FormControl fullWidth size="small"><InputLabel>Risk Status</InputLabel><Select label="Risk Status" defaultValue="Low"><MenuItem value="Low">Low</MenuItem><MenuItem value="High">High</MenuItem></Select></FormControl>
          </SectionBox>
        </>
      );
      case 6: return (
        <>
          <SectionTitle title="Agreement & Signatures" />
          <SectionBox>
            <FormControl fullWidth size="small"><InputLabel>Agreement Template</InputLabel><Select label="Agreement Template" defaultValue="Standard"><MenuItem value="Standard">Standard Agency v1</MenuItem></Select></FormControl>
            <TextField fullWidth size="small" label="Agreement Version" />
            <TextField fullWidth size="small" type="date" label="Agreement Start Date" InputLabelProps={{ shrink: true }} />
            <TextField fullWidth size="small" type="date" label="Agreement End Date" InputLabelProps={{ shrink: true }} />
            <Box sx={{ border: `1px dashed ${BORDER}`, borderRadius: 1, p: 1.5, textAlign: 'center', cursor: 'pointer', bgcolor: '#f8fafc', '&:hover': { borderColor: P, bgcolor: `${P}05` } }}><UploadFileIcon fontSize="small" sx={{ color: '#94a3b8', mb: 0.5 }} /> <Typography sx={{ fontSize: 12, fontWeight: 700, color: P }}>Agreement Upload / E-sign</Typography></Box>
            <FormControl fullWidth size="small"><InputLabel>Agreement Status</InputLabel><Select label="Agreement Status" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Sent for Signature">Sent for Signature</MenuItem><MenuItem value="Signed">Signed</MenuItem></Select></FormControl>
          </SectionBox>
        </>
      );
      case 7: return (
        <>
          <SectionTitle title="Rate Card Configuration" />
          <SectionBox>
            <TextField fullWidth size="small" label="Rate Card Name" />
            <TextField fullWidth size="small" label="Bank" />
            <TextField fullWidth size="small" label="Module" />
            <TextField fullWidth size="small" label="Product" />
            <TextField fullWidth size="small" label="Verification Type" />
            <TextField fullWidth size="small" label="Location" />
            <TextField fullWidth size="small" label="Base Rate (₹)" />
            <TextField fullWidth size="small" label="Urgent Rate (₹)" />
            <TextField fullWidth size="small" label="SLA Penalty (%)" />
            <TextField fullWidth size="small" type="date" label="Effective Date" InputLabelProps={{ shrink: true }} />
            <FormControl fullWidth size="small"><InputLabel>Approval Status</InputLabel><Select label="Approval Status" defaultValue="Pending"><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Approved">Approved</MenuItem></Select></FormControl>
          </SectionBox>
        </>
      );
      case 8: return (
        <>
          <SectionTitle title="Hierarchy Setup" />
          <SectionBox>
            <TextField fullWidth size="small" label="Agency Owner" />
            <TextField fullWidth size="small" label="Agency Manager" />
            <TextField fullWidth size="small" label="FI Agent" />
            <TextField fullWidth size="small" label="FCU Agent" />
            <TextField fullWidth size="small" label="PD Agent" />
            <TextField fullWidth size="small" label="Legal Agent" />
            <TextField fullWidth size="small" label="Valuation Agent" />
            <TextField fullWidth size="small" label="Reporting Bank Manager" />
          </SectionBox>
        </>
      );
      case 9: return (
        <>
          <SectionTitle title="Territory Assignment & Loan Products" />
          <TerritoryLoanStep />
        </>
      );
      case 10: return (
        <>
          <SectionTitle title="QR / Invite Generation" />
          <SectionBox>
            <TextField fullWidth size="small" label="Owner Email ID" type="email" />
            <TextField fullWidth size="small" label="Agency Manager Email ID" type="email" />
            <TextField fullWidth size="small" type="date" label="QR Expiry Date" InputLabelProps={{ shrink: true }} />
            <TextField fullWidth size="small" label="Allowed Roles" />
          </SectionBox>
          <Button variant="outlined" sx={{ borderColor: P, color: P, textTransform: 'none', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>Generate & Send QR Invite</Button>
        </>
      );
      case 11: return (
        <>
          <SectionTitle title="Review & Submit" />
          <Paper elevation={0} sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: 2, border: `1px solid ${BORDER}`, mb: 3 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b', mb: 2, fontFamily: '"Poppins",sans-serif' }}>Onboarding Summary</Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Entity Details: <b style={{ color: '#059669' }}>Completed</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Owner Details: <b style={{ color: '#059669' }}>Completed</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Bank Mapping: <b style={{ color: '#059669' }}>Completed</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Service Modules: <b style={{ color: '#059669' }}>Selected</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>KPROS / KYC: <b>Pending</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Agreement: <b style={{ color: '#059669' }}>Generated</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Rate Card: <b style={{ color: '#059669' }}>Attached</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Hierarchy: <b style={{ color: '#059669' }}>Setup</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Territory: <b style={{ color: '#059669' }}>Assigned</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>Loan Products: <b style={{ color: '#059669' }}>Mapped</b></Typography></Grid>
              <Grid item xs={6}><Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>QR Status: <b>Sent</b></Typography></Grid>
            </Grid>
          </Paper>
        </>
      );
      default: return null;
    }
  };

  return (
    <WizardLayout
      steps={steps}
      currentStep={activeStep}
      title={type === 'non-individual' ? 'New Non-Individual Onboarding' : 'New Individual Onboarding'}
      formType="Complete the steps to securely register the new stakeholder"
      completionPct={progressPercent}
      footer={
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
            {activeStep === steps.length - 1 ? 'Submit Onboarding' : 'Save & Next Step'}
          </Button>
        </>
      }
      successNode={submitted ? (
        <Paper elevation={0} sx={{ maxWidth: 500, width: '100%', p: 5, textAlign: 'center', borderRadius: '16px', border: `1px solid ${BORDER}` }}>
          <Box sx={{ width: 80, height: 80, borderRadius: '50%', bgcolor: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
            <CheckCircleIcon sx={{ fontSize: 40 }} />
          </Box>
          <Typography sx={{ fontSize: 22, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 1 }}>Onboarding Initiated</Typography>
          <Typography sx={{ fontSize: 14, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
            The {type} record has been created. A QR Code and onboarding invite has been sent to the specified email ID for remaining verification steps.
          </Typography>
          <Button variant="contained" onClick={() => window.close()} sx={{ bgcolor: P, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, px: 4 }}>Close Tab</Button>
        </Paper>
      ) : null}
    >
      <Paper elevation={0} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: '12px', border: `1px solid ${BORDER}`, bgcolor: '#fff', minHeight: { xs: 'auto', md: '500px' } }}>
        {type === 'individual' ? renderIndividualStep(activeStep) : renderNonIndividualStep(activeStep)}
      </Paper>
    </WizardLayout>
  );
}
