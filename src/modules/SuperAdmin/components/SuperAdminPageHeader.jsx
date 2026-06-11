import { Box, Typography, Stack, Breadcrumbs, Link, Tabs, Tab } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const P = '#0d4689';

/**
 * SuperAdminPageHeader
 * Props: title, subtitle, icon, breadcrumbs (array: [{label, href}]), actions (ReactNode)
 */
export default function SuperAdminPageHeader({ title, subtitle, icon, breadcrumbs = [], actions, tabs, tabsConfig, activeTab, onTabChange }) {
  return (
    <Box sx={{ bgcolor: '#fff', borderBottom: '1px solid #e2e8f0' }}>
      <Box sx={{ px: 3, py: 1.5 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} sx={{ gap: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ minWidth: 0, width: '100%' }}>
            {icon && (
              <Box sx={{ p: 1, borderRadius: '8px', bgcolor: `${P}12`, color: P, display: 'flex' }}>
                {icon}
              </Box>
            )}
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
                <Typography sx={{ fontWeight: 700, fontSize: { xs: '1rem', sm: '1.1rem' }, color: '#1e293b', fontFamily: '"Poppins",sans-serif', lineHeight: 1.2 }}>
                  {title}
                </Typography>
              </Stack>
              {subtitle && (
                <Typography sx={{ fontSize: '0.75rem', color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 0.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {subtitle}
                </Typography>
              )}
            </Box>
          </Stack>
          <Box sx={{ flexShrink: 0, width: { xs: '100%', sm: 'auto' } }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'stretch', sm: 'center' }}>
              {breadcrumbs.length > 0 && (
                <Breadcrumbs aria-label="breadcrumb" sx={{ '& .MuiBreadcrumbs-separator': { margin: '0 4px', fontSize: 10, color: '#94a3b8' } }}>
                  {breadcrumbs.map((b, i) =>
                    b.href ? (
                      <Link key={i} component={RouterLink} to={b.href}
                        sx={{ fontSize: '0.75rem', color: P, fontFamily: '"Poppins",sans-serif', textDecoration: 'none', '&:hover': { textDecoration: 'underline' }, fontWeight: 600 }}>
                        {b.label}
                      </Link>
                    ) : (
                      <Typography key={i} sx={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>
                        {b.label}
                      </Typography>
                    )
                  )}
                </Breadcrumbs>
              )}
              {actions && <Stack direction="row" spacing={1} alignItems="center" sx={{ overflowX: 'auto', pb: { xs: 0.5, sm: 0 } }}>{actions}</Stack>}
            </Stack>
          </Box>
        </Stack>
      </Box>
      
      {/* Native Tabs Support */}
      {tabsConfig && tabsConfig.length > 0 ? (
        <Tabs 
          value={activeTab || 0} 
          onChange={(e, v) => onTabChange && onTabChange(v)}
          variant="scrollable" 
          scrollButtons="auto"
          sx={{ 
            px: 3, 
            '& .MuiTab-root': { 
              textTransform: 'none', 
              fontFamily: '"Poppins",sans-serif', 
              fontWeight: 700, 
              fontSize: 13, 
              minHeight: 48, 
              mx: 0.5,
              color: '#64748b'
            }, 
            '& .Mui-selected': { color: P }, 
            '& .MuiTabs-indicator': { bgcolor: P, height: 3, borderTopLeftRadius: 3, borderTopRightRadius: 3 } 
          }}
        >
          {tabsConfig.map((t, i) => (
            <Tab 
              key={i} 
              label={t.label} 
              icon={t.icon} 
              iconPosition="start" 
              sx={{ '& .MuiTab-iconWrapper': { mb: 0, mr: 1 } }} 
            />
          ))}
        </Tabs>
      ) : tabs ? (
        <Box sx={{ px: 3, mt: -1.5 }}>
          {tabs}
        </Box>
      ) : null}
    </Box>
  );
}
