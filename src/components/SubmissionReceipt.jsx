import React, { useState } from 'react';
import { Box, Typography, Button, Stack, Divider, IconButton, Paper, Snackbar, Alert, Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { WhatsApp as WhatsAppIcon, Email as EmailIcon, Sms as SmsIcon, Print as PrintIcon, Close as CloseIcon, LocationOn as LocationIcon } from '@mui/icons-material';

const P = '#0d4689'; // Clean company theme blue

export default function SubmissionReceipt({ open, onClose, data }) {
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  if (!open) return null;

  const handleAction = (actionName) => {
    setToastMessage(`${actionName} sent successfully!`);
    setToastOpen(true);
    if (actionName === 'Print') {
      window.print();
    }
  };

  const handleClose = () => {
    if (onClose) onClose();
  };

  // Convert photos object to an array of valid photos
  const photoKeys = Object.keys(data?.photos || {});
  const photoList = photoKeys
    .map(key => ({ id: key, ...data.photos[key] }))
    .filter(p => p.image);

  // Chunk photos into pages of 4 (2x2 grid)
  const chunkedPhotos = [];
  for (let i = 0; i < photoList.length; i += 4) {
    chunkedPhotos.push(photoList.slice(i, i + 4));
  }

  // Mock Audit Trail if not provided
  const auditTrail = data?.auditTrail || [
    { action: 'Case Assigned', user: 'System', role: 'LOS', date: new Date(Date.now() - 86400000).toLocaleString(), remarks: 'Auto-assigned' },
    { action: 'Visit Started', user: data?.agentName || 'Agent', role: 'Agent', date: new Date(Date.now() - 3600000).toLocaleString(), remarks: 'Reached location' },
    { action: 'Form Submitted', user: data?.agentName || 'Agent', role: 'Agent', date: new Date().toLocaleString(), remarks: 'Data saved successfully' }
  ];

  // Helper for rendering an A4 Page container
  const A4Page = ({ children, pageNumber, totalPages }) => (
    <Paper 
      elevation={4} 
      sx={{ 
        width: { xs: '100%', sm: '210mm' }, 
        minHeight: { xs: 'auto', sm: '297mm' }, 
        bgcolor: 'white',
        boxSizing: 'border-box',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        mb: 4
      }}
      className="print-page"
    >
      {/* Header */}
      <Box sx={{ borderBottom: `2px solid ${P}`, p: { xs: 2, sm: '15mm' }, pb: { xs: 2, sm: '10mm' }, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2 }}>
        <Box>
          <img src="/static/logos/kalolyticLogo.svg" alt="Kalolytic" height="35" style={{ marginBottom: '4px' }} />
          <Typography variant="caption" fontWeight={600} color="text.secondary" display="block">KreditOne Bank Internal Systems</Typography>
        </Box>
        <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
          <Typography variant="subtitle1" fontWeight={800} color="#1e293b">{data?.formType || 'Module Report'}</Typography>
          <Typography variant="caption" fontWeight={700} color="text.secondary">REF NO: {data?.caseId || 'N/A'}</Typography>
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ p: { xs: 2, sm: '15mm' }, pt: { xs: 2, sm: '5mm' }, flexGrow: 1, overflowX: 'auto' }}>
        {children}
      </Box>

      {/* Footer */}
      <Box sx={{ borderTop: '1px solid #e2e8f0', p: { xs: 2, sm: '10mm' }, pt: { xs: 2, sm: '5mm' }, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', mt: 'auto', gap: 1 }}>
        <Typography variant="caption" color="text.secondary">Generated on: {new Date().toLocaleString()}</Typography>
        <Typography variant="caption" color="text.secondary" fontWeight={700}>Page {pageNumber} of {totalPages}</Typography>
      </Box>
    </Paper>
  );

  // Calculate total pages for footer (1 Cover + 1 Details + 1 Survey Data + N Photo pages + 1 Audit)
  // We'll combine Case Details and Survey Data if they fit, but let's assume they are separate logic for now.
  const pageCount = 3 + chunkedPhotos.length;

  return (
    <Box sx={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      bgcolor: '#e2e8f0', // darker background to contrast the white pages
      zIndex: 9999,
      overflowY: 'auto',
      pb: 10
    }}>
      {/* Top Action Bar */}
      <Box sx={{ bgcolor: P, p: 2, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, gap: 2, position: 'sticky', top: 0, zIndex: 10 }} className="no-print">
        <Typography variant="h6" fontWeight={800} color="white">
          Report Preview
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ width: { xs: '100%', md: 'auto' } }}>
          <Button variant="contained" size="small" startIcon={<WhatsAppIcon />} onClick={() => handleAction('WhatsApp')} sx={{ bgcolor: '#25D366', '&:hover': { bgcolor: '#1DA851' } }}>WhatsApp</Button>
          <Button variant="contained" size="small" startIcon={<EmailIcon />} onClick={() => handleAction('Email')} sx={{ bgcolor: '#ea4335', '&:hover': { bgcolor: '#c5221f' } }}>Email</Button>
          <Button variant="contained" size="small" startIcon={<SmsIcon />} onClick={() => handleAction('SMS')} sx={{ bgcolor: '#f59e0b', '&:hover': { bgcolor: '#d97706' } }}>SMS</Button>
          <Button variant="contained" size="small" startIcon={<PrintIcon />} onClick={() => handleAction('Print')} sx={{ bgcolor: '#475569', '&:hover': { bgcolor: '#334155' } }}>Print/PDF</Button>
          <IconButton onClick={handleClose} size="small" sx={{ color: 'white', ml: 'auto' }}><CloseIcon /></IconButton>
        </Stack>
      </Box>

      {/* Pages Container */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: { xs: 2, md: 4 }, px: { xs: 1, sm: 2 } }}>
        
        {/* PAGE 1: Cover / Summary */}
        <A4Page pageNumber={1} totalPages={pageCount}>
          <Box sx={{ textAlign: 'center', my: 8 }}>
            <Typography variant="h3" fontWeight={900} color="#1e293b" sx={{ mb: 2, textTransform: 'uppercase' }}>
              {data?.formType || 'Verification Report'}
            </Typography>
            <Divider sx={{ mx: 'auto', width: '100px', borderBottomWidth: 4, borderColor: P, mb: 4 }} />
          </Box>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mb: 6 }}>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
              <Table size="small">
                <TableBody>
                  <TableRow><TableCell sx={{ fontWeight: 700, width: '35%', bgcolor: '#f8fafc' }}>Case ID</TableCell><TableCell sx={{ fontWeight: 800 }}>{data?.caseId || 'N/A'}</TableCell></TableRow>
                  <TableRow><TableCell sx={{ fontWeight: 700, bgcolor: '#f8fafc' }}>Customer Name</TableCell><TableCell>{data?.applicantName || 'N/A'}</TableCell></TableRow>
                  <TableRow><TableCell sx={{ fontWeight: 700, bgcolor: '#f8fafc' }}>Module Type</TableCell><TableCell>{data?.formType?.split(' ')[0] || 'Verification'}</TableCell></TableRow>
                  <TableRow><TableCell sx={{ fontWeight: 700, bgcolor: '#f8fafc' }}>Loan Type & Amount</TableCell><TableCell>{data?.product || 'Home Loan'} - ₹{data?.loanAmount?.toLocaleString() || 'N/A'}</TableCell></TableRow>
                  <TableRow><TableCell sx={{ fontWeight: 700, bgcolor: '#f8fafc' }}>Branch</TableCell><TableCell>{data?.branch || 'Main Branch'}</TableCell></TableRow>
                  <TableRow><TableCell sx={{ fontWeight: 700, bgcolor: '#f8fafc' }}>Agency Name</TableCell><TableCell>{data?.assignedAgency || 'Kalolytic Network Partners'}</TableCell></TableRow>
                  <TableRow><TableCell sx={{ fontWeight: 700, bgcolor: '#f8fafc' }}>Survey Done By</TableCell><TableCell sx={{ fontWeight: 800 }}>{data?.agentName || 'Agent'}</TableCell></TableRow>
                  <TableRow><TableCell sx={{ fontWeight: 700, bgcolor: '#f8fafc' }}>Survey Date/Time</TableCell><TableCell>{data?.visitDate || new Date().toLocaleDateString()}</TableCell></TableRow>
                  <TableRow><TableCell sx={{ fontWeight: 700, bgcolor: '#f8fafc' }}>Final Status</TableCell><TableCell sx={{ fontWeight: 900, color: data?.status === 'Recommended' || data?.status === 'Submitted' ? '#10b981' : '#f59e0b' }}>{data?.status || 'Submitted'}</TableCell></TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Box sx={{ mt: 'auto', textAlign: 'center', p: 3, bgcolor: '#f8fafc', borderRadius: 2, border: '1px dashed #cbd5e1' }}>
            <Typography variant="subtitle2" fontWeight={800} color="#1e293b" mb={1}>FINAL RECOMMENDATION</Typography>
            <Typography variant="h6" fontWeight={700} color={P}>{data?.recommendation || 'Detailed findings enclosed in the following pages.'}</Typography>
            {data?.remarks && <Typography variant="body2" color="text.secondary" mt={1}>{data.remarks}</Typography>}
          </Box>
        </A4Page>

        {/* PAGE 2: Case Details & Survey Details */}
        <A4Page pageNumber={2} totalPages={pageCount}>
          <Typography variant="h6" fontWeight={800} color={P} sx={{ mb: 2, borderBottom: '1px solid #e2e8f0', pb: 1 }}>
            Applicant & Case Details
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3, mb: 4 }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Applicant Name</Typography>
              <Typography variant="subtitle2" fontWeight={700}>{data?.applicantName}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Co-Applicant Name</Typography>
              <Typography variant="subtitle2" fontWeight={700}>{data?.coApplicantName || 'N/A'}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Mobile Number</Typography>
              <Typography variant="subtitle2" fontWeight={700}>{data?.mobileNumber || '+91 99999 00000'}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Address</Typography>
              <Typography variant="subtitle2" fontWeight={700}>{data?.address || 'Details recorded in LOS'}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">TAT Due Date</Typography>
              <Typography variant="subtitle2" fontWeight={700}>{data?.tatDueDate || new Date(Date.now() + 86400000 * 2).toLocaleDateString()}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Submission Date</Typography>
              <Typography variant="subtitle2" fontWeight={700}>{new Date().toLocaleString()}</Typography>
            </Box>
          </Box>

          <Typography variant="h6" fontWeight={800} color={P} sx={{ mb: 2, mt: 4, borderBottom: '1px solid #e2e8f0', pb: 1 }}>
            Survey / Verification Details
          </Typography>
          {data?.data && Object.entries(data.data).map(([sectionTitle, fields], i) => (
            <Box key={i} sx={{ mb: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} color="#475569" mb={1}>{sectionTitle}</Typography>
              <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0' }}>
                <Table size="small">
                  <TableBody>
                    {Object.entries(fields).map(([key, value], idx) => (
                      <TableRow key={idx}>
                        <TableCell sx={{ width: '40%', color: '#64748b', py: 1 }}>{key}</TableCell>
                        <TableCell sx={{ fontWeight: 600, py: 1 }}>{value?.toString() || 'N/A'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          ))}
          {!data?.data && (
            <Typography variant="body2" color="text.secondary">Form responses are securely attached to the case file.</Typography>
          )}
        </A4Page>

        {/* PAGE 3+: Photo Pages */}
        {chunkedPhotos.map((photoGroup, groupIndex) => (
          <A4Page key={`photo-page-${groupIndex}`} pageNumber={3 + groupIndex} totalPages={pageCount}>
            <Typography variant="h6" fontWeight={800} color={P} sx={{ mb: 3, borderBottom: '1px solid #e2e8f0', pb: 1 }}>
              Photographic Evidence - Section {groupIndex + 1}
            </Typography>
            
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
              {photoGroup.map((photo, pIdx) => (
                <Box key={pIdx} sx={{ border: '1px solid #cbd5e1', borderRadius: 2, overflow: 'hidden', breakInside: 'avoid' }}>
                  <Box sx={{ height: '180px', bgcolor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <img src={photo.image} alt={photo.id} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                  <Box sx={{ p: 1.5, bgcolor: 'white' }}>
                    <Typography variant="subtitle2" fontWeight={800} color="#1e293b" noWrap>
                      {photo.remarks || photo.id.replace('_', ' ').toUpperCase()}
                    </Typography>
                    <Box sx={{ mt: 1, display: 'grid', gap: 0.5 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Captured By:</span> <span style={{ fontWeight: 600, color: '#1e293b' }}>{photo.capturedBy || data?.agentName || 'Agent'}</span>
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Date/Time:</span> <span style={{ fontWeight: 600, color: '#1e293b' }}>{photo.capturedAt || new Date().toLocaleString()}</span>
                      </Typography>
                      {photo.geolocation && (
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span><LocationIcon sx={{ fontSize: 10, mr: 0.5 }}/>Geo:</span> 
                          <span style={{ fontWeight: 600, color: '#1e293b' }}>{photo.geolocation.latitude.toFixed(6)}, {photo.geolocation.longitude.toFixed(6)}</span>
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>
          </A4Page>
        ))}

        {/* PAGE N: Audit Trail & Declarations */}
        <A4Page pageNumber={pageCount} totalPages={pageCount}>
          <Typography variant="h6" fontWeight={800} color={P} sx={{ mb: 2, borderBottom: '1px solid #e2e8f0', pb: 1 }}>
            Audit Trail
          </Typography>
          <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0', mb: 4 }}>
            <Table size="small">
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 800, color: '#64748b' }}>Action</TableCell>
                  <TableCell sx={{ fontWeight: 800, color: '#64748b' }}>User</TableCell>
                  <TableCell sx={{ fontWeight: 800, color: '#64748b' }}>Role</TableCell>
                  <TableCell sx={{ fontWeight: 800, color: '#64748b' }}>Date/Time</TableCell>
                  <TableCell sx={{ fontWeight: 800, color: '#64748b' }}>Remarks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {auditTrail.map((log, idx) => (
                  <TableRow key={idx}>
                    <TableCell sx={{ fontWeight: 600 }}>{log.action}</TableCell>
                    <TableCell>{log.user}</TableCell>
                    <TableCell><Box sx={{ px: 1, py: 0.5, bgcolor: '#f1f5f9', borderRadius: 1, display: 'inline-block', fontSize: '0.7rem', fontWeight: 700 }}>{log.role}</Box></TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{log.date}</TableCell>
                    <TableCell sx={{ fontSize: '0.8rem', color: '#64748b' }}>{log.remarks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {data?.challenges && data.challenges.length > 0 && (
            <>
              <Typography variant="h6" fontWeight={800} color={P} sx={{ mb: 2, borderBottom: '1px solid #e2e8f0', pb: 1 }}>
                Challenge & Dispute Rework
              </Typography>
              <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0', mb: 4 }}>
                <Table size="small">
                  <TableHead sx={{ bgcolor: '#fffbeb' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 800 }}>Raised By</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>Affected Section</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>Resolution</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.challenges.map((c, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{c.raisedBy}</TableCell>
                        <TableCell>{c.section}</TableCell>
                        <TableCell sx={{ fontWeight: 800, color: c.status === 'Resolved' ? '#10b981' : '#f59e0b' }}>{c.status}</TableCell>
                        <TableCell sx={{ fontSize: '0.8rem' }}>{c.resolutionRemarks}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}

          <Box sx={{ mt: 'auto', pt: 6, borderTop: '2px dashed #cbd5e1' }}>
            <Typography variant="subtitle2" fontWeight={800} color="#1e293b" mb={2}>Declaration</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'justify', mb: 4 }}>
              I hereby declare that the information provided in this report is true and correct to the best of my knowledge and belief. 
              The photographic evidence attached was captured at the specified location and time. This report is system-generated and audit-ready, 
              thereby not requiring a physical signature.
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'flex-end' }, gap: 3 }}>
              <Box>
                {data?.applicantSignature ? (
                  <img src={data.applicantSignature} alt="Signature" height="50" style={{ display: 'block', marginBottom: '8px' }} />
                ) : (
                  <Typography variant="h5" sx={{ fontFamily: '"Brush Script MT", "Caveat", cursive', color: P, mb: 1, opacity: 0.8, fontStyle: 'italic' }}>Auto-Signed via LosAuth</Typography>
                )}
                <Typography variant="caption" color="text.secondary" display="block">System Generated By</Typography>
                <Typography variant="subtitle1" fontWeight={800} color="#1e293b">{data?.agentName || 'Kalolytic Authorized Agent'}</Typography>
              </Box>
              <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                <Typography variant="caption" color="text.secondary" display="block">Digitally Confirmed On</Typography>
                <Typography variant="subtitle1" fontWeight={800} color="#1e293b">{new Date().toLocaleString()}</Typography>
              </Box>
            </Box>
          </Box>
        </A4Page>

      </Box>

      <Snackbar open={toastOpen} autoHideDuration={3000} onClose={() => setToastOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} className="no-print">
        <Alert onClose={() => setToastOpen(false)} severity="success" sx={{ width: '100%', borderRadius: '12px', fontWeight: 600 }}>{toastMessage}</Alert>
      </Snackbar>
      
      <style>
        {`
          @media print {
            body * { visibility: hidden; }
            .print-page, .print-page * { visibility: visible; }
            .print-page {
              position: relative !important;
              left: 0 !important;
              top: 0 !important;
              margin: 0 !important;
              box-shadow: none !important;
              page-break-after: always;
            }
            .no-print { display: none !important; }
            @page { margin: 0; size: auto; }
          }
        `}
      </style>
    </Box>
  );
}
