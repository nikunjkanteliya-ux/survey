import { useState, useRef } from 'react';
import { Box, Typography, Stack, Tooltip, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';

const P = '#0d4689';
const BORDER = '#e2e8f0';

export default function EmployeeDocuments({ formData }) {
  const [uploadedDocs, setUploadedDocs] = useState({});

  const [activeDoc, setActiveDoc] = useState(null);

  // Determine mandatory documents based on role
  let docs = [
    'PAN Card',
    'Aadhaar / KYC Proof',
    'Address Proof',
    'Photo',
    'Agency Authorization Letter'
  ];

  if (formData.role === 'Legal Agent') {
    docs.push('Bar Council Certificate', 'Legal Qualification Proof');
  } else if (formData.role === 'Valuation Agent') {
    docs.push('Valuer Registration Certificate', 'Professional Qualification');
  } else if (formData.role === 'FI Agent' || formData.role === 'PD Agent') {
    docs.push('Police Verification Certificate');
  } else if (formData.role === 'FCU Agent') {
    docs.push('Compliance Declaration');
  }

  const [dialogOpen, setDialogOpen] = useState(false);
  const [docNameInput, setDocNameInput] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const handleBoxClick = (doc) => {
    setActiveDoc(doc);
    setDocNameInput(uploadedDocs[doc]?.name || doc);
    setSelectedFile(uploadedDocs[doc]?.file || null);
    setDialogOpen(true);
  };

  const handleDialogFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      if (!docNameInput) setDocNameInput(file.name);
    }
  };

  const handleSaveDoc = () => {
    if (selectedFile && activeDoc) {
      const url = uploadedDocs[activeDoc]?.url || URL.createObjectURL(selectedFile);
      setUploadedDocs((prev) => ({
        ...prev,
        [activeDoc]: { name: docNameInput || selectedFile.name, file: selectedFile, url }
      }));
    }
    setDialogOpen(false);
  };

  const handleDelete = (e, doc) => {
    e.stopPropagation();
    setUploadedDocs((prev) => {
      const newDocs = { ...prev };
      delete newDocs[doc];
      return newDocs;
    });
  };

  const handlePreview = (e, doc) => {
    e.stopPropagation();
    if (uploadedDocs[doc]?.url) {
      window.open(uploadedDocs[doc].url, '_blank');
    }
  };

  const handleDownload = (e, doc) => {
    e.stopPropagation();
    if (uploadedDocs[doc]?.url) {
      const a = document.createElement('a');
      a.href = uploadedDocs[doc].url;
      a.download = uploadedDocs[doc].name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <>
      <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 1 }}>
        Document Upload
      </Typography>
      <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
        Mandatory documents depend on the assigned role: <b>{formData.role || 'None selected'}</b>
      </Typography>
      

      <Box sx={{ mb: 4, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
        {docs.map(doc => {
          const isUploaded = uploadedDocs[doc];
          
          return (
            <Box 
              key={doc} 
              onClick={() => !isUploaded && handleBoxClick(doc)}
              sx={{ 
                border: `1px dashed ${isUploaded ? '#10b981' : BORDER}`, 
                borderRadius: 2, 
                p: 3, 
                textAlign: 'center', 
                cursor: isUploaded ? 'default' : 'pointer', 
                bgcolor: isUploaded ? '#ecfdf5' : '#f8fafc', 
                transition: 'all 0.2s ease',
                '&:hover': { 
                  borderColor: isUploaded ? '#059669' : P, 
                  bgcolor: isUploaded ? '#d1fae5' : `${P}05` 
                } 
              }}
            >
              {isUploaded ? (
                <CheckCircleIcon sx={{ color: '#10b981', mb: 1, fontSize: 28 }} />
              ) : (
                <UploadFileIcon sx={{ color: '#94a3b8', mb: 1, fontSize: 28 }} />
              )}
              <Typography sx={{ fontSize: 13, fontWeight: 700, color: isUploaded ? '#065f46' : '#475569', fontFamily: '"Poppins",sans-serif' }}>
                {doc}
              </Typography>
              {isUploaded && (
                <>
                  <Typography sx={{ fontSize: 11, color: '#047857', fontFamily: '"Poppins",sans-serif', mt: 0.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {uploadedDocs[doc].name}
                  </Typography>
                  <Stack direction="row" spacing={1} justifyContent="center" mt={2}>
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleBoxClick(doc); }}>
                        <EditIcon sx={{ fontSize: 16, color: P }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Preview">
                      <IconButton size="small" onClick={(e) => handlePreview(e, doc)}>
                        <VisibilityIcon sx={{ fontSize: 16, color: P }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download">
                      <IconButton size="small" onClick={(e) => handleDownload(e, doc)}>
                        <DownloadIcon sx={{ fontSize: 16, color: P }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" onClick={(e) => handleDelete(e, doc)}>
                        <DeleteIcon sx={{ fontSize: 16, color: '#ef4444' }} />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </>
              )}
            </Box>
          );
        })}
      </Box>

      {/* Upload/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, borderBottom: `1px solid ${BORDER}` }}>Upload Document: {activeDoc}</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 5 }}>
          <Stack spacing={3}>
            <TextField 
              label="Document Name" 
              size="small" 
              fullWidth 
              value={docNameInput} 
              onChange={(e) => setDocNameInput(e.target.value)} 
              InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} 
              InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} 
            />
            <Box>
              <Button variant="outlined" component="label" fullWidth sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', py: 2, borderStyle: 'dashed' }}>
                {selectedFile ? selectedFile.name : 'Choose File to Upload'}
                <input type="file" hidden onChange={handleDialogFileChange} />
              </Button>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: `1px solid ${BORDER}` }}>
          <Button onClick={() => setDialogOpen(false)} sx={{ textTransform: 'none', color: '#64748b' }}>Cancel</Button>
          <Button onClick={handleSaveDoc} disabled={!selectedFile} variant="contained" sx={{ bgcolor: P, textTransform: 'none' }}>Save Document</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
