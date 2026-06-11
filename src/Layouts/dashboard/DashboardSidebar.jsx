import { useEffect, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Drawer } from '@mui/material';
import { styled } from '@mui/material/styles';

import MHidden from '../../components/@material-extend/MHidden';
import Logo from '../../components/Logo';
import NavSection from '../../components/NavSection';
import Scrollbar from '../../components/Scrollbar';
import getSidebarConfig from './SidebarConfig';

// ----------------------------------------------------------------------

const DRAWER_WIDTH = 170;
const DRAWER_WIDTH_COLLAPSED = 60;

const RootStyle = styled('div')(({ theme }) => ({
  [theme.breakpoints.up('360')]: {
    flexShrink: 0,
  },
  [theme.breakpoints.up('600')]: {
    flexShrink: 0,
  }
}));

// ----------------------------------------------------------------------

export default function DashboardSidebar({
  isOpenSidebar,
  onCloseSidebar,
}) {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(isOpenSidebar);
  const sidebarWidth = isOpenSidebar ? DRAWER_WIDTH : DRAWER_WIDTH_COLLAPSED;

  useEffect(() => {
    setIsOpen(isOpenSidebar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, isOpenSidebar]);

  const renderMainSidebar = (
    <Scrollbar
      sx={{
        height: '100%',
        background: '#0d4689',
        '& .simplebar-content': {
          background: '#0d4689',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }
      }}
    >
      <Box
        sx={{
          px: isOpenSidebar ? 2 : 1,
          display: 'flex',
          alignItems: 'center',
          background: 'rgb(255 255 255 / 100%)',
          borderBottom: '1px solid #eff1f5',
          paddingTop: '4px',
          paddingBottom: '4px',
          justifyContent: 'center',
          transition: 'all 0.3s'
        }}
      >
        <Box component={RouterLink} to="/" sx={{ display: 'inline-flex' }}>
          <Logo isOpenSidebar={isOpenSidebar} />
        </Box>
      </Box>

      <NavSection navConfig={getSidebarConfig()} isCollapsed={!isOpenSidebar} />

      <Box sx={{ flexGrow: 1 }} />
    </Scrollbar>
  );

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <RootStyle>
        {/* Mobile Drawer */}
        <MHidden width="lgUp">
          <Drawer
            open={isOpen}
            onClose={onCloseSidebar}
            variant="persistent"
            PaperProps={{
              sx: {
                width: sidebarWidth,
                bgcolor: 'background.default',
                transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)'
              },
              className: 'sliderPaperC'
            }}
          >
            {renderMainSidebar}
          </Drawer>
        </MHidden>

        {/* Desktop Drawer */}
        <MHidden width="lgDown">
          <Drawer
            open
            variant="persistent"
            PaperProps={{
              sx: {
                width: sidebarWidth,
                bgcolor: 'background.default',
                transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)'
              },
              className: 'sliderPaperB'
            }}
          >
            {renderMainSidebar}
          </Drawer>
        </MHidden>
      </RootStyle>
    </Box>
  );
}
