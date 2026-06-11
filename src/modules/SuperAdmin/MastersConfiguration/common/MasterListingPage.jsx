import { Box } from '@mui/material';
import SuperAdminPageHeader from '../../components/SuperAdminPageHeader';

export default function MasterListingPage({ title, subtitle, icon, breadcrumbs, children }) {
  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 5 }}>
      <SuperAdminPageHeader
        title={title}
        subtitle={subtitle}
        icon={icon}
        breadcrumbs={breadcrumbs}
      />
      <Box sx={{ mx: 3, mt: 2, bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
        {children}
      </Box>
    </Box>
  );
}
