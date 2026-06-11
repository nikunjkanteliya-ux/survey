// import { useMemo, useState, useRef } from 'react';
// import {
//   Alert,
//   Box,
//   Button,
//   Checkbox,
//   Chip,
//   Divider,
//   FormControl,
//   FormControlLabel,
//   InputLabel,
//   LinearProgress,
//   MenuItem,
//   Paper,
//   Select,
//   Stack,
//   Step,
//   StepLabel,
//   Stepper,
//   TextField,
//   Typography,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   IconButton,
//   Snackbar
// } from '@mui/material';
// import {
//   ArrowBack,
//   ArrowForward,
//   Badge,
//   CheckCircle,
//   Close,
//   FactCheck,
//   PersonAdd,
//   Work,
//   Add as AddIcon,
//   Visibility,
//   Edit,
//   Delete,
//   CloudUpload,
//   VpnKey
// } from '@mui/icons-material';
// 
// const P = '#0d4689';
// const BG = '#f8fafc';
// const BORDER = '#e2e8f0';
// 
// const steps = [
//   { label: 'Basic Details', desc: 'Identity and joining details' },
//   { label: 'Role & Mapping', desc: 'Department, branch, reporting line' },
//   { label: 'Access Scope', desc: 'Role permissions and approval limits' },
//   { label: 'Documents', desc: 'Upload and manage documents' },
//   { label: 'Verification', desc: 'Compliance and background checks' },
//   { label: 'Review', desc: 'Submit recommendation' },
// ];
// 
// const initialForm = {
//   fullName: '',
//   employeeId: '',
//   email: '',
//   phone: '',
//   joiningDate: '',
//   employmentType: 'Full Time',
//   role: '',
//   department: '',
//   branch: 'Mumbai Central - BR001',
//   region: 'West',
//   ho: 'Mumbai HO',
//   reportingManager: '',
//   approvalLimit: '',
//   caseAccess: 'Branch Cases',
//   riskLevel: 'Low',
//   remarks: '',
//   documents: [], // Array of objects: { id, name, type, file, size }
//   documentsVerified: false
// };
// 
// function SectionTitle({ title, caption }) {
//   return (
//     <Box sx={{ mb: 3 }}>
//       <Typography sx={{ fontSize: 18, fontWeight: 900, color: '#0f172a' }}>{title}</Typography>
//       {caption && <Typography sx={{ fontSize: 13, color: '#64748b', mt: 0.5 }}>{caption}</Typography>}
//     </Box>
//   );
// }
// 
// function FieldGrid({ children, columns = { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' } }) {
//   return (
//     <Box sx={{ display: 'grid', gridTemplateColumns: columns, gap: 2.5 }}>
//       {children}
//     </Box>
//   );
// }
// 
// function SummaryItem({ label, value }) {
//   return (
//     <Box sx={{ p: 2, borderRadius: '8px', bgcolor: '#f8fafc', border: `1px solid ${BORDER}` }}>
//       <Typography sx={{ fontSize: 11, color: '#64748b', fontWeight: 800, textTransform: 'uppercase' }}>{label}</Typography>
//       <Typography sx={{ fontSize: 14, color: '#0f172a', fontWeight: 800, mt: 0.5 }}>{value || 'Not added'}</Typography>
//     </Box>
//   );
// }
// 
// export default function StaffOnboardingRecommendation() {
//   const [activeStep, setActiveStep] = useState(0);
//   const [submitted, setSubmitted] = useState(false);
//   const [form, setForm] = useState(initialForm);
// 
//   // Document Dialog State
//   const [docDialog, setDocDialog] = useState(false);
//   const [editingDocId, setEditingDocId] = useState(null);
//   const [docForm, setDocForm] = useState({ name: '', type: '', file: null });
//   const fileInputRef = useRef(null);
// 
//   // OTP Dialog State
//   const [otpDialog, setOtpDialog] = useState(false);
//   const [otp, setOtp] = useState('');
//   const [toast, setToast] = useState('');
// 
//   const progress = useMemo(() => Math.round(((activeStep + 1) / steps.length) * 100), [activeStep]);
// 
//   const updateForm = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//   };
// 
//   const handleNext = () => {
//     if (activeStep === steps.length - 1) {
//       setSubmitted(true);
//       return;
//     }
//     setActiveStep((prev) => prev + 1);
//   };
// 
//   const handleOpenDocDialog = (doc = null) => {
//     if (doc) {
//       setEditingDocId(doc.id);
//       setDocForm({ name: doc.name, type: doc.type, file: doc.file });
//     } else {
//       setEditingDocId(null);
//       setDocForm({ name: '', type: '', file: null });
//     }
//     setDocDialog(true);
//   };
// 
//   const handleSaveDoc = () => {
//     if (!docForm.name || !docForm.type || !docForm.file) {
//       setToast('Please complete all document fields');
//       return;
//     }
// 
//     if (editingDocId) {
//       setForm(prev => ({
//         ...prev,
//         documents: prev.documents.map(d => d.id === editingDocId ? { ...d, ...docForm } : d)
//       }));
//       setToast('Document updated');
//     } else {
//       const newDoc = {
//         id: Date.now().toString(),
//         ...docForm,
//         size: (docForm.file.size / 1024).toFixed(2) + ' KB'
//       };
//       setForm(prev => ({ ...prev, documents: [...prev.documents, newDoc] }));
//       setToast('Document added');
//     }
//     setDocDialog(false);
//   };
// 
//   const handleDeleteDoc = (id) => {
//     setForm(prev => ({ ...prev, documents: prev.documents.filter(d => d.id !== id) }));
//     setToast('Document deleted');
//   };
// 
//   const handleVerifyOtp = () => {
//     if (otp.length < 4) {
//       setToast('Invalid OTP');
//       return;
//     }
//     setForm(prev => ({ ...prev, documentsVerified: true }));
//     setOtpDialog(false);
//     setToast('Documents Verified Successfully');
//   };
// 
//   const renderStep = () => {
//     switch (activeStep) {
//       case 0:
//         return (
//           <>
//             <SectionTitle title="Basic Details" caption="Capture the staff identity details before role recommendation." />
//             <FieldGrid>
//               <TextField size="small" label="Full Name" value={form.fullName} onChange={(e) => updateForm('fullName', e.target.value)} />
//               <TextField size="small" label="Employee ID" value={form.employeeId} onChange={(e) => updateForm('employeeId', e.target.value)} />
//               <TextField size="small" label="Email ID" type="email" value={form.email} onChange={(e) => updateForm('email', e.target.value)} />
//               <TextField size="small" label="Mobile Number" value={form.phone} onChange={(e) => updateForm('phone', e.target.value)} />
//               <TextField size="small" label="Joining Date" type="date" InputLabelProps={{ shrink: true }} value={form.joiningDate} onChange={(e) => updateForm('joiningDate', e.target.value)} />
//               <FormControl size="small">
//                 <InputLabel>Employment Type</InputLabel>
//                 <Select label="Employment Type" value={form.employmentType} onChange={(e) => updateForm('employmentType', e.target.value)}>
//                   <MenuItem value="Full Time">Full Time</MenuItem>
//                   <MenuItem value="Contract">Contract</MenuItem>
//                   <MenuItem value="Probation">Probation</MenuItem>
//                   <MenuItem value="Consultant">Consultant</MenuItem>
//                 </Select>
//               </FormControl>
//             </FieldGrid>
//           </>
//         );
//       case 1:
//         return (
//           <>
//             <SectionTitle title="Role & Mapping" caption="Map the user to bank hierarchy for workload and reporting visibility." />
//             <FieldGrid>
//               <FormControl size="small">
//                 <InputLabel>Recommended Role</InputLabel>
//                 <Select label="Recommended Role" value={form.role} onChange={(e) => updateForm('role', e.target.value)}>
//                   <MenuItem value="Credit Officer">Credit Officer</MenuItem>
//                   <MenuItem value="Loan Processor">Loan Processor</MenuItem>
//                   <MenuItem value="Credit Analyst">Credit Analyst</MenuItem>
//                   <MenuItem value="Verification Officer">Verification Officer</MenuItem>
//                   <MenuItem value="Risk Analyst">Risk Analyst</MenuItem>
//                   <MenuItem value="Branch Operations">Branch Operations</MenuItem>
//                 </Select>
//               </FormControl>
//               <FormControl size="small">
//                 <InputLabel>Department</InputLabel>
//                 <Select label="Department" value={form.department} onChange={(e) => updateForm('department', e.target.value)}>
//                   <MenuItem value="Lending">Lending</MenuItem>
//                   <MenuItem value="Operations">Operations</MenuItem>
//                   <MenuItem value="Verification">Verification</MenuItem>
//                   <MenuItem value="Risk Management">Risk Management</MenuItem>
//                   <MenuItem value="Collections">Collections</MenuItem>
//                 </Select>
//               </FormControl>
//               <TextField size="small" label="Branch" value={form.branch} onChange={(e) => updateForm('branch', e.target.value)} />
//               <TextField size="small" label="Region" value={form.region} onChange={(e) => updateForm('region', e.target.value)} />
//               <TextField size="small" label="HO / Zone" value={form.ho} onChange={(e) => updateForm('ho', e.target.value)} />
//               <TextField size="small" label="Reporting Manager" value={form.reportingManager} onChange={(e) => updateForm('reportingManager', e.target.value)} />
//             </FieldGrid>
//           </>
//         );
//       case 2:
//         return (
//           <>
//             <SectionTitle title="Access Scope" caption="Recommend the operational scope without granting full admin permissions." />
//             <FieldGrid>
//               <FormControl size="small">
//                 <InputLabel>Case Access</InputLabel>
//                 <Select label="Case Access" value={form.caseAccess} onChange={(e) => updateForm('caseAccess', e.target.value)}>
//                   <MenuItem value="Own Cases">Own Cases</MenuItem>
//                   <MenuItem value="Branch Cases">Branch Cases</MenuItem>
//                   <MenuItem value="Region Cases">Region Cases</MenuItem>
//                   <MenuItem value="HO Cases">HO Cases</MenuItem>
//                 </Select>
//               </FormControl>
//               <TextField size="small" label="Approval Limit" value={form.approvalLimit} onChange={(e) => updateForm('approvalLimit', e.target.value)} />
//               <FormControl size="small">
//                 <InputLabel>Risk Level</InputLabel>
//                 <Select label="Risk Level" value={form.riskLevel} onChange={(e) => updateForm('riskLevel', e.target.value)}>
//                   <MenuItem value="Low">Low</MenuItem>
//                   <MenuItem value="Medium">Medium</MenuItem>
//                   <MenuItem value="High">High</MenuItem>
//                 </Select>
//               </FormControl>
//               <TextField size="small" label="Recommendation Remarks" value={form.remarks} onChange={(e) => updateForm('remarks', e.target.value)} />
//             </FieldGrid>
//             <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2, mt: 3 }}>
//               {['View Assigned Cases', 'Reassign Cases', 'Approve QC', 'View Reports', 'Export Cases', 'Raise Query'].map((item) => (
//                 <FormControlLabel key={item} control={<Checkbox defaultChecked={['View Assigned Cases', 'View Reports'].includes(item)} />} label={<Typography sx={{ fontSize: 13, fontWeight: 700 }}>{item}</Typography>} />
//               ))}
//             </Box>
//           </>
//         );
//       case 3:
//         return (
//           <>
//             <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
//               <Box>
//                 <Typography sx={{ fontSize: 18, fontWeight: 900, color: '#0f172a' }}>Documents</Typography>
//                 <Typography sx={{ fontSize: 13, color: '#64748b', mt: 0.5 }}>Attach HR and compliance documents for bank review.</Typography>
//               </Box>
//               <Button variant="outlined" startIcon={<AddIcon />} onClick={() => handleOpenDocDialog()} sx={{ borderColor: P, color: P, textTransform: 'none', fontWeight: 800 }}>
//                 Add Document
//               </Button>
//             </Stack>
// 
//             {form.documents.length === 0 ? (
//               <Paper elevation={0} sx={{ p: 4, textAlign: 'center', border: `1px dashed ${BORDER}`, bgcolor: '#f8fafc', borderRadius: 2 }}>
//                 <Typography sx={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>No documents uploaded yet. Click Add Document to start.</Typography>
//               </Paper>
//             ) : (
//               <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${BORDER}`, borderRadius: 2 }}>
//                 <Table size="small">
//                   <TableHead sx={{ bgcolor: '#f1f5f9' }}>
//                     <TableRow>
//                       <TableCell sx={{ fontWeight: 800, fontSize: 12, color: '#475569' }}>DOCUMENT NAME</TableCell>
//                       <TableCell sx={{ fontWeight: 800, fontSize: 12, color: '#475569' }}>TYPE</TableCell>
//                       <TableCell sx={{ fontWeight: 800, fontSize: 12, color: '#475569' }}>FILE</TableCell>
//                       <TableCell align="right" sx={{ fontWeight: 800, fontSize: 12, color: '#475569' }}>ACTIONS</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {form.documents.map((doc) => (
//                       <TableRow key={doc.id} hover>
//                         <TableCell sx={{ fontSize: 13, fontWeight: 600 }}>{doc.name}</TableCell>
//                         <TableCell sx={{ fontSize: 13 }}>{doc.type}</TableCell>
//                         <TableCell sx={{ fontSize: 13, color: P, fontWeight: 600 }}>{doc.file?.name} ({doc.size})</TableCell>
//                         <TableCell align="right">
//                           <Tooltip title="Preview">
//                             <IconButton size="small" sx={{ color: P }}><Visibility fontSize="small" /></IconButton>
//                           </Tooltip>
//                           <Tooltip title="Edit">
//                             <IconButton size="small" sx={{ color: '#059669' }} onClick={() => handleOpenDocDialog(doc)}><Edit fontSize="small" /></IconButton>
//                           </Tooltip>
//                           <Tooltip title="Delete">
//                             <IconButton size="small" sx={{ color: '#dc2626' }} onClick={() => handleDeleteDoc(doc.id)}><Delete fontSize="small" /></IconButton>
//                           </Tooltip>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </TableContainer>
//             )}
//           </>
//         );
//       case 4:
//         return (
//           <>
//             <SectionTitle title="Verification" caption="Record the pre-approval checks before sending the recommendation." />
//             <FieldGrid>
//               {['Identity Check', 'PAN Check', 'Address Check', 'Employment Check', 'Background Check', 'Bank Policy Check'].map((label) => (
//                 <FormControl key={label} size="small">
//                   <InputLabel>{label}</InputLabel>
//                   <Select label={label} defaultValue="Pending">
//                     <MenuItem value="Pending">Pending</MenuItem>
//                     <MenuItem value="Clear">Clear</MenuItem>
//                     <MenuItem value="Needs Review">Needs Review</MenuItem>
//                   </Select>
//                 </FormControl>
//               ))}
//             </FieldGrid>
// 
//             <Box sx={{ mt: 4, p: 3, border: `1px solid ${BORDER}`, borderRadius: 2, bgcolor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//               <Box>
//                 <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>Document OTP Verification</Typography>
//                 <Typography sx={{ fontSize: 13, color: '#64748b', mt: 0.5 }}>Verify uploaded documents via applicant OTP.</Typography>
//               </Box>
//               {form.documentsVerified ? (
//                 <Chip icon={<CheckCircle />} label="Verified" sx={{ bgcolor: '#d1fae5', color: '#059669', fontWeight: 800 }} />
//               ) : (
//                 <Button variant="contained" startIcon={<VpnKey />} onClick={() => setOtpDialog(true)} sx={{ bgcolor: P, textTransform: 'none', fontWeight: 800 }}>
//                   Verify via OTP
//                 </Button>
//               )}
//             </Box>
// 
//             <Alert severity="info" sx={{ mt: 3, borderRadius: '8px' }}>
//               Final activation should still happen through the approval queue after this recommendation is submitted.
//             </Alert>
//           </>
//         );
//       case 5:
//         return (
//           <>
//             <SectionTitle title="Review Recommendation" caption="Confirm the staff recommendation before submitting for approval." />
//             <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }}>
//               <SummaryItem label="Name" value={form.fullName} />
//               <SummaryItem label="Employee ID" value={form.employeeId} />
//               <SummaryItem label="Role" value={form.role} />
//               <SummaryItem label="Department" value={form.department} />
//               <SummaryItem label="Branch" value={form.branch} />
//               <SummaryItem label="Reporting Manager" value={form.reportingManager} />
//               <SummaryItem label="Case Access" value={form.caseAccess} />
//               <SummaryItem label="Risk Level" value={form.riskLevel} />
//               <SummaryItem label="Documents Uploaded" value={`${form.documents.length} File(s)`} />
//               <SummaryItem label="Documents Verified" value={form.documentsVerified ? 'Yes (via OTP)' : 'No'} />
//             </Box>
//           </>
//         );
//       default:
//         return null;
//     }
//   };
// 
//   if (submitted) {
//     return (
//       <Box sx={{ minHeight: '100vh', bgcolor: BG, display: 'grid', placeItems: 'center', p: 3 }}>
//         <Paper elevation={0} sx={{ width: '100%', maxWidth: 520, p: 5, textAlign: 'center', borderRadius: '14px', border: `1px solid ${BORDER}` }}>
//           <Box sx={{ width: 76, height: 76, borderRadius: '50%', bgcolor: '#dcfce7', color: '#059669', display: 'grid', placeItems: 'center', mx: 'auto', mb: 3 }}>
//             <CheckCircle sx={{ fontSize: 42 }} />
//           </Box>
//           <Typography sx={{ fontSize: 24, fontWeight: 900, color: '#0f172a' }}>Recommendation Submitted</Typography>
//           <Typography sx={{ fontSize: 14, color: '#64748b', mt: 1.5, mb: 3 }}>
//             Staff onboarding recommendation has been sent to the approval queue. The record will appear in Staff Onboarding after review.
//           </Typography>
//           <Button variant="contained" onClick={() => window.close()} sx={{ bgcolor: P, px: 4, borderRadius: '8px', fontWeight: 800 }}>
//             Close Tab
//           </Button>
//         </Paper>
//       </Box>
//     );
//   }
// 
//   return (
//     <Box sx={{ minHeight: '100vh', bgcolor: BG, pb: 12 }}>
//       <Paper elevation={0} sx={{ position: 'sticky', top: 0, zIndex: 20, borderRadius: 0, borderBottom: `1px solid ${BORDER}`, bgcolor: '#fff' }}>
//         <Box sx={{ px: { xs: 2, md: 4 }, py: 2, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) auto' }, gap: 2, alignItems: 'center' }}>
//           <Stack direction="row" spacing={2} alignItems="center">
//             <Box sx={{ width: 48, height: 48, borderRadius: '12px', bgcolor: '#eff6ff', color: P, display: 'grid', placeItems: 'center' }}>
//               <PersonAdd />
//             </Box>
//             <Box>
//               <Typography sx={{ fontSize: 22, fontWeight: 900, color: '#0f172a', lineHeight: 1.2 }}>Staff Onboarding Recommendation</Typography>
//               <Typography sx={{ fontSize: 13, color: '#64748b', mt: 0.5 }}>Recommend bank staff with branch, role, access, and verification details</Typography>
//             </Box>
//           </Stack>
//           <Stack direction="row" spacing={2} alignItems="center" justifyContent="flex-end">
//             <Box sx={{ width: 150 }}>
//               <Typography sx={{ fontSize: 12, fontWeight: 900, color: P, mb: 0.5 }}>{progress}% Completed</Typography>
//               <LinearProgress variant="determinate" value={progress} sx={{ height: 7, borderRadius: 5, bgcolor: '#dbeafe', '& .MuiLinearProgress-bar': { bgcolor: P, borderRadius: 5 } }} />
//             </Box>
//             <Button startIcon={<Close />} variant="outlined" onClick={() => window.close()} sx={{ borderColor: BORDER, color: '#475569', fontWeight: 800 }}>
//               Cancel
//             </Button>
//           </Stack>
//         </Box>
//       </Paper>
// 
//       <Box sx={{ width: '100%', maxWidth: 1220, mx: 'auto', px: { xs: 2, md: 3 }, pt: 4, display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '300px minmax(0, 1fr)' }, gap: 3 }}>
//         <Paper elevation={0} sx={{ p: 3, borderRadius: '12px', border: `1px solid ${BORDER}`, bgcolor: '#fff', alignSelf: 'start', position: { lg: 'sticky' }, top: 96 }}>
//           <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
//             <FactCheck sx={{ color: P }} />
//             <Typography sx={{ fontSize: 15, fontWeight: 900, color: '#0f172a' }}>Journey</Typography>
//           </Stack>
//           <Stepper activeStep={activeStep} orientation="vertical" sx={{ '& .MuiStepLabel-label': { fontSize: 13, fontWeight: 700 }, '& .MuiStepLabel-label.Mui-active': { color: P, fontWeight: 900 }, '& .MuiStepIcon-root.Mui-active': { color: P }, '& .MuiStepIcon-root.Mui-completed': { color: '#059669' } }}>
//             {steps.map((step) => (
//               <Step key={step.label}>
//                 <StepLabel optional={<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{step.desc}</Typography>}>{step.label}</StepLabel>
//               </Step>
//             ))}
//           </Stepper>
//           <Divider sx={{ my: 3 }} />
//           <Box sx={{ display: 'grid', gap: 1.5 }}>
//             <Chip icon={<Badge />} label={form.employeeId || 'Employee ID pending'} sx={{ justifyContent: 'flex-start', fontWeight: 800, bgcolor: '#f8fafc' }} />
//             <Chip icon={<Work />} label={form.role || 'Role not selected'} sx={{ justifyContent: 'flex-start', fontWeight: 800, bgcolor: '#f8fafc' }} />
//           </Box>
//         </Paper>
// 
//         <Paper elevation={0} sx={{ p: { xs: 2.5, md: 4 }, minHeight: 560, borderRadius: '12px', border: `1px solid ${BORDER}`, bgcolor: '#fff' }}>
//           <Typography sx={{ fontSize: 12, color: P, fontWeight: 900, textTransform: 'uppercase', mb: 1 }}>
//             Step {activeStep + 1} of {steps.length}
//           </Typography>
//           {renderStep()}
//         </Paper>
//       </Box>
// 
//       <Paper elevation={0} sx={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 30, borderRadius: 0, borderTop: `1px solid ${BORDER}`, bgcolor: '#fff', px: { xs: 2, md: 6 }, py: 2 }}>
//         <Stack direction="row" spacing={2} justifyContent="flex-end">
//           <Button disabled={activeStep === 0} startIcon={<ArrowBack />} onClick={() => setActiveStep((prev) => prev - 1)} sx={{ color: '#475569', fontWeight: 800 }}>
//             Back
//           </Button>
//           <Button variant="contained" endIcon={activeStep === steps.length - 1 ? <CheckCircle /> : <ArrowForward />} onClick={handleNext} sx={{ bgcolor: P, px: 4, borderRadius: '8px', fontWeight: 900 }}>
//             {activeStep === steps.length - 1 ? 'Submit Recommendation' : 'Save & Next'}
//           </Button>
//         </Stack>
//       </Paper>
// 
//       {/* Add / Edit Document Dialog */}
//       <Dialog open={docDialog} onClose={() => setDocDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
//         <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, fontFamily: '"Poppins",sans-serif', borderBottom: `1px solid ${BORDER}` }}>
//           {editingDocId ? 'Edit Document' : 'Add Document'}
//         </DialogTitle>
//         <DialogContent sx={{ p: 3, pt: 4 }}>
//           <Stack spacing={2.5}>
//             <TextField label="Document Name" size="small" value={docForm.name} onChange={(e) => setDocForm({ ...docForm, name: e.target.value })} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
//             <FormControl size="small" fullWidth>
//               <InputLabel sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Document Type</InputLabel>
//               <Select label="Document Type" value={docForm.type} onChange={(e) => setDocForm({ ...docForm, type: e.target.value })} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>
//                 {['PAN Card', 'Aadhaar Card', 'Address Proof', 'Education Certificate', 'Experience Letter', 'HR Recommendation', 'Other'].map(type => (
//                   <MenuItem key={type} value={type} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{type}</MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
//             <Box>
//               <input type="file" hidden ref={fileInputRef} onChange={(e) => setDocForm({ ...docForm, file: e.target.files[0] })} />
//               <Button variant="outlined" onClick={() => fileInputRef.current?.click()} startIcon={<CloudUpload />} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', borderStyle: 'dashed', borderWidth: 2, py: 1.5 }} fullWidth>
//                 {docForm.file ? docForm.file.name : 'Click to Upload File'}
//               </Button>
//             </Box>
//           </Stack>
//         </DialogContent>
//         <DialogActions sx={{ p: 2, pt: 0 }}>
//           <Button onClick={() => setDocDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
//           <Button onClick={handleSaveDoc} variant="contained" sx={{ bgcolor: P, textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>{editingDocId ? 'Save Changes' : 'Add Document'}</Button>
//         </DialogActions>
//       </Dialog>
// 
//       {/* OTP Verification Dialog */}
//       <Dialog open={otpDialog} onClose={() => setOtpDialog(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
//         <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#0f172a', fontFamily: '"Poppins",sans-serif', borderBottom: `1px solid ${BORDER}`, textAlign: 'center' }}>
//           Enter Verification OTP
//         </DialogTitle>
//         <DialogContent sx={{ p: 3, pt: 4, textAlign: 'center' }}>
//           <Typography sx={{ fontSize: 13, color: '#64748b', mb: 3 }}>
//             An OTP has been sent to the applicant's mobile number. Please enter it below to verify the uploaded documents.
//           </Typography>
//           <TextField 
//             autoFocus
//             label="6-digit OTP" 
//             size="small" 
//             value={otp} 
//             onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} 
//             fullWidth 
//             InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 18, letterSpacing: 4, textAlign: 'center', fontWeight: 700 } }} 
//             InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} 
//             placeholder="000000"
//           />
//         </DialogContent>
//         <DialogActions sx={{ p: 2, pt: 0, justifyContent: 'center', gap: 1 }}>
//           <Button onClick={() => setOtpDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
//           <Button onClick={handleVerifyOtp} disabled={otp.length < 6} variant="contained" sx={{ bgcolor: P, textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Verify OTP</Button>
//         </DialogActions>
//       </Dialog>
// 
//       <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
//         <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
//       </Snackbar>
//     </Box>
//   );
// }
// 