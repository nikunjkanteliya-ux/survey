import {
  Box, Typography, FormControl, InputLabel, Select, MenuItem, TextField, Alert
} from '@mui/material';

// Map of modules to their corresponding allowed roles
const MODULE_ROLE_MAP = {
  'FI': ['FI Agent', 'Agency Manager', 'QC Reviewer', 'Coordinator'],
  'FCU': ['FCU Agent', 'Agency Manager', 'QC Reviewer', 'Coordinator'],
  'PD': ['PD Agent', 'Agency Manager', 'QC Reviewer', 'Coordinator'],
  'Legal': ['Legal Agent', 'Agency Manager', 'QC Reviewer', 'Coordinator'],
  'Valuation': ['Valuation Agent', 'Agency Manager', 'QC Reviewer', 'Coordinator']
};

export default function EmployeeRoleAccess({ formData, setFormData }) {
  // If no agency is selected, show an alert
  if (!formData.agency) {
    return (
      <Alert severity="warning" sx={{ fontFamily: '"Poppins",sans-serif' }}>
        Please select an agency in Step 1 to configure Role & Access mappings.
      </Alert>
    );
  }

  // Derive allowed roles based on agency's approved modules
  const allowedRoles = new Set();
  formData.modules.forEach(mod => {
    if (MODULE_ROLE_MAP[mod]) {
      MODULE_ROLE_MAP[mod].forEach(role => allowedRoles.add(role));
    }
  });

  const rolesArray = Array.from(allowedRoles);

  const handleRoleChange = (e) => {
    const role = e.target.value;
    let dept = '';
    let visibility = 'Own assigned cases only';

    // Auto-map department and visibility based on role
    if (role.includes('FI')) dept = 'Field Investigation';
    else if (role.includes('FCU')) dept = 'FCU';
    else if (role.includes('PD')) dept = 'PD';
    else if (role.includes('Legal')) dept = 'Legal';
    else if (role.includes('Valuation')) dept = 'Valuation';
    else if (role === 'Agency Manager' || role === 'Coordinator') dept = 'Operations';
    else if (role === 'QC Reviewer') dept = 'QC';

    if (role === 'Agency Manager') visibility = 'Agency cases';
    else if (role === 'QC Reviewer') visibility = 'Submitted cases for QC';
    else if (role === 'Coordinator') visibility = 'Team assignment view';

    setFormData({
      ...formData,
      role: role,
      department: dept,
      caseVisibility: visibility
    });
  };

  return (
    <>
      <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 1 }}>
        Role & Department Mapping
      </Typography>
      <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
        Allowed roles are automatically restricted based on the modules approved for the selected agency.
      </Typography>
      
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <FormControl fullWidth size="small">
          <InputLabel>Employee Role</InputLabel>
          <Select 
            label="Employee Role" 
            value={formData.role} 
            onChange={handleRoleChange}
          >
            {rolesArray.map(role => (
              <MenuItem key={role} value={role}>{role}</MenuItem>
            ))}
          </Select>
        </FormControl>
        
        <TextField 
          fullWidth size="small" label="Department" 
          value={formData.department} 
          disabled
        />

        <FormControl fullWidth size="small">
          <InputLabel>Primary Service Module</InputLabel>
          <Select label="Primary Service Module" defaultValue="">
            {formData.modules.map(mod => (
              <MenuItem key={mod} value={mod}>{mod}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField fullWidth size="small" label="Reporting Manager" />
        <TextField fullWidth size="small" label="Work Location / Branch" />
      </Box>

      <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 3 }}>
        Access & Case Visibility
      </Typography>
      
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <TextField 
          fullWidth size="small" label="Case Visibility" 
          value={formData.caseVisibility} 
          disabled
        />
        <FormControl fullWidth size="small">
          <InputLabel>Assignment Eligibility</InputLabel>
          <Select label="Assignment Eligibility" defaultValue="Auto Assign">
            <MenuItem value="Auto Assign">Auto Assign</MenuItem>
            <MenuItem value="Manual Only">Manual Only</MenuItem>
            <MenuItem value="Not Eligible">Not Eligible</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Can Raise Query</InputLabel>
          <Select label="Can Raise Query" defaultValue="Yes">
            <MenuItem value="Yes">Yes</MenuItem>
            <MenuItem value="No">No</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Can Upload Documents</InputLabel>
          <Select label="Can Upload Documents" defaultValue="Yes">
            <MenuItem value="Yes">Yes</MenuItem>
            <MenuItem value="No">No</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </>
  );
}
