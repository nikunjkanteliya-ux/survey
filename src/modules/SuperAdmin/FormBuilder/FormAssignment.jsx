import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Stack, Button, Grid, FormControlLabel, Checkbox, Divider, Snackbar, Alert } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import SaveIcon from '@mui/icons-material/Save';
import { ViewDetailsHeader } from '../../../Layouts/dashboard/ViewDetailsLayout';
import { formList, ASSIGNABLE_MODULES, ASSIGNABLE_STAKEHOLDERS, ASSIGNABLE_PRODUCTS, WORKFLOW_STAGES } from './formBuilderData';
import { SUPER_ADMIN_ROUTES } from '../utils/superAdminRoutes';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

function AssignmentSection({ title, options, selected, onChange }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography sx={{ fontSize: 13, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 1.5 }}>{title}</Typography>
      <Grid container spacing={1.5}>
        {options.map((opt) => (
          <Grid item xs={6} sm={4} key={opt}>
            <Paper elevation={0} sx={{ border: `1px solid ${selected.includes(opt) ? P : BORDER}`, bgcolor: selected.includes(opt) ? `${P}08` : '#fff', px: 1.5, py: 0.5, borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { borderColor: P } }} onClick={() => onChange(opt)}>
              <FormControlLabel control={<Checkbox size="small" checked={selected.includes(opt)} onChange={() => {}} sx={{ color: P, '&.Mui-checked': { color: P } }} />} label={<Typography sx={{ fontSize: 12, fontWeight: selected.includes(opt) ? 700 : 500, fontFamily: '"Poppins",sans-serif', color: selected.includes(opt) ? P : '#475569' }}>{opt}</Typography>} sx={{ m: 0, width: '100%' }} />
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default function FormAssignment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = formList.find(f => f.id === id);
  const [toast, setToast] = useState('');

  const [modules, setModules] = useState(form?.assignedModules || []);
  const [stakeholders, setStakeholders] = useState(form?.assignedStakeholders || []);
  const [products, setProducts] = useState(form?.assignedProducts || []);
  const [stages, setStages] = useState(form?.workflowStages || []);

  const toggle = (list, setList, val) => {
    if (list.includes(val)) setList(list.filter(v => v !== val));
    else setList([...list, val]);
  };

  if (!form) return <Box sx={{ p: 4 }}>Form not found</Box>;

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8 }}>
      <ViewDetailsHeader
        title={`Assign: ${form.name}`}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Form Builder', href: SUPER_ADMIN_ROUTES.formBuilder }, { label: 'Assignment' }]}
        onClose={() => navigate(-1)}
        extraActions={<Button size="small" variant="contained" startIcon={<SaveIcon />} onClick={() => setToast('Assignment settings saved successfully')} sx={{ bgcolor: P, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, boxShadow: 'none' }}>Save Assignments</Button>}
        statusLabel="Configuration"
        statusColor={{ bg: '#eef2ff', color: '#4338ca' }}
      />

      <Box sx={{ maxWidth: 900, mx: 'auto', mt: 4, px: 3 }}>
        <Paper elevation={0} sx={{ p: 4, borderRadius: '14px', border: `1px solid ${BORDER}`, bgcolor: '#fff' }}>
          <AssignmentSection title="1. Assign to Modules" options={ASSIGNABLE_MODULES} selected={modules} onChange={(v) => toggle(modules, setModules, v)} />
          <Divider sx={{ my: 3 }} />
          <AssignmentSection title="2. Assign to Stakeholders" options={ASSIGNABLE_STAKEHOLDERS} selected={stakeholders} onChange={(v) => toggle(stakeholders, setStakeholders, v)} />
          <Divider sx={{ my: 3 }} />
          <AssignmentSection title="3. Assign to Products" options={ASSIGNABLE_PRODUCTS} selected={products} onChange={(v) => toggle(products, setProducts, v)} />
          <Divider sx={{ my: 3 }} />
          <AssignmentSection title="4. Map to Workflow Stages" options={WORKFLOW_STAGES} selected={stages} onChange={(v) => toggle(stages, setStages, v)} />
        </Paper>
      </Box>

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
