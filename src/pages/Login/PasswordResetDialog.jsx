import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Alert,
  Box,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  InputAdornment,
  IconButton
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

/**
 * PasswordResetDialog Component
 * 
 * Handles password reset with validation
 * 
 * @param {boolean} open - Dialog open state
 * @param {Function} onClose - Close handler
 * @param {Function} onReset - Password reset handler
 * @param {boolean} isForced - Whether reset is forced (user cannot close)
 * @param {string} userEmail - User's email
 */
export default function PasswordResetDialog({ 
  open, 
  onClose, 
  onReset,
  isForced = false,
  userEmail = ''
}) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const passwordRequirements = [
    { id: 1, text: 'At least 8 characters', test: (pwd) => pwd.length >= 8 },
    { id: 2, text: 'Contains uppercase letter', test: (pwd) => /[A-Z]/.test(pwd) },
    { id: 3, text: 'Contains lowercase letter', test: (pwd) => /[a-z]/.test(pwd) },
    { id: 4, text: 'Contains number', test: (pwd) => /[0-9]/.test(pwd) },
    { id: 5, text: 'Contains special character', test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd) }
  ];

  const getPasswordStrength = (password) => {
    const passedTests = passwordRequirements.filter(req => req.test(password)).length;
    const percentage = (passedTests / passwordRequirements.length) * 100;
    
    if (percentage < 40) return { label: 'Weak', color: 'error', value: percentage };
    if (percentage < 80) return { label: 'Medium', color: 'warning', value: percentage };
    return { label: 'Strong', color: 'success', value: percentage };
  };

  const strength = getPasswordStrength(newPassword);

  const validatePasswords = () => {
    if (!currentPassword && !isForced) {
      setError('Please enter your current password');
      return false;
    }

    if (!newPassword) {
      setError('Please enter a new password');
      return false;
    }

    if (newPassword === currentPassword && !isForced) {
      setError('New password must be different from current password');
      return false;
    }

    const allRequirementsMet = passwordRequirements.every(req => req.test(newPassword));
    if (!allRequirementsMet) {
      setError('Password does not meet all requirements');
      return false;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    return true;
  };

  const handleReset = async () => {
    setError('');
    
    if (!validatePasswords()) return;

    setLoading(true);

    try {
      await onReset({
        currentPassword,
        newPassword,
        email: userEmail
      });
      
      // Reset form
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      
      if (!isForced) {
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={isForced ? null : onClose}
      maxWidth="sm"
      fullWidth
      disableEscapeKeyDown={isForced}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LockIcon color="primary" />
          <Typography variant="h6">
            {isForced ? 'Password Reset Required' : 'Reset Password'}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        {isForced && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            Your password has expired. Please create a new password to continue.
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {!isForced && (
          <TextField
            fullWidth
            type={showCurrentPassword ? 'text' : 'password'}
            label="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: '#999' }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    edge="end"
                    size="small"
                  >
                    {showCurrentPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        )}

        <TextField
          fullWidth
          type={showNewPassword ? 'text' : 'password'}
          label="New Password"
          value={newPassword}
          onChange={(e) => {
            setNewPassword(e.target.value);
            setError('');
          }}
          sx={{ mb: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon sx={{ color: '#999' }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  edge="end"
                  size="small"
                >
                  {showNewPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />

        {newPassword && (
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Password strength:
              </Typography>
              <Typography variant="caption" color={`${strength.color}.main`} fontWeight={600}>
                {strength.label}
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={strength.value}
              color={strength.color}
              sx={{ height: 6, borderRadius: 3 }}
            />
          </Box>
        )}

        <TextField
          fullWidth
          type={showConfirmPassword ? 'text' : 'password'}
          label="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setError('');
          }}
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon sx={{ color: '#999' }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  edge="end"
                  size="small"
                >
                  {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />

        <Typography variant="subtitle2" gutterBottom>
          Password Requirements:
        </Typography>
        <List dense>
          {passwordRequirements.map(req => {
            const isMet = req.test(newPassword);
            return (
              <ListItem key={req.id} sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 32 }}>
                  {isMet ? (
                    <CheckCircleIcon color="success" fontSize="small" />
                  ) : (
                    <CancelIcon color="disabled" fontSize="small" />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={req.text}
                  primaryTypographyProps={{
                    variant: 'body2',
                    color: isMet ? 'success.main' : 'text.secondary'
                  }}
                />
              </ListItem>
            );
          })}
        </List>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        {!isForced && (
          <Button onClick={onClose} disabled={loading}>
            Cancel
          </Button>
        )}
        <Button
          onClick={handleReset}
          variant="contained"
          disabled={loading}
          sx={{ minWidth: 120 }}
        >
          {loading ? 'Resetting...' : 'Reset Password'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
