import React, { useState } from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import {
    Box, Chip, Stack, Typography, Drawer, IconButton, useTheme, useMediaQuery, Tooltip
} from '@mui/material';
import SuperAdminPageHeader from '../modules/SuperAdmin/components/SuperAdminPageHeader';

const P = '#0d4689';
const P08 = `${P}08`;
const P12 = `${P}12`;
const P20 = `${P}20`;
const SUCCESS = '#059669';
const BORDER = '#e2e8f0';
const MUTED = '#64748b';
const DARK = '#1e293b';
const BG = '#f8fafc';
const WHITE = '#ffffff';

function VerticalStepper({ steps, current, onStepClick }) {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            {steps.map((s, i) => {
                const Icon = s.icon;
                const done = i < current;
                const active = i === current;
                const clr = done ? SUCCESS : active ? P : '#cbd5e1';
                return (
                    <Box key={i} sx={{ display: 'flex', flexDirection: 'column' }}>
                        {/* row */}
                        <Box 
                            onClick={() => onStepClick && onStepClick(i)}
                            sx={{
                                display: 'flex', alignItems: 'flex-start', gap: 1.5,
                                py: 1.25, px: 1, borderRadius: '10px',
                                bgcolor: active ? P08 : 'transparent',
                                transition: 'background 0.2s',
                                cursor: onStepClick ? 'pointer' : 'default',
                                '&:hover': {
                                    bgcolor: onStepClick && !active ? 'rgba(0,0,0,0.02)' : active ? P08 : 'transparent'
                                }
                            }}>
                            {/* circle + connector container */}
                            <Box sx={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <Box sx={{
                                    width: 32, height: 32, borderRadius: '50%',
                                    bgcolor: done ? SUCCESS : active ? P : WHITE,
                                    border: `2px solid ${clr}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    boxShadow: active ? `0 0 0 3px ${P20}` : 'none',
                                    transition: 'all 0.25s',
                                }}>
                                    {done
                                        ? <CheckCircleIcon sx={{ fontSize: 15, color: WHITE }} />
                                        : <Icon sx={{ fontSize: 14, color: active ? WHITE : '#94a3b8' }} />
                                    }
                                </Box>
                            </Box>
                            {/* label */}
                            <Box sx={{ pt: 0.3, minWidth: 0 }}>
                                <Typography sx={{
                                    fontFamily: '"Poppins", sans-serif',
                                    fontSize: 12, fontWeight: active ? 700 : 500,
                                    color: done ? SUCCESS : active ? P : '#94a3b8',
                                    lineHeight: 1.3,
                                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                                }}>
                                    {s.label}
                                </Typography>
                                {s.sub && (
                                    <Typography sx={{
                                        fontFamily: '"Poppins", sans-serif',
                                        fontSize: 9.5, color: MUTED, mt: 0.1,
                                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                                    }}>
                                        {s.sub}
                                    </Typography>
                                )}
                            </Box>
                        </Box>

                        {/* connector line */}
                        {i < steps.length - 1 && (
                            <Box sx={{
                                ml: '24px', width: 2, height: 14,
                                bgcolor: i < current ? SUCCESS : BORDER,
                                borderRadius: 2, transition: 'background 0.25s',
                            }} />
                        )}
                    </Box>
                );
            })}
        </Box>
    );
}

export default function WizardLayout({
    steps = [],
    currentStep = 0,
    title = '',
    formType = '',
    summaryItems = [],
    completionPct = 0,
    children,
    footer,
    successNode,
    onRaiseQuery,
}) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [drawerOpen, setDrawerOpen] = useState(false);

    const logoIcon = (
        <Box
            component="img"
            src="/static/logos/kalolyticLogo.svg"
            alt="Kalolytics"
            sx={{ height: 30, objectFit: 'contain', display: 'block' }}
            onError={(e) => {
                e.target.style.display = 'none';
            }}
        />
    );

    const headerActions = (
        <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title="Close">
                <IconButton onClick={() => window.close()} sx={{ color: '#e11d48', bgcolor: '#e11d4812', '&:hover': { bgcolor: '#e11d4824' }, width: { xs: 32, sm: 40 }, height: { xs: 32, sm: 40 } }}>
                    <CloseIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
                </IconButton>
            </Tooltip>
            {onRaiseQuery && (
                <Tooltip title="Raise Query">
                    <IconButton onClick={onRaiseQuery} sx={{ color: '#0d4689', bgcolor: '#0d468912', '&:hover': { bgcolor: '#0d468924' }, width: { xs: 32, sm: 40 }, height: { xs: 32, sm: 40 } }}>
                        <QuestionAnswerIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
                    </IconButton>
                </Tooltip>
            )}
            {isMobile && (
                <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: P, width: 32, height: 32 }}>
                    <MenuIcon sx={{ fontSize: 20 }} />
                </IconButton>
            )}
        </Stack>
    );

    if (successNode) {
        return (
            <Box sx={{
                height: '100vh', bgcolor: BG,
                display: 'flex', flexDirection: 'column',
                fontFamily: '"Poppins", sans-serif',
                overflow: 'hidden',
            }}>
                <SuperAdminPageHeader 
                    title={title} 
                    subtitle={formType}
                    icon={logoIcon}
                />
                <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 4, overflowY: 'auto' }}>
                    {successNode}
                </Box>
            </Box>
        );
    }

    const sidebarContent = (
        <Box sx={{
            width: 256,
            height: '100%',
            bgcolor: WHITE,
            borderRight: isMobile ? 'none' : `1px solid ${BORDER}`,
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            p: 2,
            pt: 2.5,
            gap: 0,
        }}>
            {isMobile && (
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                    <IconButton onClick={() => setDrawerOpen(false)} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>
            )}
            <Typography sx={{
                fontFamily: '"Poppins", sans-serif',
                fontSize: 9.5, fontWeight: 700,
                color: MUTED, textTransform: 'uppercase', letterSpacing: 0.8,
                mb: 1.5,
            }}>
                Form Steps
            </Typography>

            <VerticalStepper steps={steps} current={currentStep} onStepClick={isMobile ? () => setDrawerOpen(false) : undefined} />

            <Box sx={{ mt: 2, pt: 1.5, borderTop: `1px solid ${BORDER}` }}>
                <Typography sx={{
                    fontFamily: '"Poppins", sans-serif',
                    fontSize: 10, color: MUTED,
                }}>
                    Step <strong style={{ color: P }}>{currentStep + 1}</strong> of {steps.length}
                </Typography>
            </Box>
        </Box>
    );

    return (
        <Box sx={{
            height: '100vh',
            overflow: 'hidden',
            bgcolor: BG,
            display: 'flex',
            flexDirection: 'column',
            fontFamily: '"Poppins", sans-serif',
        }}>
            <SuperAdminPageHeader 
                title={title} 
                subtitle={formType}
                icon={logoIcon}
                actions={headerActions}
            />

            <Box sx={{ flex: 1, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, overflow: 'hidden', minHeight: 0 }}>
                {/* Desktop Sidebar */}
                {!isMobile && sidebarContent}

                {/* Mobile Sidebar Drawer */}
                <Drawer
                    anchor="left"
                    open={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                    PaperProps={{ sx: { width: 256 } }}
                >
                    {sidebarContent}
                </Drawer>

                <Box sx={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    minWidth: 0,
                    overflowY: 'auto',
                }}>
                    <Box sx={{ flex: 1, px: { xs: 2, md: 4 }, py: { xs: 2.5, md: 3.5 }, overflowY: 'auto', minHeight: 0 }}>
                        <Box sx={{ mb: { xs: 2, md: 3 } }}>
                            <Stack direction="row" alignItems="center" justifyContent="space-between" mb={0.3}>
                                <Typography sx={{
                                    fontFamily: '"Poppins", sans-serif',
                                    fontWeight: 800, fontSize: { xs: 15, md: 16 },
                                    color: DARK,
                                }}>
                                    {steps[currentStep]?.label}
                                </Typography>
                                {isMobile && (
                                    <Typography sx={{
                                        fontFamily: '"Poppins", sans-serif',
                                        fontSize: 12, color: MUTED, fontWeight: 600
                                    }}>
                                        {currentStep + 1} / {steps.length}
                                    </Typography>
                                )}
                            </Stack>
                            {steps[currentStep]?.sub && (
                                <Typography sx={{
                                    fontFamily: '"Poppins", sans-serif',
                                    fontSize: 12, color: MUTED,
                                }}>
                                    {steps[currentStep].sub}
                                </Typography>
                            )}
                            <Box sx={{ mt: 1.5, height: 2, width: 40, borderRadius: 1, bgcolor: P }} />
                        </Box>

                        {children}
                    </Box>

                    {footer && (
                        <Box sx={{
                            position: 'sticky', bottom: 0, zIndex: 10,
                            bgcolor: WHITE,
                            borderTop: `1px solid ${BORDER}`,
                            px: { xs: 2, md: 4 }, py: { xs: 1.5, md: 2 },
                            boxShadow: '0 -2px 8px rgba(0,0,0,0.04)',
                            flexShrink: 0,
                            display: 'flex',
                            flexDirection: { xs: 'column-reverse', sm: 'row' },
                            gap: { xs: 2, sm: 0 },
                            alignItems: { xs: 'stretch', sm: 'center' },
                            justifyContent: 'space-between',
                        }}>
                            {footer}
                        </Box>
                    )}
                </Box>
            </Box>
        </Box>
    );
}
