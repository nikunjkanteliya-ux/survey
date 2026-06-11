import { Box, Typography, Stack, Badge } from '@mui/material';

export default function PageHeader({ module, moduleHref, title, subtitle, icon, badge, actions, tabs, onClose }) {
    return (
        <Box sx={{ bgcolor: 'white', borderBottom: '1px solid #e2e8f0' }}>
            <Box sx={{ px: 4, py: 3 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Stack direction="row" alignItems="flex-start" spacing={2}>
                        {icon && (
                            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: '#0d468910', color: '#0d4689', display: 'flex' }}>
                                {icon}
                            </Box>
                        )}
                        <Box>
                            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 0.5 }}>
                                <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', color: '#1e293b', fontFamily: '"Poppins", sans-serif' }}>
                                    {title}
                                </Typography>
                                {badge && (
                                    <Badge badgeContent={badge} sx={{ '& .MuiBadge-badge': { bgcolor: '#eef2ff', color: '#4f46e5', fontWeight: 700, fontSize: '0.7rem', px: 1, py: 1.5, borderRadius: 1 } }} />
                                )}
                            </Stack>
                            <Typography sx={{ color: '#64748b', fontSize: '0.85rem', fontFamily: '"Poppins", sans-serif' }}>
                                {subtitle}
                            </Typography>
                        </Box>
                    </Stack>
                    <Stack direction="row" spacing={2} alignItems="center">
                        {actions}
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
                </Stack>
            </Box>
            {tabs}
        </Box>
    );
}
