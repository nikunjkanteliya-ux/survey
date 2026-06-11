import { Box, Typography, FormControl, InputLabel, Select, MenuItem, Alert } from '@mui/material';

export default function EmployeeVerification({ formData }) {
  return (
    <>
      <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 1 }}>
        Verification & KYC
      </Typography>
      <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
        Ensure all required checks are verified before activating the employee.
      </Typography>

      <Alert severity="info" sx={{ mb: 4, fontFamily: '"Poppins",sans-serif', alignItems: 'center' }}>
        Employee will remain in <b>Verification Pending</b> status until all mandatory checks are passed.
      </Alert>
      
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <FormControl fullWidth size="small">
          <InputLabel>Identity (PAN) Verification</InputLabel>
          <Select label="Identity (PAN) Verification" defaultValue="Pending">
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Verified">Verified</MenuItem>
            <MenuItem value="Failed">Failed</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Aadhaar / KYC Verification</InputLabel>
          <Select label="Aadhaar / KYC Verification" defaultValue="Pending">
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Verified">Verified</MenuItem>
            <MenuItem value="Failed">Failed</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Mobile Verification</InputLabel>
          <Select label="Mobile Verification" defaultValue="Pending">
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Verified">Verified</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Email Verification</InputLabel>
          <Select label="Email Verification" defaultValue="Pending">
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Verified">Verified</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Background / Police Check</InputLabel>
          <Select label="Background / Police Check" defaultValue="Pending">
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Clear">Clear</MenuItem>
            <MenuItem value="Needs Review">Needs Review</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Agency Authorization Check</InputLabel>
          <Select label="Agency Authorization Check" defaultValue="Pending">
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Verified">Verified</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </>
  );
}
