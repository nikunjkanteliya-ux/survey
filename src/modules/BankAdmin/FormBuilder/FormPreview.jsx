import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Stack,
  IconButton,
  Chip,
  Divider,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  CheckCircle,
} from '@mui/icons-material';

// Module templates from FormBuilderEditor
const MODULE_TEMPLATES = {
  FI: {
    name: 'Field Investigation Form',
    sections: [
      { title: 'Basic Information', fields: [
        { id: 'applicant_name', label: 'Applicant Name', type: 'TEXT', required: true },
        { id: 'application_number', label: 'Application Number', type: 'TEXT', required: true },
        { id: 'visit_date', label: 'Visit Date', type: 'DATE', required: true },
      ]},
      { title: 'Residence Verification', fields: [
        { id: 'residence_type', label: 'Residence Type', type: 'DROPDOWN', required: true, options: ['Owned', 'Rented', 'Parental'] },
        { id: 'address', label: 'Address', type: 'TEXTAREA', required: true },
        { id: 'locality_check', label: 'Locality Check', type: 'TEXTAREA', required: true },
      ]},
      { title: 'Photo Documentation', fields: [
        { id: 'residence_photo', label: 'Residence Photo', type: 'FILE', required: true },
        { id: 'applicant_photo', label: 'Applicant Photo', type: 'FILE', required: true },
      ]},
      { title: 'Final Remarks', fields: [
        { id: 'recommendation', label: 'Recommendation', type: 'DROPDOWN', required: true, options: ['Positive', 'Negative', 'Refer to Credit'] },
        { id: 'remarks', label: 'Remarks', type: 'TEXTAREA', required: true },
      ]},
    ],
  },
  Valuation: {
    name: 'Property Valuation Form',
    sections: [
      { title: 'Property Details', fields: [
        { id: 'property_type', label: 'Property Type', type: 'DROPDOWN', required: true, options: ['Residential', 'Commercial', 'Industrial'] },
        { id: 'property_address', label: 'Property Address', type: 'TEXTAREA', required: true },
        { id: 'built_up_area', label: 'Built-up Area (sq ft)', type: 'NUMBER', required: true },
        { id: 'age_of_property', label: 'Age of Property (years)', type: 'NUMBER', required: true },
      ]},
      { title: 'Valuation Assessment', fields: [
        { id: 'market_value', label: 'Market Value (₹)', type: 'NUMBER', required: true },
        { id: 'distress_value', label: 'Distress Value (₹)', type: 'NUMBER', required: true },
        { id: 'government_value', label: 'Government Value (₹)', type: 'NUMBER', required: true },
      ]},
      { title: 'Documentation', fields: [
        { id: 'property_photos', label: 'Property Photos', type: 'FILE', required: true },
        { id: 'valuation_report', label: 'Valuation Report', type: 'FILE', required: true },
      ]},
    ],
  },
  Legal: {
    name: 'Legal Verification Form',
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
      ]},
    ],
  },
  PD: {
    name: 'Personal Discussion Form',
    sections: [
      { title: 'Applicant Information', fields: [
        { id: 'applicant_name', label: 'Applicant Name', type: 'TEXT', required: true },
        { id: 'mobile_number', label: 'Mobile Number', type: 'TEXT', required: true },
        { id: 'email', label: 'Email', type: 'TEXT', required: true },
      ]},
      { title: 'Income Assessment', fields: [
        { id: 'monthly_income', label: 'Monthly Income (₹)', type: 'NUMBER', required: true },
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
    name: 'Fraud Control Unit Form',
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
      ]},
    ],
  },
};

// Mock form data mapping
const FORM_DATA = {
  F001: { module: 'FI', version: 'v2.1', status: 'Active' },
  F002: { module: 'Valuation', version: 'v1.8', status: 'Active' },
  F003: { module: 'Legal', version: 'v2.0', status: 'Active' },
  F004: { module: 'PD', version: 'v1.5', status: 'Active' },
  F005: { module: 'FI', version: 'v1.9', status: 'Draft' },
  F006: { module: 'FCU', version: 'v1.3', status: 'Active' },
};

export default function FormPreview() {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [formValues, setFormValues] = useState({});

  useEffect(() => {
    const data = FORM_DATA[formId];
    if (data) {
      setFormData(data);
    }
  }, [formId]);

  const template = MODULE_TEMPLATES[formData.module];

  if (!template) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Form not found</Typography>
        <Button variant="contained" onClick={() => navigate('/bank-admin/form-builder')} sx={{ bgcolor: '#0d4689' }}>
          Back to Form Builder
        </Button>
      </Box>
    );
  }

  const renderField = (field) => {
    switch (field.type) {
      case 'TEXT':
      case 'NUMBER':
      case 'DATE':
        return (
          <TextField
            fullWidth
            label={field.label}
            type={field.type.toLowerCase()}
            required={field.required}
            value={formValues[field.id] || ''}
            onChange={(e) => setFormValues({ ...formValues, [field.id]: e.target.value })}
            size="small"
          />
        );
      case 'TEXTAREA':
        return (
          <TextField
            fullWidth
            label={field.label}
            multiline
            rows={3}
            required={field.required}
            value={formValues[field.id] || ''}
            onChange={(e) => setFormValues({ ...formValues, [field.id]: e.target.value })}
            size="small"
          />
        );
      case 'DROPDOWN':
        return (
          <FormControl fullWidth required={field.required} size="small">
            <InputLabel>{field.label}</InputLabel>
            <Select
              value={formValues[field.id] || ''}
              onChange={(e) => setFormValues({ ...formValues, [field.id]: e.target.value })}
              label={field.label}
            >
              {field.options?.map((option) => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </Select>
          </FormControl>
        );
      case 'RADIO':
        return (
          <Box>
            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, mb: 1, display: 'block' }}>
              {field.label} {field.required && <span style={{ color: '#DC2626' }}>*</span>}
            </Typography>
            <RadioGroup
              value={formValues[field.id] || ''}
              onChange={(e) => setFormValues({ ...formValues, [field.id]: e.target.value })}
            >
              {field.options?.map((option) => (
                <FormControlLabel key={option} value={option} control={<Radio size="small" />} label={option} />
              ))}
            </RadioGroup>
          </Box>
        );
      case 'CHECKBOX':
        return (
          <FormControlLabel
            control={
              <Checkbox
                checked={formValues[field.id] || false}
                onChange={(e) => setFormValues({ ...formValues, [field.id]: e.target.checked })}
              />
            }
            label={field.label}
          />
        );
      case 'FILE':
        return (
          <Box>
            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, mb: 1, display: 'block' }}>
              {field.label} {field.required && <span style={{ color: '#DC2626' }}>*</span>}
            </Typography>
            <Button variant="outlined" component="label" size="small" fullWidth>
              Choose File
              <input type="file" hidden onChange={(e) => setFormValues({ ...formValues, [field.id]: e.target.files[0] })} />
            </Button>
            {formValues[field.id] && (
              <Typography variant="caption" sx={{ color: '#059669', mt: 0.5, display: 'block' }}>
                ✓ {formValues[field.id].name || 'File selected'}
              </Typography>
            )}
          </Box>
        );
      default:
        return <TextField fullWidth label={field.label} size="small" />;
    }
  };

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <IconButton onClick={() => navigate('/bank-admin/form-builder')} sx={{ bgcolor: 'white', boxShadow: 1 }}>
              <ArrowBack />
            </IconButton>
            <Box>
              <Typography variant="h4" fontWeight={900} sx={{ color: '#1e293b' }}>
                {template.name}
              </Typography>
              <Stack direction="row" spacing={1.5} sx={{ mt: 0.5 }}>
                <Chip label={`Form ID: ${formId}`} size="small" sx={{ bgcolor: '#DBEAFE', color: '#0d4689', fontWeight: 700 }} />
                <Chip label={formData.version} size="small" sx={{ bgcolor: '#F3F4F6', fontWeight: 700 }} />
                <Chip label={formData.status} size="small" sx={{ bgcolor: '#D1FAE5', color: '#059669', fontWeight: 700 }} />
              </Stack>
            </Box>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Edit />} onClick={() => navigate(`/bank-admin/form-builder/editor/${formId}`)}>
              Edit Form
            </Button>
            <Button variant="contained" startIcon={<CheckCircle />} sx={{ bgcolor: '#0d4689' }}>
              Submit Form
            </Button>
          </Stack>
        </Stack>

        {/* Form Sections - CSS Grid Layout */}
        {template.sections.map((section, index) => (
          <Paper key={index} sx={{ p: 4, mb: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <Typography variant="h6" fontWeight={900} sx={{ color: '#0d4689', mb: 0.5 }}>
              {section.title}
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b', mb: 3, display: 'block' }}>
              {section.fields.length} fields
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {/* CSS Grid - 2 Columns */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3 }}>
              {section.fields.map((field) => (
                <Box key={field.id}>
                  {renderField(field)}
                </Box>
              ))}
            </Box>
          </Paper>
        ))}

        {/* Form Actions */}
        <Paper sx={{ p: 3, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button variant="outlined" onClick={() => navigate('/bank-admin/form-builder')}>
              Cancel
            </Button>
            <Button variant="outlined" onClick={() => console.log('Draft saved:', formValues)}>
              Save as Draft
            </Button>
            <Button variant="contained" onClick={() => { console.log('Submitting form:', formValues); alert('Form submitted successfully!'); }} sx={{ bgcolor: '#0d4689', fontWeight: 700 }}>
              Submit Form
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
