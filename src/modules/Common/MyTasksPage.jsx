import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, CircularProgress } from '@mui/material';
import { getUserRole } from '../../los/rbac';

export default function MyTasksPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const roleKey = getUserRole();

    // Strategy based redirection
    if (roleKey === 'FI_AGENT' || roleKey === 'FCU_AGENT' || roleKey === 'PD_USER' || roleKey === 'AGENT') {
      navigate('/agent/tasks', { replace: true });
    } else {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '50vh' }}>
      <CircularProgress size={40} thickness={4} />
      <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
        Loading your tasks...
      </Typography>
    </Box>
  );
}
