import { useMemo } from 'react';
import { Box, Card, CardContent, Typography, LinearProgress, Chip, Stack, Alert } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

/**
 * Enhanced TAT Tracker Component
 * 
 * Displays TAT status with breach indicators and warnings
 * Supports paused state when queries are open
 * 
 * @param {Date} tatDueAt - TAT due date
 * @param {string} status - Case status
 * @param {string} caseId - Case ID
 * @param {boolean} compact - Compact view (default: false)
 * @param {boolean} paused - Whether TAT is paused (e.g., due to open queries)
 */
export default function TATTracker({ tatDueAt, status, caseId, compact = false, paused = false }) {
  const formatTimeRemaining = (hours) => {
    if (hours < 0) {
      const overdue = Math.abs(hours);
      if (overdue < 24) {
        return `${Math.floor(overdue)}h overdue`;
      }
      return `${Math.floor(overdue / 24)}d overdue`;
    }
    
    if (hours < 24) {
      return `${Math.floor(hours)}h remaining`;
    }
    
    return `${Math.floor(hours / 24)}d remaining`;
  };

  const tat = useMemo(() => {
    if (!tatDueAt) return null;
    
    // If paused, don't calculate time remaining
    if (paused) {
      return {
        totalHours: 0,
        totalDays: 0,
        percentage: 0,
        isBreached: false,
        isWarning: false,
        isCritical: false,
        isPaused: true,
        timeRemaining: 'TAT Paused'
      };
    }
    
    const now = new Date();
    const due = new Date(tatDueAt);
    const totalTime = due - now;
    const totalHours = totalTime / (1000 * 60 * 60);
    const totalDays = totalHours / 24;
    
    // Calculate percentage (assuming 48 hours total TAT)
    const assumedTotalHours = 48;
    const elapsedHours = assumedTotalHours - totalHours;
    const percentage = Math.min(100, Math.max(0, (elapsedHours / assumedTotalHours) * 100));
    
    return {
      totalHours,
      totalDays,
      percentage,
      isBreached: totalHours < 0,
      isWarning: totalHours > 0 && totalHours < 6, // Warning if < 6 hours left
      isCritical: totalHours > 0 && totalHours < 2, // Critical if < 2 hours left
      isPaused: false,
      timeRemaining: formatTimeRemaining(totalHours)
    };
  }, [tatDueAt, paused]);

  const getStatusColor = (tat) => {
    if (!tat) return 'default';
    if (tat.isPaused) return 'warning';
    if (tat.isBreached) return 'error';
    if (tat.isCritical) return 'error';
    if (tat.isWarning) return 'warning';
    return 'success';
  };

  const getProgressColor = (tat) => {
    if (!tat) return 'primary';
    if (tat.isPaused) return 'warning';
    if (tat.isBreached) return 'error';
    if (tat.isCritical) return 'error';
    if (tat.isWarning) return 'warning';
    return 'success';
  };

  const getIcon = (tat) => {
    if (!tat) return <AccessTimeIcon fontSize="small" />;
    if (tat.isPaused) return <AccessTimeIcon fontSize="small" />;
    if (tat.isBreached) return <ErrorIcon fontSize="small" />;
    if (tat.isCritical) return <WarningIcon fontSize="small" />;
    if (tat.isWarning) return <WarningIcon fontSize="small" />;
    return <CheckCircleIcon fontSize="small" />;
  };

  if (compact) {
    return (
      <Chip
        icon={getIcon(tat)}
        label={tat?.timeRemaining || 'No TAT'}
        color={getStatusColor(tat)}
        size="small"
        sx={{
          fontWeight: 600,
          animation: tat?.isCritical ? 'pulse 2s infinite' : 'none',
          '@keyframes pulse': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0.7 }
          }
        }}
      />
    );
  }

  return (
    <Card 
      sx={{ 
        borderLeft: `4px solid`,
        borderLeftColor: tat?.isBreached ? 'error.main' : tat?.isWarning ? 'warning.main' : 'success.main'
      }}
    >
      <CardContent>
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="subtitle2" color="text.secondary">
              TAT Status
            </Typography>
            <Chip
              icon={getIcon(tat)}
              label={tat?.timeRemaining || 'No TAT'}
              color={getStatusColor(tat)}
              size="small"
            />
          </Box>

          {tat && (
            <>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    Progress
                  </Typography>
                  <Typography variant="caption" fontWeight={600}>
                    {tat.percentage.toFixed(0)}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={tat.percentage}
                  color={getProgressColor(tat)}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: 'rgba(0,0,0,0.1)'
                  }}
                />
              </Box>

              {tat.isBreached && (
                <Alert severity="error" icon={<ErrorIcon />}>
                  <Typography variant="caption" fontWeight={600}>
                    TAT Breached!
                  </Typography>
                  <Typography variant="caption" display="block">
                    Case {caseId} is overdue by {Math.abs(tat.totalHours).toFixed(1)} hours
                  </Typography>
                </Alert>
              )}

              {tat.isCritical && !tat.isBreached && (
                <Alert severity="error" icon={<WarningIcon />}>
                  <Typography variant="caption" fontWeight={600}>
                    Critical: Less than 2 hours remaining!
                  </Typography>
                </Alert>
              )}

              {tat.isWarning && !tat.isCritical && (
                <Alert severity="warning" icon={<WarningIcon />}>
                  <Typography variant="caption" fontWeight={600}>
                    Warning: Less than 6 hours remaining
                  </Typography>
                </Alert>
              )}

              {tat.isPaused && (
                <Alert severity="warning" icon={<AccessTimeIcon />}>
                  <Typography variant="caption" fontWeight={600}>
                    TAT Paused
                  </Typography>
                  <Typography variant="caption" display="block">
                    TAT is currently paused due to open queries. It will resume once queries are resolved.
                  </Typography>
                </Alert>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">
                  Due Date:
                </Typography>
                <Typography variant="caption" fontWeight={600}>
                  {new Date(tatDueAt).toLocaleString()}
                </Typography>
              </Box>
            </>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
