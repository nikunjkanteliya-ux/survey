import { Box, Typography, Grid, Paper, FormControl, InputLabel, Select, MenuItem, TextField } from '@mui/material';

const BORDER = '#e2e8f0';

export default function EmployeeReviewSubmit({ formData, setFormData }) {
  return (
    <>
      <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
        Review & Login Invite
      </Typography>

      <Paper elevation={0} sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: 2, border: `1px solid ${BORDER}`, mb: 4 }}>
        <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b', mb: 2, fontFamily: '"Poppins",sans-serif' }}>
          Onboarding Summary
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif', mb: 0.5 }}>Agency Details</Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>
              {formData.agency || 'Not Selected'} ({formData.agencyCode})
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif', mb: 0.5 }}>Employee Name</Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>
              {formData.firstName} {formData.lastName}
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif', mb: 0.5 }}>Role & Department</Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>
              {formData.role || 'N/A'} ({formData.department || 'N/A'})
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif', mb: 0.5 }}>Case Visibility</Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>
              {formData.caseVisibility || 'N/A'}
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>
              Documents: <b style={{ color: '#059669' }}>Uploaded</b>
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontSize: 13, color: '#475569', fontFamily: '"Poppins",sans-serif' }}>
              Verification Status: <b style={{ color: '#D97706' }}>Pending</b>
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 2 }}>
        Login Configuration
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <TextField 
          fullWidth size="small" label="Login Invite Email ID" type="email"
          value={formData.email} 
          disabled
        />
        <TextField 
          fullWidth size="small" label="Login Invite Mobile Number" 
          value={formData.mobile} 
          disabled
        />
        <FormControl fullWidth size="small">
          <InputLabel>Stakeholder Type (Login mapping)</InputLabel>
          <Select 
            label="Stakeholder Type (Login mapping)" 
            value={formData.role === 'Agency Manager' ? 'AGENCY_MANAGER' : 'AGENT'}
            disabled
          >
            <MenuItem value="AGENT">AGENT</MenuItem>
            <MenuItem value="AGENCY_MANAGER">AGENCY_MANAGER</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Action On Submit</InputLabel>
          <Select label="Action On Submit" defaultValue="Approve & Activate">
            <MenuItem value="Save Draft">Save Draft</MenuItem>
            <MenuItem value="Submit for Verification">Submit for Verification</MenuItem>
            <MenuItem value="Approve & Activate">Approve & Activate (Generate Login)</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </>
  );
}
