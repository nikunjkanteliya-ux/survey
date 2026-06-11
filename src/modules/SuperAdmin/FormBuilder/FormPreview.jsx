import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Stack, Button, TextField, Checkbox, FormControlLabel, RadioGroup, Radio, FormControl, InputLabel, Select, MenuItem, Alert, Divider } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { ViewDetailsHeader } from '../../../Layouts/dashboard/ViewDetailsLayout';
import { formList } from './formBuilderData';
import { SUPER_ADMIN_ROUTES } from '../utils/superAdminRoutes';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

function RenderField({ f }) {
  const label = <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#475569', fontFamily: '"Poppins",sans-serif', mb: 0.5 }}>{f.label} {f.required && <span style={{ color: '#ef4444' }}>*</span>}</Typography>;

  if (f.type === 'text' || f.type === 'number') {
    return (
      <Box sx={{ mb: 3 }}>
        {label}
        <TextField fullWidth size="small" type={f.type} placeholder={f.placeholder} sx={{ '& .MuiOutlinedInput-root': { fontFamily: '"Poppins",sans-serif', fontSize: 13, bgcolor: '#fff' } }} />
      </Box>
    );
  }

  if (f.type === 'dropdown') {
    return (
      <Box sx={{ mb: 3 }}>
        {label}
        <FormControl fullWidth size="small">
          <Select defaultValue="" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13, bgcolor: '#fff' }}>
            <MenuItem value="" disabled>Select option</MenuItem>
            {f.options?.map(o => <MenuItem key={o} value={o} sx={{ fontSize: 13, fontFamily: '"Poppins",sans-serif' }}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Box>
    );
  }

  if (f.type === 'radio') {
    return (
      <Box sx={{ mb: 3 }}>
        {label}
        <RadioGroup row>
          {f.options?.map(o => <FormControlLabel key={o} value={o} control={<Radio size="small" />} label={<Typography sx={{ fontSize: 13, fontFamily: '"Poppins",sans-serif' }}>{o}</Typography>} />)}
        </RadioGroup>
      </Box>
    );
  }

  if (f.type === 'checkbox') {
    return (
      <Box sx={{ mb: 3 }}>
        {label}
        <Stack>
          {f.options?.map(o => <FormControlLabel key={o} control={<Checkbox size="small" />} label={<Typography sx={{ fontSize: 13, fontFamily: '"Poppins",sans-serif' }}>{o}</Typography>} />)}
        </Stack>
      </Box>
    );
  }

  // Fallback for file/date/image/signature/geo
  return (
    <Box sx={{ mb: 3 }}>
      {label}
      <Box sx={{ border: `1px dashed ${BORDER}`, borderRadius: 1, p: 2, textAlign: 'center', bgcolor: '#fff' }}>
        <Typography sx={{ fontSize: 12, color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>[ Interactive {f.type.toUpperCase()} Component ]</Typography>
      </Box>
    </Box>
  );
}

export default function FormPreview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = formList.find(f => f.id === id);

  if (!form) return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>Form not found</Typography>
      <Button onClick={() => navigate(SUPER_ADMIN_ROUTES.formBuilder)} sx={{ mt: 2 }}>Back to Form Builder</Button>
    </Box>
  );

  const sections = form.sections || [{ title: 'General Information', fields: form.fields || [] }];
  const hasFields = sections.some(s => s.fields && s.fields.length > 0);

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8 }}>
      <ViewDetailsHeader
        title={`Preview: ${form.name}`}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Form Builder', href: SUPER_ADMIN_ROUTES.formBuilder }, { label: 'Preview' }]}
        onClose={() => navigate(-1)}
        statusLabel="Draft"
        statusColor={{ bg: '#f1f5f9', color: '#475569' }}
      />

      <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4, px: 3 }}>
        <Paper elevation={0} sx={{ p: 4, borderRadius: '16px', border: `1px solid ${BORDER}`, bgcolor: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography sx={{ fontSize: 22, fontWeight: 900, color: P, fontFamily: '"Poppins",sans-serif', mb: 1 }}>{form.name}</Typography>
            <Typography sx={{ fontSize: 13, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{form.description}</Typography>
          </Box>

          {!hasFields ? (
            <Alert severity="info" sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>No fields configured for this form yet.</Alert>
          ) : (
            <Stack spacing={4}>
              {sections.map((section, sIndex) => (
                <Box key={sIndex} sx={{ p: 3, borderRadius: '12px', bgcolor: '#f8fafc', border: `1px solid ${BORDER}` }}>
                  <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 2 }}>
                    {section.title}
                  </Typography>
                  <Divider sx={{ mb: 3 }} />
                  
                  {section.fields?.length === 0 ? (
                     <Typography sx={{ fontSize: 13, color: '#94a3b8', fontFamily: '"Poppins",sans-serif', fontStyle: 'italic' }}>No fields in this section.</Typography>
                  ) : (
                    section.fields?.map(f => (
                      <RenderField key={f.id} f={f} />
                    ))
                  )}
                </Box>
              ))}
            </Stack>
          )}

          <Box sx={{ mt: 5, display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="contained" sx={{ bgcolor: P, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, px: 4 }}>Submit Form</Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
