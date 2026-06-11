import { useState } from 'react';
import { Box, Typography, Stepper, Step, StepLabel, Button, Paper, TextField, MenuItem, Stack, Alert, Checkbox, Divider, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const P = '#0d4689';
const BORDER = '#e2e8f0';

const STEPS = [
  'Basic Details',
  'Individual Details',
  'Agency / Bank Mapping',
  'Case Selection',
  'Rate Card Calculation',
  'Deductions / Additions',
  'Preview',
  'Generate / Send'
];

export default function InvoiceGeneratorPage() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#f8fafc' }}>
      {/* Top Header */}
      <Paper elevation={0} sx={{ p: 2, px: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${BORDER}`, borderRadius: 0, position: 'sticky', top: 0, zIndex: 10, bgcolor: '#fff' }}>
        <Box>
          <Typography sx={{ fontSize: 18, fontWeight: 900, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>Invoice Generator</Typography>
          <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Generate and dispatch automated invoices.</Typography>
        </Box>
        <Button variant="outlined" size="small" onClick={() => window.close()} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b', borderColor: BORDER }}>
          Close Form
        </Button>
      </Paper>

      {/* Progress Bar under Header */}
      <Box sx={{ width: '100%', height: 4, bgcolor: '#e2e8f0' }}>
        <Box sx={{ width: `${((activeStep + 1) / STEPS.length) * 100}%`, height: '100%', bgcolor: P, transition: 'width 0.3s ease' }} />
      </Box>

      {/* Main Content Layout */}
      <Box sx={{ flexGrow: 1, display: 'flex', gap: 3, p: 4, maxWidth: 1200, mx: 'auto', width: '100%', pb: 12 }}>
        
        {/* Sidebar Stepper */}
        <Box sx={{ width: 280, flexShrink: 0 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: '12px', border: `1px solid ${BORDER}`, bgcolor: '#fff', position: 'sticky', top: 100, maxHeight: 'calc(100vh - 150px)', overflowY: 'auto' }}>
            <Typography sx={{ fontSize: 14, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
              Invoice Steps
            </Typography>
            <Stepper activeStep={activeStep} orientation="vertical" sx={{ '& .MuiStepIcon-root.Mui-active': { color: P }, '& .MuiStepIcon-root.Mui-completed': { color: '#059669' } }}>
              {STEPS.map((label, index) => (
                <Step key={label} completed={activeStep > index}>
                  <StepLabel sx={{ '& .MuiStepLabel-label': { fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: activeStep === index ? 700 : 500 } }}>
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Paper>
        </Box>

        {/* Main Content Area */}
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Paper elevation={0} sx={{ p: 4, borderRadius: '12px', border: `1px solid ${BORDER}`, bgcolor: '#fff', minHeight: '500px', overflowX: 'hidden' }}>
            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontSize: 12, fontWeight: 600, color: P, fontFamily: '"Poppins",sans-serif', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Step {activeStep + 1} of {STEPS.length}
              </Typography>
              <Typography sx={{ fontSize: 20, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mt: 0.5 }}>
                {STEPS[activeStep]}
              </Typography>
            </Box>
            <Divider sx={{ mb: 4 }} />

            {/* Dynamic Form Content Based on activeStep */}
            {activeStep === 0 && (
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                <TextField size="small" label="Invoice Number" defaultValue="INV-2026-0001" disabled fullWidth />
                <TextField size="small" type="date" label="Invoice Date" InputLabelProps={{ shrink: true }} fullWidth />
                <TextField size="small" label="Billing Month" select fullWidth><MenuItem value="May">May 2026</MenuItem></TextField>
                <TextField size="small" label="Invoice Type" select fullWidth><MenuItem value="Agent">Agent</MenuItem><MenuItem value="Manager">Manager</MenuItem><MenuItem value="Vendor">Vendor</MenuItem></TextField>
                <TextField size="small" type="date" label="Period From" InputLabelProps={{ shrink: true }} fullWidth />
                <TextField size="small" type="date" label="Period To" InputLabelProps={{ shrink: true }} fullWidth />
                <TextField size="small" label="Payment Cycle" select fullWidth><MenuItem value="Weekly">Weekly</MenuItem><MenuItem value="Monthly">Monthly</MenuItem></TextField>
              </Box>
            )}

            {activeStep === 1 && (
              <Box>
                <Alert severity="info" sx={{ mb: 3, borderRadius: '8px' }}>Select an individual to auto-fetch their completed/approved cases.</Alert>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                  <TextField size="small" label="Select Individual" select fullWidth><MenuItem value="rajesh">Rajesh Kumar (FI Agent)</MenuItem></TextField>
                  <TextField size="small" label="User ID" disabled defaultValue="USR-8821" fullWidth />
                  <TextField size="small" label="Mobile Number" disabled defaultValue="+91 9876543210" fullWidth />
                  <TextField size="small" label="Email ID" disabled defaultValue="rajesh.k@example.com" fullWidth />
                  <TextField size="small" label="PAN" disabled defaultValue="ABCDE1234F" fullWidth />
                  <TextField size="small" label="Role" disabled defaultValue="FI Agent" fullWidth />
                  <TextField size="small" label="Agency Name" disabled defaultValue="FastCheck Pvt Ltd" fullWidth />
                </Box>
              </Box>
            )}

            {activeStep === 2 && (
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                <TextField size="small" label="Agency Mapping" disabled defaultValue="FastCheck Pvt Ltd" fullWidth />
                <TextField size="small" label="Bank Mapping" disabled defaultValue="SBI, HDFC" fullWidth />
                <TextField size="small" label="Service Module" disabled defaultValue="FI, FCU" fullWidth />
                <TextField size="small" label="Location" disabled defaultValue="Mumbai" fullWidth />
                <TextField size="small" label="Reporting Manager" disabled defaultValue="Amit Verma" fullWidth />
              </Box>
            )}

            {activeStep === 3 && (
              <Table size="small">
                <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                  <TableRow>
                    <TableCell padding="checkbox"><Checkbox defaultChecked /></TableCell>
                    <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Case ID</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Customer</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Module</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell padding="checkbox"><Checkbox defaultChecked /></TableCell>
                    <TableCell>CS-4801</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                    <TableCell>FI</TableCell>
                    <TableCell>Completed</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell padding="checkbox"><Checkbox defaultChecked /></TableCell>
                    <TableCell>CS-4802</TableCell>
                    <TableCell>Priya Singh</TableCell>
                    <TableCell>FCU</TableCell>
                    <TableCell>QC Approved</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            )}

            {activeStep === 4 && (
              <Box>
                <Alert severity="success" sx={{ mb: 3, borderRadius: '8px' }}>Rate card logic applied: Base Rate + Extra Charges - Deductions.</Alert>
                <Table size="small">
                  <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Case ID</TableCell>
                      <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Base Rate</TableCell>
                      <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Urgent Incentive</TableCell>
                      <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>SLA Penalty</TableCell>
                      <TableCell sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Final Amount</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>CS-4801</TableCell>
                      <TableCell>₹300</TableCell>
                      <TableCell>₹50</TableCell>
                      <TableCell>-₹30</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: P }}>₹320</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>CS-4802</TableCell>
                      <TableCell>₹500</TableCell>
                      <TableCell>—</TableCell>
                      <TableCell>—</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: P }}>₹500</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Box>
            )}

            {activeStep === 5 && (
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                <TextField size="small" type="number" label="Manual Adjustment" fullWidth />
                <TextField size="small" label="Remarks (Mandatory for adjustment)" fullWidth />
                <TextField size="small" type="number" label="Travel Allowance" fullWidth />
                <TextField size="small" type="number" label="Other Charges" fullWidth />
              </Box>
            )}

            {activeStep === 6 && (
              <Paper elevation={0} sx={{ p: 4, border: '1px dashed #cbd5e1', bgcolor: '#f8fafc', borderRadius: 2 }}>
                <Stack direction="row" justifyContent="space-between" mb={2}>
                  <Typography sx={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: '"Poppins",sans-serif' }}>INVOICE: INV-2026-0001</Typography>
                  <Typography sx={{ fontSize: '1.2rem', fontWeight: 900, color: P, fontFamily: '"Poppins",sans-serif' }}>Total: ₹820</Typography>
                </Stack>
                <Divider sx={{ mb: 2 }} />
                <Typography sx={{ fontFamily: '"Poppins",sans-serif', mb: 1, fontSize: 14 }}><b>Individual:</b> Rajesh Kumar (USR-8821)</Typography>
                <Typography sx={{ fontFamily: '"Poppins",sans-serif', mb: 1, fontSize: 14 }}><b>Agency:</b> FastCheck Pvt Ltd</Typography>
                <Typography sx={{ fontFamily: '"Poppins",sans-serif', mb: 1, fontSize: 14 }}><b>Total Cases:</b> 2</Typography>
                <Typography sx={{ fontFamily: '"Poppins",sans-serif', mb: 1, fontSize: 14 }}><b>Deductions:</b> ₹30</Typography>
                <Typography sx={{ fontFamily: '"Poppins",sans-serif', mb: 1, fontSize: 14 }}><b>Net Payable:</b> ₹820</Typography>
              </Paper>
            )}

            {activeStep === 7 && (
              <Box sx={{ textAlign: 'center', py: 6 }}>
                <CheckCircleIcon sx={{ fontSize: 60, color: '#059669', mb: 2 }} />
                <Typography sx={{ fontSize: 24, fontWeight: 800, color: '#059669', mb: 1, fontFamily: '"Poppins",sans-serif' }}>Ready to Generate</Typography>
                <Typography sx={{ color: '#64748b', mb: 4, fontFamily: '"Poppins",sans-serif' }}>Invoice INV-2026-0001 for Rajesh Kumar is ready for dispatch.</Typography>
                <Stack direction="row" spacing={2} justifyContent="center">
                  <Button variant="outlined" startIcon={<FileDownloadIcon />} sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Download PDF</Button>
                  <Button variant="contained" sx={{ bgcolor: P, color: '#fff', textTransform: 'none', fontWeight: 700, borderRadius: 2, boxShadow: 'none' }}>Generate & Send Email</Button>
                </Stack>
              </Box>
            )}
          </Paper>
        </Box>
      </Box>

      {/* Sticky Footer */}
      <Paper elevation={4} sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, p: 2, px: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#fff', borderTop: `1px solid ${BORDER}`, zIndex: 100 }}>
        <Box>
          <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Progress: {Math.round(((activeStep) / (STEPS.length - 1)) * 100)}% completed</Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button disabled={activeStep === 0} onClick={handleBack} variant="outlined" sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2, borderColor: BORDER, color: '#475569' }}>
            Previous
          </Button>
          {activeStep < STEPS.length - 1 ? (
            <Button onClick={handleNext} variant="contained" sx={{ bgcolor: P, color: '#fff', textTransform: 'none', fontWeight: 600, borderRadius: 2, boxShadow: 'none' }}>
              Next Step
            </Button>
          ) : (
            <Button onClick={() => navigate('/super-admin/invoice')} variant="contained" sx={{ bgcolor: '#059669', color: '#fff', textTransform: 'none', fontWeight: 600, borderRadius: 2, boxShadow: 'none' }}>
              Finish
            </Button>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}
