import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Stack, Button, Grid, IconButton, TextField, Select, MenuItem, FormControl, InputLabel, Chip, Divider, Tooltip, Alert, Snackbar } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import SaveIcon from '@mui/icons-material/Save';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PublishIcon from '@mui/icons-material/Publish';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import AssignmentIcon from '@mui/icons-material/Assignment';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import { formList, FIELD_TYPES } from './formBuilderData';
import { SUPER_ADMIN_ROUTES } from '../utils/superAdminRoutes';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

const FIELD_ICON_MAP = {
  text: '𝐓', number: '#', dropdown: '▾', checkbox: '☑', radio: '◉',
  date: '📅', file: '📎', image: '📷', geo: '📍', signature: '✍️',
  table: '⊞', heading: 'H', conditional: '⋱',
};

// Module-specific templates
const MODULE_TEMPLATES = {
  FI: {
    name: 'Field Investigation',
    sections: [
      { title: 'Basic Information', fields: [
        { id: 'f1', label: 'Applicant Name', type: 'text', required: true },
        { id: 'f2', label: 'Application Number', type: 'text', required: true },
        { id: 'f3', label: 'Visit Date', type: 'date', required: true },
      ]},
      { title: 'Residence Verification', fields: [
       { id: 'f4', label: 'Residence Type', type: 'dropdown', required: true, options: ['Owned', 'Rented', 'Parental'] },
        { id: 'f5', label: 'Address', type: 'text', required: true },
        { id: 'f6', label: 'Locality Check', type: 'text', required: true },
      ]},
      { title: 'Photo Documentation', fields: [
        { id: 'f7', label: 'Residence Photo', type: 'file', required: true },
        { id: 'f8', label: 'Applicant Photo', type: 'file', required: true },
      ]},
    ],
  },
  Valuation: {
    name: 'Property Valuation',
    sections: [
      { title: 'Property Details', fields: [
        { id: 'v1', label: 'Property Type', type: 'dropdown', required: true, options: ['Residential', 'Commercial', 'Industrial'] },
        { id: 'v2', label: 'Property Address', type: 'text', required: true },
        { id: 'v3', label: 'Built-up Area (sq ft)', type: 'number', required: true },
        { id: 'v4', label: 'Age of Property (years)', type: 'number', required: true },
      ]},
      { title: 'Valuation Assessment', fields: [
        { id: 'v5', label: 'Market Value', type: 'number', required: true },
        { id: 'v6', label: 'Distress Value', type: 'number', required: true },
      ]},
      { title: 'Documentation', fields: [
        { id: 'v7', label: 'Property Photos', type: 'file', required: true },
        { id: 'v8', label: 'Valuation Report', type: 'file', required: true },
      ]},
    ],
  },
  Legal: {
    name: 'Legal Verification',
    sections: [
      { title: 'Document Information', fields: [
        { id: 'l1', label: 'Property Title', type: 'text', required: true },
        { id: 'l2', label: 'Document Type', type: 'dropdown', required: true, options: ['Sale Deed', 'Lease Deed', 'Gift Deed', 'Will'] },
      ]},
      { title: 'Title Search', fields: [
        { id: 'l3', label: 'Title Clear', type: 'radio', required: true, options: ['Yes', 'No', 'Conditional'] },
        { id: 'l4', label: 'Encumbrance Check', type: 'text', required: true },
      ]},
      { title: 'Legal Opinion', fields: [
        { id: 'l5', label: 'Legal Opinion', type: 'text', required: true },
        { id: 'l6', label: 'Lawyer Signature', type: 'signature', required: true },
      ]},
    ],
  },
  PD: {
    name: 'Personal Discussion',
    sections: [
      { title: 'Applicant Information', fields: [
        { id: 'p1', label: 'Applicant Name', type: 'text', required: true },
        { id: 'p2', label: 'Mobile Number', type: 'number', required: true },
      ]},
      { title: 'Income Assessment', fields: [
        { id: 'p3', label: 'Monthly Income', type: 'number', required: true },
        { id: 'p4', label: 'Income Source', type: 'dropdown', required: true, options: ['Salary', 'Business', 'Professional', 'Other'] },
      ]},
      { title: 'Family Background', fields: [
        { id: 'p5', label: 'Family Size', type: 'number', required: true },
      ]},
    ],
  },
  FCU: {
    name: 'Fraud Control Unit',
    sections: [
      { title: 'Case Information', fields: [
        { id: 'fc1', label: 'Case Number', type: 'text', required: true },
        { id: 'fc2', label: 'Applicant Name', type: 'text', required: true },
      ]},
      { title: 'Document Verification', fields: [
        { id: 'fc3', label: 'Documents Verified', type: 'number', required: true },
        { id: 'fc4', label: 'Negative List Check', type: 'radio', required: true, options: ['Clear', 'Match Found', 'Suspicious'] },
      ]},
      { title: 'FCU Opinion', fields: [
        { id: 'fc5', label: 'Final Status', type: 'dropdown', required: true, options: ['Approved', 'Rejected', 'Escalated'] },
      ]},
    ],
  },
};

function FieldTypeChip({ type, label }) {
  return (
    <Paper elevation={0} sx={{ px: 1.5, py: 1, borderRadius: '8px', border: `1px solid ${BORDER}`, bgcolor: '#fff', cursor: 'grab', '&:hover': { bgcolor: `${P}08`, borderColor: P }, display: 'flex', alignItems: 'center', gap: 1 }}>
      <Typography sx={{ fontSize: 14, lineHeight: 1 }}>{FIELD_ICON_MAP[type] || '?'}</Typography>
      <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>{label}</Typography>
    </Paper>
  );
}

function FieldCard({ field, index, onDelete, onUpdate }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Paper elevation={0} sx={{ border: `1px solid ${BORDER}`, borderRadius: '10px', bgcolor: '#fff', mb: 1.5, overflow: 'hidden', transition: 'box-shadow 0.2s', '&:hover': { boxShadow: `0 2px 12px ${P}14` } }}>
      <Stack direction="row" alignItems="center" sx={{ px: 2, py: 1.5, cursor: 'pointer', bgcolor: expanded ? `${P}06` : 'transparent' }} onClick={() => setExpanded(!expanded)}>
        <DragIndicatorIcon sx={{ fontSize: 18, color: '#cbd5e1', mr: 1 }} />
        <Typography sx={{ fontSize: 13, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', flex: 1 }}>
          {index + 1}. {field.label || 'Untitled Field'}
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Chip label={field.type} size="small" sx={{ bgcolor: `${P}10`, color: P, fontSize: '0.6rem', fontWeight: 700, height: 18, borderRadius: 1 }} />
          {field.required && <Chip label="Required" size="small" sx={{ bgcolor: '#fef2f2', color: '#ef4444', fontSize: '0.6rem', fontWeight: 700, height: 18, borderRadius: 1 }} />}
          <Tooltip title="Delete Field">
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); onDelete(field.id); }} sx={{ color: '#ef4444', '&:hover': { bgcolor: '#fef2f2' } }}>
              <DeleteIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
      {expanded && (
        <Box sx={{ px: 2, pb: 2, pt: 1, borderTop: `1px solid ${BORDER}`, bgcolor: '#fafafa' }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField size="small" fullWidth label="Field Label" value={field.label} onChange={(e) => onUpdate(field.id, { label: e.target.value })} sx={{ '& .MuiOutlinedInput-root': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField size="small" fullWidth label="Placeholder Text" value={field.placeholder || ''} onChange={(e) => onUpdate(field.id, { placeholder: e.target.value })} sx={{ '& .MuiOutlinedInput-root': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
            </Grid>
            {['dropdown', 'radio', 'checkbox'].includes(field.type) && (
              <Grid item xs={12}>
                <Typography sx={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', mb: 0.5, fontFamily: '"Poppins",sans-serif', textTransform: 'uppercase' }}>Options (comma-separated)</Typography>
                <TextField size="small" fullWidth value={(field.options || []).join(', ')} onChange={(e) => onUpdate(field.id, { options: e.target.value.split(',').map(s => s.trim()) })} sx={{ '& .MuiOutlinedInput-root': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
              </Grid>
            )}
            <Grid item xs={12}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Required:</Typography>
                <Button size="small" variant={field.required ? 'contained' : 'outlined'} onClick={() => onUpdate(field.id, { required: !field.required })} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, fontSize: 11, ...(field.required ? { bgcolor: P, boxShadow: 'none' } : { borderColor: P, color: P }) }}>
                  {field.required ? 'Yes — Required' : 'No — Optional'}
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      )}
    </Paper>
  );
}

export default function FormEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const existing = isNew ? null : formList.find(f => f.id === id);
  const [formName, setFormName] = useState(existing?.name || '');
  const [formDesc, setFormDesc] = useState(existing?.description || '');
  
  // Now using sections instead of a flat fields array
  const [sections, setSections] = useState(
    existing?.sections || [{ title: 'Basic Information', fields: existing?.fields || [] }]
  );
  
  const [toast, setToast] = useState('');
  const [selectedModule, setSelectedModule] = useState('');

  const handleModuleChange = (moduleKey) => {
    setSelectedModule(moduleKey);
    if (MODULE_TEMPLATES[moduleKey]) {
      setSections(MODULE_TEMPLATES[moduleKey].sections);
      setFormName(MODULE_TEMPLATES[moduleKey].name);
      setToast(`Loaded template: ${MODULE_TEMPLATES[moduleKey].name}`);
    }
  };

  const addSection = () => {
    setSections([...sections, { title: 'New Section', fields: [] }]);
  };

  const deleteSection = (sectionIndex) => {
    if (window.confirm('Delete this entire section?')) {
      const newSections = [...sections];
      newSections.splice(sectionIndex, 1);
      setSections(newSections);
    }
  };

  const updateSectionTitle = (sectionIndex, title) => {
    const newSections = [...sections];
    newSections[sectionIndex].title = title;
    setSections(newSections);
  };

  const addFieldToSection = (sectionIndex, type) => {
    const newField = { 
      id: `f${Date.now()}`, 
      type, 
      label: 'New Field', 
      required: false, 
      placeholder: '', 
      options: ['dropdown', 'radio', 'checkbox'].includes(type) ? ['Option 1', 'Option 2'] : [] 
    };
    const newSections = [...sections];
    newSections[sectionIndex].fields.push(newField);
    setSections(newSections);
  };

  const deleteField = (sectionIndex, fid) => {
    const newSections = [...sections];
    newSections[sectionIndex].fields = newSections[sectionIndex].fields.filter(f => f.id !== fid);
    setSections(newSections);
  };

  const updateField = (sectionIndex, fid, updates) => {
    const newSections = [...sections];
    newSections[sectionIndex].fields = newSections[sectionIndex].fields.map(f => f.id === fid ? { ...f, ...updates } : f);
    setSections(newSections);
  };

  const totalFields = sections.reduce((sum, sec) => sum + sec.fields.length, 0);

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8 }}>
      <SuperAdminPageHeader
        title={isNew ? 'Create New Form' : `Edit: ${existing?.name || ''}`}
        subtitle={isNew ? 'Build a new generic form by selecting field types from the library' : `Editing form — current version: ${existing?.version}`}
        icon={<PublishIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Form Builder', href: SUPER_ADMIN_ROUTES.formBuilder }, { label: isNew ? 'New Form' : 'Edit Form' }]}
        actions={
          <Stack direction="row" spacing={1}>
            <Button component="label" size="small" variant="outlined" startIcon={<UploadFileIcon />} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, borderColor: P, color: P, fontSize: 12 }}>
              Upload (Excel/CSV/PDF)
              <input type="file" hidden accept=".csv, .xlsx, .pdf" onChange={(e) => { if(e.target.files[0]) setToast(`Uploaded ${e.target.files[0].name} successfully for parsing!`); }} />
            </Button>
            <Button size="small" variant="outlined" startIcon={<VisibilityIcon />} onClick={() => navigate(SUPER_ADMIN_ROUTES.formPreview(id))} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, borderColor: P, color: P, fontSize: 12 }}>Preview</Button>
            <Button size="small" variant="contained" startIcon={<SaveIcon />} onClick={() => setToast('Form saved as draft')} sx={{ bgcolor: P, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, fontSize: 12, boxShadow: 'none' }}>Save Draft</Button>
            <Button size="small" variant="contained" startIcon={<PublishIcon />} onClick={() => setToast('Form published successfully')} sx={{ bgcolor: '#059669', textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, fontSize: 12, boxShadow: 'none' }}>Publish</Button>
          </Stack>
        }
      />

      {existing?.status === 'Published' && (
        <Alert severity="warning" sx={{ mx: 4, mt: 2, borderRadius: '10px', fontSize: 13, fontFamily: '"Poppins",sans-serif' }}>
          This form is currently <b>Published</b>. You are editing a cloned draft. Publishing this will create a new version.
        </Alert>
      )}

      <Grid container spacing={0} sx={{ px: 4, mt: 2, gap: 3 }}>
        {/* Left: Field Library & Templates */}
        <Box sx={{ width: 220, flexShrink: 0 }}>
          <Paper elevation={0} sx={{ border: `1px solid ${BORDER}`, borderRadius: '12px', bgcolor: '#fff', overflow: 'hidden', position: 'sticky', top: 80, mb: 3 }}>
            <Box sx={{ px: 2, py: 1.5, bgcolor: '#f0f9ff', borderBottom: `1px solid ${BORDER}` }}>
              <Typography sx={{ fontSize: 12, fontWeight: 800, color: '#0369a1', fontFamily: '"Poppins",sans-serif', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Templates</Typography>
            </Box>
            <Box sx={{ p: 1.5 }}>
              <FormControl fullWidth size="small">
                <InputLabel sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>Load Template</InputLabel>
                <Select value={selectedModule} onChange={(e) => handleModuleChange(e.target.value)} label="Load Template" sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>
                  <MenuItem value=""><em>None</em></MenuItem>
                  {Object.entries(MODULE_TEMPLATES).map(([key, tpl]) => (
                    <MenuItem key={key} value={key} sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{tpl.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Paper>

          <Paper elevation={0} sx={{ border: `1px solid ${BORDER}`, borderRadius: '12px', bgcolor: '#fff', overflow: 'hidden', position: 'sticky', top: 190 }}>
            <Box sx={{ px: 2, py: 1.5, bgcolor: `${P}08`, borderBottom: `1px solid ${BORDER}` }}>
              <Typography sx={{ fontSize: 12, fontWeight: 800, color: P, fontFamily: '"Poppins",sans-serif', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Field Library</Typography>
              <Typography sx={{ fontSize: 10, color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>Click to add to last section</Typography>
            </Box>
            <Box sx={{ p: 1.5, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
              {FIELD_TYPES.map((ft) => (
                <Box key={ft.type} onClick={() => {
                  if (sections.length > 0) addFieldToSection(sections.length - 1, ft.type);
                  else { addSection(); setTimeout(() => addFieldToSection(0, ft.type), 0); }
                }}>
                  <FieldTypeChip type={ft.type} label={ft.label} />
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>

        {/* Right: Form Canvas */}
        <Box sx={{ flex: 1 }}>
          {/* Form Meta */}
          <Paper elevation={0} sx={{ p: 3, borderRadius: '12px', border: `1px solid ${BORDER}`, bgcolor: '#fff', mb: 3 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', mb: 2, fontFamily: '"Poppins",sans-serif' }}>Form Details</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField size="small" fullWidth label="Form Name" value={formName} onChange={(e) => setFormName(e.target.value)} sx={{ '& .MuiOutlinedInput-root': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField size="small" fullWidth label="Description" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} sx={{ '& .MuiOutlinedInput-root': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
              </Grid>
            </Grid>
          </Paper>

          {/* Form Builder Canvas */}
          <Paper elevation={0} sx={{ p: 3, borderRadius: '12px', border: `1px solid ${BORDER}`, bgcolor: '#fff', minHeight: 400 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Box>
                <Typography sx={{ fontSize: 14, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>
                  Form Structure
                </Typography>
                <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>
                  {totalFields} fields across {sections.length} sections
                </Typography>
              </Box>
              <Button size="small" variant="outlined" startIcon={<AssignmentIcon />} onClick={addSection} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, color: P, borderColor: P, fontSize: 12 }}>
                Add Section
              </Button>
            </Stack>

            {sections.length === 0 ? (
              <Box sx={{ py: 8, textAlign: 'center', border: `2px dashed ${BORDER}`, borderRadius: '10px', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: 14, color: '#94a3b8', fontFamily: '"Poppins",sans-serif', fontWeight: 500 }}>No sections yet</Typography>
                <Typography sx={{ fontSize: 12, color: '#cbd5e1', fontFamily: '"Poppins",sans-serif', mt: 0.5 }}>Click "Add Section" to get started</Typography>
              </Box>
            ) : (
              sections.map((section, sIndex) => (
                <Box key={sIndex} sx={{ mb: 4, p: 2, borderRadius: 3, bgcolor: '#f8fafc', border: `1px solid ${BORDER}` }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <TextField 
                      variant="standard" 
                      value={section.title}
                      onChange={(e) => updateSectionTitle(sIndex, e.target.value)}
                      InputProps={{ disableUnderline: true, sx: { fontSize: 16, fontWeight: 800, color: P, fontFamily: '"Poppins",sans-serif' } }}
                      sx={{ flex: 1 }}
                    />
                    <Stack direction="row" spacing={1}>
                      <IconButton size="small" onClick={() => addFieldToSection(sIndex, 'text')} sx={{ bgcolor: '#e0f2fe', color: '#0284c7' }}><AddIcon sx={{ fontSize: 18 }} /></IconButton>
                      <IconButton size="small" onClick={() => deleteSection(sIndex)} sx={{ bgcolor: '#fee2e2', color: '#ef4444' }}><DeleteIcon sx={{ fontSize: 18 }} /></IconButton>
                    </Stack>
                  </Stack>
                  
                  {section.fields.length === 0 ? (
                    <Typography sx={{ py: 3, textAlign: 'center', color: '#94a3b8', fontSize: 12, fontFamily: '"Poppins",sans-serif', border: '1px dashed #cbd5e1', borderRadius: 2 }}>
                      No fields in this section. Add one from the library or click the blue '+' icon.
                    </Typography>
                  ) : (
                    section.fields.map((field, fIndex) => (
                      <FieldCard 
                        key={field.id} 
                        field={field} 
                        index={fIndex} 
                        onDelete={(fid) => deleteField(sIndex, fid)} 
                        onUpdate={(fid, updates) => updateField(sIndex, fid, updates)} 
                      />
                    ))
                  )}
                </Box>
              ))
            )}
          </Paper>
        </Box>
      </Grid>

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
