import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Tooltip,
  Divider,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  ArrowBack,
  Add,
  Delete,
  DragIndicator,
  Visibility,
  Save,
  Settings,
} from '@mui/icons-material';

// Field type configurations
const FIELD_TYPES = {
  TEXT: { label: 'Text Input', icon: '📝', validation: ['required', 'minLength', 'maxLength', 'pattern'] },
  NUMBER: { label: 'Number', icon: '🔢', validation: ['required', 'min', 'max'] },
  DATE: { label: 'Date', icon: '📅', validation: ['required', 'minDate', 'maxDate'] },
  DROPDOWN: { label: 'Dropdown', icon: '▼', validation: ['required'], hasOptions: true },
  RADIO: { label: 'Radio Group', icon: '⭕', validation: ['required'], hasOptions: true },
  CHECKBOX: { label: 'Checkbox', icon: '☑️', validation: [] },
  TEXTAREA: { label: 'Text Area', icon: '📄', validation: ['required', 'minLength', 'maxLength'] },
  FILE: { label: 'File Upload', icon: '📎', validation: ['required', 'fileType', 'maxSize'] },
  SIGNATURE: { label: 'Signature', icon: '✍️', validation: ['required'] },
  ADDRESS: { label: 'Address', icon: '🏠', validation: ['required'] },
  PHONE: { label: 'Phone', icon: '📞', validation: ['required', 'phonePattern'] },
  EMAIL: { label: 'Email', icon: '✉️', validation: ['required', 'emailPattern'] },
};

// Module-specific templates
const MODULE_TEMPLATES = {
  FI: {
    name: 'Field Investigation',
    sections: [
      { title: 'Basic Information', fields: [
        { id: 'applicant_name', label: 'Applicant Name', type: 'TEXT', required: true },
        { id: 'application_number', label: 'Application Number', type: 'TEXT', required: true },
        { id: 'visit_date', label: 'Visit Date', type: 'DATE', required: true },
      ]},
      { title: 'Residence Verification', fields: [
       { id: 'residence_type', label: 'Residence Type', type: 'DROPDOWN', required: true, options: ['Owned', 'Rented', 'Parental'] },
        { id: 'address', label: 'Address', type: 'ADDRESS', required: true },
        { id: 'locality_check', label: 'Locality Check', type: 'TEXTAREA', required: true },
      ]},
      { title: 'Photo Documentation', fields: [
        { id: 'residence_photo', label: 'Residence Photo', type: 'FILE', required: true },
        { id: 'applicant_photo', label: 'Applicant Photo', type: 'FILE', required: true },
      ]},
      { title: 'Final Remarks', fields: [
        { id: 'recommendation', label: 'Recommendation', type: 'DROPDOWN', required: true, options: ['Positive', 'Negative', 'Refer to Credit'] },
        { id: 'remarks', label: 'Remarks', type: 'TEXTAREA', required: true },
        { id: 'agent_signature', label: 'Agent Signature', type: 'SIGNATURE', required: true },
      ]},
    ],
  },
  Valuation: {
    name: 'Property Valuation',
    sections: [
      { title: 'Property Details', fields: [
        { id: 'property_type', label: 'Property Type', type: 'DROPDOWN', required: true, options: ['Residential', 'Commercial', 'Industrial'] },
        { id: 'property_address', label: 'Property Address', type: 'ADDRESS', required: true },
        { id: 'built_up_area', label: 'Built-up Area (sq ft)', type: 'NUMBER', required: true },
        { id: 'age_of_property', label: 'Age of Property (years)', type: 'NUMBER', required: true },
      ]},
      { title: 'Valuation Assessment', fields: [
        { id: 'market_value', label: 'Market Value', type: 'NUMBER', required: true },
        { id: 'distress_value', label: 'Distress Value', type: 'NUMBER', required: true },
        { id: 'government_value', label: 'Government Value', type: 'NUMBER', required: true },
      ]},
      { title: 'Documentation', fields: [
        { id: 'property_photos', label: 'Property Photos', type: 'FILE', required: true },
        { id: 'valuation_report', label: 'Valuation Report', type: 'FILE', required: true },
      ]},
    ],
  },
  Legal: {
    name: 'Legal Verification',
    sections: [
      { title: 'Document Information', fields: [
        { id: 'property_title', label: 'Property Title', type: 'TEXT', required: true },
        { id: 'document_type', label: 'Document Type', type: 'DROPDOWN', required: true, options: ['Sale Deed', 'Lease Deed', 'Gift Deed', 'Will'] },
        { id: 'registration_date', label: 'Registration Date', type: 'DATE', required: true },
      ]},
      { title: 'Title Search', fields: [
        { id: 'title_clear', label: 'Title Clear', type: 'RADIO', required: true, options: ['Yes', 'No', 'Conditional'] },
        { id: 'encumbrance_check', label: 'Encumbrance Check', type: 'TEXTAREA', required: true },
        { id: 'litigation_status', label: 'Litigation Status', type: 'DROPDOWN', required: true, options: ['None', 'Pending', 'Resolved'] },
      ]},
      { title: 'Legal Opinion', fields: [
        { id: 'legal_opinion', label: 'Legal Opinion', type: 'TEXTAREA', required: true },
        { id: 'lawyer_signature', label: 'Lawyer Signature', type: 'SIGNATURE', required: true },
      ]},
    ],
  },
  PD: {
    name: 'Personal Discussion',
    sections: [
      { title: 'Applicant Information', fields: [
        { id: 'applicant_name', label: 'Applicant Name', type: 'TEXT', required: true },
        { id: 'mobile_number', label: 'Mobile Number', type: 'PHONE', required: true },
        { id: 'email', label: 'Email', type: 'EMAIL', required: true },
      ]},
      { title: 'Income Assessment', fields: [
        { id: 'monthly_income', label: 'Monthly Income', type: 'NUMBER', required: true },
        { id: 'income_source', label: 'Income Source', type: 'DROPDOWN', required: true, options: ['Salary', 'Business', 'Professional', 'Other'] },
        { id: 'employment_type', label: 'Employment Type', type: 'RADIO', required: true, options: ['Salaried', 'Self Employed', 'Professional'] },
      ]},
      { title: 'Family Background', fields: [
        { id: 'family_size', label: 'Family Size', type: 'NUMBER', required: true },
        { id: 'dependents', label: 'Number of Dependents', type: 'NUMBER', required: true },
      ]},
      { title: 'Final Assessment', fields: [
        { id: 'character_assessment', label: 'Character Assessment', type: 'TEXTAREA', required: true },
        { id: 'recommendation', label: 'Recommendation', type: 'DROPDOWN', required: true, options: ['Approve', 'Reject', 'Refer'] },
      ]},
    ],
  },
  FCU: {
    name: 'Fraud Control Unit',
    sections: [
      { title: 'Case Information', fields: [
        { id: 'case_number', label: 'Case Number', type: 'TEXT', required: true },
        { id: 'applicant_name', label: 'Applicant Name', type: 'TEXT', required: true },
        { id: 'document_count', label: 'Total Documents', type: 'NUMBER', required: true },
      ]},
      { title: 'Document Verification', fields: [
        { id: 'documents_verified', label: 'Documents Verified', type: 'NUMBER', required: true },
        { id: 'fraud_indicators', label: 'Fraud Indicators Found', type: 'CHECKBOX', required: false },
        { id: 'negative_list_check', label: 'Negative List Check', type: 'RADIO', required: true, options: ['Clear', 'Match Found', 'Suspicious'] },
      ]},
      { title: 'FCU Opinion', fields: [
        { id: 'fraud_details', label: 'Fraud Details (if any)', type: 'TEXTAREA', required: false },
        { id: 'final_status', label: 'Final Status', type: 'DROPDOWN', required: true, options: ['Approved', 'Rejected', 'Escalated'] },
        { id: 'fcu_signature', label: 'FCU Officer Signature', type: 'SIGNATURE', required: true },
      ]},
    ],
  },
};

export default function FormBuilderEditor() {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedModule, setSelectedModule] = useState('FI');
  const [formSections, setFormSections] = useState(MODULE_TEMPLATES.FI.sections);
  const [previewMode, setPreviewMode] = useState(false);

  const [sectionDialog, setSectionDialog] = useState(false);
  const [newSectionTitle, setNewSectionTitle] = useState('');

  // Load template when module changes
  const handleModuleChange = (module) => {
    setSelectedModule(module);
    setFormSections(MODULE_TEMPLATES[module].sections);
    setSelectedTab(0);
  };

  const handleAddSection = () => {
    setNewSectionTitle('');
    setSectionDialog(true);
  };

  const handleCreateSection = () => {
    if (!newSectionTitle.trim()) return;
    
    const newSection = {
      title: newSectionTitle,
      fields: [],
    };
    setFormSections([...formSections, newSection]);
    setSectionDialog(false);
  };

  const handleAddField = (sectionIndex) => {
    const newField = {
      id: `field_${Date.now()}`,
      label: 'New Field',
      type: 'TEXT',
      required: false,
    };
    const updatedSections = [...formSections];
    updatedSections[sectionIndex].fields.push(newField);
    setFormSections(updatedSections);
  };

  const handleDeleteField = (sectionIndex, fieldIndex) => {
    const updatedSections = [...formSections];
    updatedSections[sectionIndex].fields.splice(fieldIndex, 1);
    setFormSections(updatedSections);
  };

  const handleDeleteSection = (sectionIndex) => {
    if (window.confirm('Delete this entire section?')) {
        const updatedSections = [...formSections];
        updatedSections.splice(sectionIndex, 1);
        setFormSections(updatedSections);
    }
  };

  const handleDragStart = (e, fieldType) => {
    e.dataTransfer.setData('fieldType', fieldType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    e.currentTarget.style.borderColor = '#0d4689';
    e.currentTarget.style.borderWidth = '2px';
    e.currentTarget.style.borderStyle = 'dashed';
  };

  const handleDragLeave = (e) => {
    e.currentTarget.style.borderColor = '#CBD5E1';
    e.currentTarget.style.borderWidth = '2px';
    e.currentTarget.style.borderStyle = 'dashed';
  };

  const handleDrop = (e, sectionIndex) => {
    e.preventDefault();
    e.currentTarget.style.borderColor = '#CBD5E1';
    e.currentTarget.style.borderWidth = '2px';
    e.currentTarget.style.borderStyle = 'dashed'; // Reset border style explicitly to original logic if needed, but 'dashed' is fine for not-active too. Wait, original was just border color update.
    
    // Actually, let's keep it consistent. Original JSX uses previewMode logic for border.
    
    const fieldType = e.dataTransfer.getData('fieldType');
    
    if (fieldType && FIELD_TYPES[fieldType]) {
      const newField = {
        id: `field_${Date.now()}`,
        label: `New ${FIELD_TYPES[fieldType].label}`,
        type: fieldType,
        required: FIELD_TYPES[fieldType].validation.includes('required'),
        options: FIELD_TYPES[fieldType].hasOptions ? ['Option 1', 'Option 2'] : undefined,
      };
      
      const updatedSections = [...formSections];
      updatedSections[sectionIndex].fields.push(newField);
      setFormSections(updatedSections);
    }
  };

  const handleSaveForm = () => {
    const formData = {
      id: formId,
      module: selectedModule,
      sections: formSections,
      totalFields: formSections.reduce((sum, section) => sum + section.fields.length, 0),
      lastUpdated: new Date().toISOString(),
    };
    console.log('Saving form:', formData);
    alert(`Form saved successfully!\nModule: ${selectedModule}\nTotal Fields: ${formData.totalFields}\nSections: ${formSections.length}`);
    navigate('/bank-admin/form-builder');
  };

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <IconButton onClick={() => navigate('/bank-admin/form-builder')} sx={{ bgcolor: 'white', boxShadow: 1 }}>
              <ArrowBack />
            </IconButton>
            <Box>
              <Typography variant="h4" fontWeight={900} sx={{ color: '#1e293b' }}>
                Advanced Form Builder
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                Design dynamic forms with drag-drop fields and validation rules
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={2}>
            <FormControlLabel
              control={<Switch checked={previewMode} onChange={(e) => setPreviewMode(e.target.checked)} />}
              label="Preview Mode"
              sx={{ mr: 2 }}
            />
            <Button variant="outlined" startIcon={<Visibility />} onClick={() => setPreviewMode(!previewMode)}>
              {previewMode ? 'Edit' : 'Preview'}
            </Button>
            <Button variant="contained" startIcon={<Save />} onClick={handleSaveForm} sx={{ bgcolor: '#0d4689' }}>
              Save Form
            </Button>
          </Stack>
        </Stack>

        <Box sx={{ display: 'grid', gridTemplateColumns: previewMode ? '1fr' : '280px 1fr', gap: 3 }}>
          {/* Left Sidebar - Field Library (Hidden in preview) */}
          {!previewMode && (
            <Paper sx={{ p: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', height: 'fit-content' }}>
              <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 2 }}>
                Module Template
              </Typography>
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Select Module</InputLabel>
                <Select value={selectedModule} onChange={(e) => handleModuleChange(e.target.value)} label="Select Module">
                  <MenuItem value="FI">Field Investigation (FI)</MenuItem>
                  <MenuItem value="Valuation">Property Valuation</MenuItem>
                  <MenuItem value="Legal">Legal Verification</MenuItem>
                  <MenuItem value="PD">Personal Discussion (PD)</MenuItem>
                  <MenuItem value="FCU">Fraud Control (FCU)</MenuItem>
                </Select>
              </FormControl>

              <Divider sx={{ my: 2 }} />

              <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase', mb: 2, display: 'block' }}>
                Field Types
              </Typography>
              <Stack spacing={1}>
                {Object.entries(FIELD_TYPES).map(([key, field]) => (
                  <Paper
                    key={key}
                    sx={{
                      p: 1.5,
                      cursor: 'grab',
                      bgcolor: '#F8FAFC',
                      borderRadius: 2,
                      '&:hover': { bgcolor: '#DBEAFE', transform: 'scale(1.02)' },
                      transition: '0.2s',
                    }}
                    draggable
                    onDragStart={(e) => handleDragStart(e, key)}
                  >
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <Typography sx={{ fontSize: 20 }}>{field.icon}</Typography>
                      <Typography variant="body2" fontWeight={700}>{field.label}</Typography>
                    </Stack>
                  </Paper>
                ))}
              </Stack>

              <Button fullWidth variant="outlined" startIcon={<Add />} onClick={handleAddSection} sx={{ mt: 3 }}>
                Add Section
              </Button>
            </Paper>
          )}

          {/* Main Canvas */}
          <Paper sx={{ p: 4, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h5" fontWeight={900} sx={{ color: '#1e293b' }}>
                  {MODULE_TEMPLATES[selectedModule].name} Form
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b' }}>
                  {formSections.reduce((sum, s) => sum + s.fields.length, 0)} fields across {formSections.length} sections
                </Typography>
              </Box>
              <Chip
                label={previewMode ? 'Preview Mode' : 'Edit Mode'}
                color={previewMode ? 'success' : 'primary'}
                sx={{ fontWeight: 700 }}
              />
            </Stack>

            <Divider sx={{ mb: 4 }} />

            {/* Form Sections */}
            {formSections.map((section, sectionIndex) => (
              <Paper
                key={sectionIndex}
                onDragOver={!previewMode ? handleDragOver : undefined}
                onDragLeave={!previewMode ? handleDragLeave : undefined}
                onDrop={!previewMode ? (e) => handleDrop(e, sectionIndex) : undefined}
                sx={{
                  p: 3,
                  mb: 3,
                  bgcolor: '#F8FAFC',
                  borderRadius: 3,
                  border: previewMode ? 'none' : '2px dashed #CBD5E1',
                  transition: 'border-color 0.2s',
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {!previewMode && <DragIndicator sx={{ color: '#64748b', cursor: 'move' }} />}
                    <Typography variant="h6" fontWeight={900} sx={{ color: '#0d4689' }}>
                      {section.title}
                    </Typography>
                    <Chip size="small" label={`${section.fields.length} fields`} sx={{ bgcolor: 'white' }} />
                  </Stack>
                  {!previewMode && (
                    <Stack direction="row" spacing={1}>
                        <IconButton size="small" onClick={() => handleDeleteSection(sectionIndex)} sx={{ bgcolor: '#FEE2E2', color: '#DC2626' }}>
                            <Delete sx={{ fontSize: 18 }} />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleAddField(sectionIndex)} sx={{ bgcolor: '#DBEAFE', color: '#0d4689' }}>
                            <Add />
                        </IconButton>
                    </Stack>
                  )}
                </Stack>

                {/* Fields */}
                <Box sx={{ display: 'grid', gridTemplateColumns: previewMode ? 'repeat(2, 1fr)' : '1fr', gap: 2 }}>
                  {section.fields.map((field, fieldIndex) => (
                    <Box
                      key={field.id}
                      sx={{
                        p: 2,
                        bgcolor: 'white',
                        borderRadius: 2,
                        border: previewMode ? '1px solid #E5E7EB' : '1px solid #CBD5E1',
                        position: 'relative',
                      }}
                    >
                      {!previewMode && (
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteField(sectionIndex, fieldIndex)}
                          sx={{ position: 'absolute', top: 8, right: 8, color: '#DC2626' }}
                        >
                          <Delete sx={{ fontSize: 16 }} />
                        </IconButton>
                      )}
                      <Stack spacing={1}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography sx={{ fontSize: 18 }}>{FIELD_TYPES[field.type]?.icon}</Typography>
                          <Typography variant="body2" fontWeight={700}>
                            {field.label}
                            {field.required && <span style={{ color: '#DC2626' }}> *</span>}
                          </Typography>
                        </Stack>
                        <Typography variant="caption" sx={{ color: '#64748b' }}>
                          Type: {FIELD_TYPES[field.type]?.label}
                        </Typography>
                        {previewMode && field.type === 'TEXT' && (
                          <TextField size="small" placeholder={`Enter ${field.label}`} fullWidth />
                        )}
                        {previewMode && field.type === 'TEXTAREA' && (
                          <TextField size="small" placeholder={`Enter ${field.label}`} multiline rows={3} fullWidth />
                        )}
                        {previewMode && field.type === 'DROPDOWN' && (
                          <Select size="small" displayEmpty fullWidth>
                            <MenuItem value="">Select {field.label}</MenuItem>
                            {field.options?.map((opt) => (
                              <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                            ))}
                          </Select>
                        )}
                      </Stack>
                    </Box>
                  ))}
                  
                  {!previewMode && section.fields.length === 0 && (
                     <Box sx={{ p: 2, border: '1px dashed #cbd5e1', borderRadius: 2, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.5)' }}>
                       <Typography variant="caption" color="text.secondary">Drop fields here</Typography>
                     </Box>
                  )}
                </Box>
              </Paper>
            ))}

            {!previewMode && formSections.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" sx={{ color: '#64748b', mb: 2 }}>
                  No sections yet. Click "Add Section" to get started.
                </Typography>
              </Box>
            )}
          </Paper>
        </Box>

        {/* Add Section Dialog */}
        <Dialog open={sectionDialog} onClose={() => setSectionDialog(false)} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 900 }}>Add New Section</DialogTitle>
            <DialogContent>
                <TextField
                    autoFocus
                    margin="dense"
                    label="Section Title"
                    fullWidth
                    variant="outlined"
                    value={newSectionTitle}
                    onChange={(e) => setNewSectionTitle(e.target.value)}
                    placeholder="e.g., Financial Information"
                />
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={() => setSectionDialog(false)}>Cancel</Button>
                <Button variant="contained" onClick={handleCreateSection} sx={{ bgcolor: '#0d4689' }}>
                    Create Section
                </Button>
            </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
