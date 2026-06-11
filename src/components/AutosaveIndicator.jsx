import { Box, Chip, CircularProgress, Tooltip } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import CloudDoneIcon from '@mui/icons-material/CloudDone';

/**
 * AutosaveIndicator Component
 * 
 * Visual indicator for autosave status
 * 
 * @param {boolean} isSaving - Whether save is in progress
 * @param {Date} lastSaved - Last save timestamp
 * @param {string} error - Error message if save failed
 * @param {string} position - Position of indicator (default: 'fixed')
 */
export default function AutosaveIndicator({ 
  isSaving, 
  lastSaved, 
  error,
  position = 'fixed'
}) {
  const getTimeAgo = (date) => {
    if (!date) return '';
    
    const seconds = Math.floor((new Date() - date) / 1000);
    
    if (seconds < 10) return 'just now';
    if (seconds < 60) return `${seconds}s ago`;
    
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    return date.toLocaleString();
  };

  const getStatus = () => {
    if (error) {
      return {
        icon: <ErrorIcon fontSize="small" />,
        label: 'Save failed',
        color: 'error',
        tooltip: error
      };
    }
    
    if (isSaving) {
      return {
        icon: <CircularProgress size={16} />,
        label: 'Saving...',
        color: 'info',
        tooltip: 'Saving your changes'
      };
    }
    
    if (lastSaved) {
      return {
        icon: <CloudDoneIcon fontSize="small" />,
        label: `Saved ${getTimeAgo(lastSaved)}`,
        color: 'success',
        tooltip: `Last saved at ${lastSaved.toLocaleTimeString()}`
      };
    }
    
    return {
      icon: <SaveIcon fontSize="small" />,
      label: 'Not saved',
      color: 'default',
      tooltip: 'Changes not yet saved'
    };
  };

  const status = getStatus();

  return (
    <Tooltip title={status.tooltip} arrow>
      <Box
        sx={{
          position: position,
          top: position === 'fixed' ? 70 : 'auto',
          right: position === 'fixed' ? 16 : 'auto',
          zIndex: 1000
        }}
      >
        <Chip
          icon={status.icon}
          label={status.label}
          color={status.color}
          size="small"
          sx={{
            boxShadow: position === 'fixed' ? '0 2px 8px rgba(0,0,0,0.15)' : 'none',
            '& .MuiChip-icon': {
              color: 'inherit'
            }
          }}
        />
      </Box>
    </Tooltip>
  );
}
