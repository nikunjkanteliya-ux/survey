import React from 'react';
import {
  Box,
  Stack,
  Paper,
  Typography
} from '@mui/material';
import PageHeader from '../../modules/Bank/_shared/components/PageHeader';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Use the primary blue brand color across the app instead of the cyan from the reference
const palette = {
  pageBg: '#f5f7fa',
  textDark: '#0f172a',
  textMuted: '#64748b',
  border: '#e2e8f0',
  cardBorder: '#e2e8f0', // using a lighter border for cards instead of strong cyan
  primary: '#0d4689',
  primaryLight: '#eef2f6',
  primaryHover: '#0a366c',
  white: '#ffffff'
};

// ---------- DETAIL ITEM ----------
export const DetailItem = ({ icon: IconComp, label, value }) => (
  <Stack direction="row" spacing={2} alignItems="center">
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center',
      justifyContent: 'center',
      color: '#6b7280',
      minWidth: 26,
      height: 26
    }}>
      <IconComp sx={{ fontSize: 26 }} />
    </Box>
    <Box sx={{ flex: 1 }}>
      <Typography
        sx={{
          fontSize: 13,
          color: '#9ca3af',
          fontFamily: '"Poppins", sans-serif',
          mb: 0.5,
          lineHeight: 1.4
        }}
      >
        {label}
      </Typography>
      <Typography
        sx={{
          fontSize: 15,
          color: '#111827',
          fontWeight: 700,
          fontFamily: '"Poppins", sans-serif',
          lineHeight: 1.4
        }}
      >
        {value || '-'}
      </Typography>
    </Box>
  </Stack>
);

// ---------- SECTION CARD ----------
export const SectionCard = ({ title, children, action, sx }) => (
  <Paper
    elevation={0}
    sx={{
      position: 'relative',
      mt: 4,
      p: 4,
      pt: 5,
      borderRadius: '16px',
      border: `1px solid ${palette.cardBorder}`,
      bgcolor: palette.white,
      boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
      ...sx
    }}
  >
    <Box
      sx={{
        position: 'absolute',
        top: -18,
        left: 24,
        px: 3,
        py: 1,
        borderRadius: '999px',
        backgroundColor: palette.primary,
        color: '#ffffff',
        fontFamily: '"Poppins", sans-serif',
        fontSize: 13,
        fontWeight: 600,
        boxShadow: `0 8px 22px rgba(13, 70, 137, 0.35)`
      }}
    >
      {title}
    </Box>

    {action && (
      <Box
        sx={{
          position: 'absolute',
          top: 14,
          right: 18
        }}
      >
        {action}
      </Box>
    )}

    {children}
  </Paper>
);

// ---------- HEADER COMPONENT ----------
import SuperAdminPageHeader from '../../modules/SuperAdmin/components/SuperAdminPageHeader';

export const ViewDetailsHeader = ({ title, breadcrumbs, statusLabel, statusColor, onClose, extraChips = [], extraActions = null, tabs = null, tabsConfig = null, activeTab = 0, onTabChange = null }) => {
  return (
    <Box sx={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <SuperAdminPageHeader
        title={title}
        subtitle={
          <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
            {statusLabel && (
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 1,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  bgcolor: statusColor?.bg || palette.primaryLight,
                  color: statusColor?.color || palette.primary,
                  fontFamily: '"Poppins", sans-serif'
                }}
              >
                {statusLabel}
              </Box>
            )}
            {extraChips.map((chip, i) => (
              <Box
                key={i}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 1,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  bgcolor: chip.bg || '#f1f5f9',
                  color: chip.color || '#64748b',
                  fontFamily: '"Poppins", sans-serif'
                }}
              >
                {chip.label}
              </Box>
            ))}
          </Stack>
        }
        breadcrumbs={Array.isArray(breadcrumbs) ? breadcrumbs : (typeof breadcrumbs === 'string' ? [{label: breadcrumbs}] : [])}
        actions={
          <Stack direction="row" spacing={2} alignItems="center">
            {extraActions}
            {onClose && (
              <Box
                component="button"
                onClick={onClose}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: '1px solid #e2e8f0',
                  bgcolor: '#f8fafc',
                  color: '#64748b',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: '#eef2f6',
                    color: '#0d4689',
                    borderColor: '#0d4689'
                  }
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </Box>
            )}
          </Stack>
        }
        tabs={tabs}
        tabsConfig={tabsConfig}
        activeTab={activeTab}
        onTabChange={onTabChange}
      />
    </Box>
  );
};

// ---------- TRAIL STEP ----------
export function TrailStep({ label, by, on, note, done, last }) {
  return (
    <Box sx={{ display: 'flex', gap: 2 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ width: 26, height: 26, borderRadius: '50%', bgcolor: done ? palette.primary : '#f1f5f9', border: `2px solid ${done ? palette.primary : palette.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {done ? <CheckCircleIcon sx={{ fontSize: 13, color: '#fff' }} /> : <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#cbd5e1' }} />}
        </Box>
        {!last && <Box sx={{ width: 2, height: 28, bgcolor: palette.border, mt: 0.5, mb: 0.5 }} />}
      </Box>
      <Box sx={{ pb: last ? 0 : 2 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, color: done ? '#1e293b' : '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>{label}</Typography>
        {(by || on) && <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{[by, on].filter(Boolean).join(' · ')}</Typography>}
        {note && <Typography sx={{ fontSize: 11, color: '#94a3b8', fontStyle: 'italic', fontFamily: '"Poppins",sans-serif', mt: 0.25 }}>{note}</Typography>}
      </Box>
    </Box>
  );
}

