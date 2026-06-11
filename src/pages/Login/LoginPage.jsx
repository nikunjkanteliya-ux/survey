import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  InputAdornment,
  IconButton,
  Divider,
  Stack,
  Fade,
  CircularProgress,
  Chip,
  Paper
} from '@mui/material';
import {
  Person,
  Lock,
  Visibility,
  VisibilityOff,
  Fingerprint,
  WarningAmber,
  VerifiedUser,
  AssignmentTurnedIn,
  AccountTree,
  CheckCircle,
  SupervisorAccount,
  Groups,
  SwapHoriz,
  QuestionAnswer,
  AttachFile,
  Description,
  FactCheck,
  Timer,
  Payments,
  ReceiptLong,
  History,
  PlayCircle,
  OpenInNew,
  Security,
  TrackChanges,
  Gavel
} from '@mui/icons-material';
import { Stakeholders, StakeholderLabels } from '../../los/stakeholders';

const ROLES = [
  { value: 'SUPER_ADMIN', label: 'Super Admin', placeholder: 'superadmin' },
  // { value: 'COE', label: 'Bank Admin / COE', placeholder: 'coe1' },
  { value: 'BANK_MANAGER', label: 'Bank Manager', placeholder: 'bankmanager' },
  { value: 'AGENCY_MANAGER', label: 'Agency Manager', placeholder: 'manager' },
  { value: 'AGENT', label: 'Agent', placeholder: 'agent' }
];

const CAROUSEL_CARDS = [
  {
    title: 'Case Lifecycle',
    description: 'Track every case from bank trigger to agency assignment, field verification, QC and approval.',
    tags: ['Cases', 'Assignment', 'Approval'],
    icons: [<AssignmentTurnedIn key="1" />, <AccountTree key="2" />, <CheckCircle key="3" />]
  },
  {
    title: 'Agency Manager Control',
    description: 'Manage assigned cases, allocate agents, handle reassignments and monitor overdue work.',
    tags: ['All Cases', 'Agents', 'Reassign'],
    icons: [<SupervisorAccount key="1" />, <Groups key="2" />, <SwapHoriz key="3" />]
  },
  {
    title: 'Queries with Files',
    description: 'Resolve case-level queries with conversation history, document icons, file previews and escalation tracking.',
    tags: ['Queries', 'Files', 'Escalation'],
    icons: [<QuestionAnswer key="1" />, <AttachFile key="2" />, <Description key="3" />]
  },
  {
    title: 'QC and SLA Monitoring',
    description: 'Identify overdue cases, QC failures, rework reasons and SLA risks before they affect business.',
    tags: ['QC', 'SLA', 'Risk'],
    icons: [<FactCheck key="1" />, <Timer key="2" />, <WarningAmber key="3" />]
  },
  {
    title: 'Payout and Audit Trail',
    description: 'Connect approved work with payout eligibility, deductions, penalties, invoices and full audit history.',
    tags: ['Payout', 'Invoice', 'Audit'],
    icons: [<Payments key="1" />, <ReceiptLong key="2" />, <History key="3" />]
  }
];

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [biometricState, setBiometricState] = useState('DEFAULT');
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    arrows: false,
    beforeChange: (current, next) => setCurrentSlide(next),
  };

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setRole(selectedRole);
    setError('');

    // Auto-fill credentials
    if (selectedRole === 'SUPER_ADMIN') {
      setUserId('superadmin');
      setPassword('12345');
    } else if (selectedRole === 'BANK_MANAGER') {
      setUserId('bankmanager');
      setPassword('12345');
    } else if (selectedRole === 'AGENCY_MANAGER') {
      setUserId('manager');
      setPassword('12345');
    } else if (selectedRole === 'AGENT') {
      setUserId('agent');
      setPassword('12345');
    }
  };

  const getPlaceholder = () => {
    const selected = ROLES.find(r => r.value === role);
    return selected ? selected.placeholder : 'Enter User ID';
  };

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    if (!role) return setError('Please select a User Type.');
    if (!userId) return setError('User ID is required.');
    if (!password) return setError('Password is required.');

    setLoading(true);
    setError('');

    setTimeout(() => {
      let stakeholder = '';
      let roleKey = role;
      let targetRoute = '';

      if (role === 'SUPER_ADMIN') { stakeholder = Stakeholders.SUPER_ADMIN; targetRoute = '/super-admin/dashboard'; }
      if (role === 'COE') { stakeholder = Stakeholders.BANK_ADMIN; targetRoute = '/bank-admin/dashboard'; }
      if (role === 'BANK_MANAGER') { stakeholder = Stakeholders.BANK_MANAGER; roleKey = 'CREDIT_MANAGER'; targetRoute = '/credit-manager/dashboard'; }
      if (role === 'AGENCY_MANAGER') { stakeholder = Stakeholders.AGENCY_MANAGER; roleKey = 'FI_MANAGER'; targetRoute = '/fi/manager'; }
      if (role === 'AGENT') { 
        stakeholder = Stakeholders.AGENT; 
        if (userId.toLowerCase().includes('fcu')) {
          targetRoute = '/fcu/tasks';
          roleKey = 'FCU_AGENT';
        } else if (userId.toLowerCase().includes('pd')) {
          targetRoute = '/pd/tasks';
          roleKey = 'PD_USER';
        } else {
          targetRoute = '/fi/dashboard';
          roleKey = 'FI_AGENT';
        }
      }

      const user = {
        email: `${userId}@kalolytic.com`,
        stakeholder,
        roleKey,
        name: userId,
        loginId: userId,
        agentId: stakeholder === Stakeholders.AGENT ? 'AGENT_001' : null
      };

      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('isAuthenticated', 'true');
      navigate(targetRoute);
    }, 1000);
  };

  const handleBiometric = () => {
    if (!role && !userId) {
      setError('Biometric login requires User Type and ID first.');
      return;
    }
    setError('');
    setBiometricState('SCANNING');
    setTimeout(() => {
      if (userId === 'admin' || userId === 'superadmin1') {
        setBiometricState('SUCCESS');
        setTimeout(() => handleLogin(), 500);
      } else {
        setBiometricState('FAILED');
        setError('Biometric login is not enabled for this user device.');
      }
    }, 2000);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '4fr 6fr' }, bgcolor: '#f8fafc' }}>
        
        {/* Left Side: Login Form (40%) */}
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', p: { xs: 4, md: 8 }, bgcolor: '#ffffff', borderRight: '1px solid #e2e8f0', zIndex: 10, boxShadow: '4px 0 24px rgba(0,0,0,0.02)' }}>
          <Box sx={{ maxWidth: 380, width: '100%', mx: 'auto' }}>
            
            {/* Logo Area */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 5 }}>
              <Box sx={{ height: 40, display: 'flex', alignItems: 'center' }}>
                <img src="/static/logos/kalolyticLogo.svg" alt="Kalolytic Logo" style={{ height: '100%', width: 'auto', objectFit: 'contain' }} />
              </Box>
            </Box>

            {/* Welcome Text */}
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a', mb: 1, fontFamily: '"Poppins", sans-serif' }}>
              Welcome back
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', mb: 1, fontSize: '1.1rem', fontFamily: '"Poppins", sans-serif' }}>
              Sign in to Kalolytic Solution
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', mb: 4, lineHeight: 1.5 }}>
              Secure access for LOS operations, verification and approval workflows.
            </Typography>

            <form onSubmit={handleLogin}>
              <Stack spacing={2}>
                
                {/* Role Dropdown */}
                <TextField select label="Select User Type" value={role} onChange={handleRoleChange} fullWidth size="small" sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}>
                  {ROLES.map((r) => (
                    <MenuItem key={r.value} value={r.value} sx={{ fontFamily: '"Poppins", sans-serif', fontSize: '14px' }}>
                      {r.label}
                    </MenuItem>
                  ))}
                </TextField>

                {/* User ID */}
                <TextField 
                  label="User ID" 
                  value={userId} 
                  onChange={(e) => { setUserId(e.target.value); setError(''); }} 
                  fullWidth 
                  size="small"
                  placeholder={getPlaceholder()}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><Person sx={{ color: '#94a3b8', fontSize: 20 }} /></InputAdornment>,
                    sx: { borderRadius: '8px' }
                  }}
                />

                {/* Password */}
                <TextField 
                  label="Password" 
                  type={showPassword ? 'text' : 'password'}
                  value={password} 
                  onChange={(e) => { setPassword(e.target.value); setError(''); }} 
                  fullWidth 
                  size="small"
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><Lock sx={{ color: '#94a3b8', fontSize: 20 }} /></InputAdornment>,
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: '#94a3b8' }}>
                          {showPassword ? <VisibilityOff sx={{ fontSize: 20 }}/> : <Visibility sx={{ fontSize: 20 }}/>}
                        </IconButton>
                      </InputAdornment>
                    ),
                    sx: { borderRadius: '8px' }
                  }}
                />

                {error && (
                  <Fade in={!!error}>
                    <Typography variant="caption" sx={{ color: '#d97706', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <WarningAmber sx={{ fontSize: 16 }} /> {error}
                    </Typography>
                  </Fade>
                )}

                {/* Actions Row */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
                  <Typography variant="body2" sx={{ color: '#64748b', cursor: 'pointer', fontSize: '13px', '&:hover': { color: '#0d4689' } }}>Remember me</Typography>
                  <Typography variant="body2" sx={{ color: '#1976d2', fontWeight: 600, cursor: 'pointer', fontSize: '13px', '&:hover': { textDecoration: 'underline' } }}>Forgot password?</Typography>
                </Box>

                {/* Login Button */}
                <Button 
                  type="submit" 
                  variant="contained" 
                  disabled={loading || biometricState === 'SCANNING'}
                  fullWidth 
                  sx={{ 
                    bgcolor: '#0d4689', 
                    color: '#fff', 
                    py: 1.2, 
                    mt: 1,
                    borderRadius: '8px', 
                    fontWeight: 600, 
                    fontSize: '14px',
                    textTransform: 'none',
                    boxShadow: 'none',
                    '&:hover': { bgcolor: '#0a3669', boxShadow: '0 4px 12px rgba(13, 70, 137, 0.2)' }
                  }}
                >
                  {loading ? <CircularProgress size={24} sx={{ color: '#fff' }} /> : 'Sign In'}
                </Button>

                {/* Biometric Divider */}
                <Divider sx={{ '&::before, &::after': { borderColor: '#e2e8f0' }, color: '#94a3b8', fontSize: '12px', fontWeight: 600, my: 1 }}>OR</Divider>

                {/* Biometric Button */}
                <Button 
                  variant="outlined" 
                  onClick={handleBiometric}
                  disabled={loading || biometricState === 'SCANNING'}
                  fullWidth 
                  startIcon={<Fingerprint sx={{ color: biometricState === 'FAILED' ? '#ef4444' : biometricState === 'SUCCESS' ? '#059669' : '#1976d2' }} />}
                  sx={{ 
                    py: 1, 
                    borderRadius: '8px', 
                    fontWeight: 600, 
                    textTransform: 'none',
                    borderColor: biometricState === 'FAILED' ? '#ef4444' : biometricState === 'SUCCESS' ? '#059669' : '#cbd5e1',
                    color: biometricState === 'FAILED' ? '#ef4444' : biometricState === 'SUCCESS' ? '#059669' : '#334155',
                    bgcolor: biometricState === 'SCANNING' ? '#f8fafc' : 'transparent',
                    '&:hover': { bgcolor: '#f8fafc', borderColor: '#94a3b8' }
                  }}
                >
                  {biometricState === 'DEFAULT' && 'Biometric Login'}
                  {biometricState === 'SCANNING' && 'Verifying...'}
                  {biometricState === 'SUCCESS' && 'Verified'}
                  {biometricState === 'FAILED' && 'Failed'}
                </Button>

              </Stack>
            </form>
            
            {/* Security Note */}
            <Box sx={{ mt: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, color: '#64748b' }}>
              <Security sx={{ fontSize: 16, color: '#64748b' }} />
              <Typography variant="caption" fontWeight={500}>End-to-end encrypted session</Typography>
            </Box>

          </Box>
        </Box>

        {/* Right Side: Product Story Carousel (60%) */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', bgcolor: '#f0f9ff', position: 'relative', overflow: 'hidden', p: 6, pb: 4 }}>
          
          {/* Header */}
          <Box sx={{ mb: 6, zIndex: 2 }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: '#0284c7', letterSpacing: 1, display: 'block', mb: 1 }}>
              Kalolytic LOS Intelligence
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0f172a', fontFamily: '"Poppins", sans-serif', mb: 2, lineHeight: 1.2, fontSize: '2.5rem' }}>
              Explore what your workspace can do
            </Typography>
            <Typography variant="subtitle1" sx={{ color: '#475569', fontWeight: 500, maxWidth: '80%', lineHeight: 1.5 }}>
              Role-based case, query, QC, payout and audit workflows for modern lending operations.
            </Typography>
          </Box>

          {/* Carousel */}
          <Box 
            sx={{ flex: 1, display: 'flex', alignItems: 'center', position: 'relative', width: '100%', overflow: 'hidden' }} 
          >
            <Box sx={{ width: '100%' }}>
              <Slider ref={sliderRef} {...sliderSettings}>
                {CAROUSEL_CARDS.map((card, i) => (
                  <Box key={i} sx={{ outline: 'none', pr: 3, boxSizing: 'border-box' }}>
                    <Paper elevation={0} sx={{
                  minWidth: 292,
                  width: 292,
                  height: 380,
                  borderRadius: '12px',
                  bgcolor: '#ffffff',
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                  transition: 'box-shadow 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 14px 40px rgba(0,0,0,0.06)'
                  }
                }}>
                  {/* Top Icons */}
                  <Stack direction="row" spacing={1.5} sx={{ mb: 3 }}>
                    {card.icons.map((icon, idx) => (
                      <Box key={idx} sx={{ width: 40, height: 40, borderRadius: '8px', bgcolor: '#f0f9ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284c7' }}>
                        {React.cloneElement(icon, { sx: { fontSize: 20 } })}
                      </Box>
                    ))}
                  </Stack>

                  {/* Title & Desc */}
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1, fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem' }}>
                    {card.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 3, flex: 1, lineHeight: 1.6 }}>
                    {card.description}
                  </Typography>

                  {/* Tags */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                    {card.tags.map(tag => (
                      <Chip key={tag} label={tag} size="small" sx={{ bgcolor: '#f8fafc', color: '#475569', fontWeight: 600, fontSize: '12px', border: '1px solid #e2e8f0' }} />
                    ))}
                  </Box>

                  {/* Know More Button */}
                  <Button 
                    variant="text" 
                    endIcon={<OpenInNew sx={{ fontSize: 18 }} />} 
                    startIcon={<PlayCircle />}
                    // href="https://www.youtube.com/@kalolytic" 
                    target="_blank"
                    sx={{ 
                      justifyContent: 'flex-start', 
                      px: 0, 
                      color: '#0284c7', 
                      fontWeight: 700, 
                      textTransform: 'none',
                      '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' }
                    }}
                  >
                    Know More
                  </Button>
                </Paper>
                  </Box>
              ))}
              </Slider>
            </Box>
          </Box>

          {/* Dots and Bottom Strip */}
          <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', zIndex: 2 }}>
            
            {/* Carousel Dots */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              {CAROUSEL_CARDS.map((_, i) => (
                <Box 
                  key={i} 
                  onClick={() => sliderRef.current?.slickGoTo(i)}
                  sx={{ 
                    width: currentSlide === i ? 24 : 8, 
                    height: 8, 
                    borderRadius: 4, 
                    bgcolor: currentSlide === i ? '#0284c7' : '#cbd5e1', 
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': { bgcolor: currentSlide === i ? '#0284c7' : '#94a3b8' }
                  }} 
                />
              ))}
            </Box>

            {/* Bottom Strip Features */}
            <Box sx={{ display: 'flex', gap: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <VerifiedUser sx={{ color: '#059669', fontSize: 18 }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#475569' }}>Role-based Access</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TrackChanges sx={{ color: '#0284c7', fontSize: 18 }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#475569' }}>Real-time Tracking</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Gavel sx={{ color: '#d97706', fontSize: 18 }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#475569' }}>Audit Ready</Typography>
              </Box>
            </Box>
            
          </Box>

        </Box>
    </Box>
  );
}
