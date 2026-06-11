// Lightweight standalone page wrapper for "open in new tab" journeys
// No sidebar — just a sticky header + scrollable content area.

import { Box, Typography, Stack, IconButton, Tooltip } from '@mui/material';
import SuperAdminPageHeader from '../modules/SuperAdmin/components/SuperAdminPageHeader';
import CloseIcon from '@mui/icons-material/Close';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';

const P = '#0d4689';
const BG = '#f8fafc';

export default function SimpleWizardLayout({ title, subtitle, children, onRaiseQuery }) {
    const logoIcon = (
        <Box
            component="img"
            src="/static/logos/kalolyticLogo.svg"
            alt="Kalolytics"
            sx={{ height: 30, objectFit: 'contain', display: 'block' }}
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
        </Stack>
    );

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: BG, fontFamily: '"Poppins", sans-serif', display: 'flex', flexDirection: 'column' }}>
            <SuperAdminPageHeader 
                title={title} 
                subtitle={subtitle}
                icon={logoIcon}
                actions={headerActions}
            />
            <Box sx={{ flex: 1, overflowY: 'auto' }}>
                {children}
            </Box>
        </Box>
    );
}
