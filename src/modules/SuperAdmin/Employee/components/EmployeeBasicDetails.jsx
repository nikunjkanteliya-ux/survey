import {
  Box, Typography, FormControl, InputLabel, Select, MenuItem, TextField
} from '@mui/material';

export default function EmployeeBasicDetails({ formData, setFormData }) {
  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  return (
    <>
      <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
        Basic & Contact Details
      </Typography>
      
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <TextField 
          fullWidth size="small" label="First Name" 
          value={formData.firstName} onChange={handleChange('firstName')} 
        />
        <TextField 
          fullWidth size="small" label="Last Name" 
          value={formData.lastName} onChange={handleChange('lastName')} 
        />
        <TextField 
          fullWidth size="small" label="Mobile Number" 
          value={formData.mobile} onChange={handleChange('mobile')} 
        />
        <TextField 
          fullWidth size="small" label="Email ID" type="email"
          value={formData.email} onChange={handleChange('email')} 
        />
        <TextField 
          fullWidth size="small" type="date" label="Date of Birth" 
          InputLabelProps={{ shrink: true }} 
        />
        <FormControl fullWidth size="small">
          <InputLabel>Gender</InputLabel>
          <Select label="Gender" defaultValue="">
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Female">Female</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </Select>
        </FormControl>
        <TextField 
          fullWidth size="small" label="Employee Code (Agency level)" 
        />
        <TextField 
          fullWidth size="small" type="date" label="Joining Date" 
          InputLabelProps={{ shrink: true }} 
        />
        <FormControl fullWidth size="small">
          <InputLabel>Employment Type</InputLabel>
          <Select label="Employment Type" defaultValue="">
            <MenuItem value="Full Time">Full Time</MenuItem>
            <MenuItem value="Contract">Contract</MenuItem>
            <MenuItem value="Freelancer">Freelancer</MenuItem>
            <MenuItem value="Field Associate">Field Associate</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </>
  );
}
