import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import Header from '../../pages/Global/Header';
import DashboardSidebar from './DashboardSidebar';
import Footer from '../../pages/Global/Footer';
import { Box } from '@mui/material';

const DRAWER_WIDTH = 170;
const DRAWER_WIDTH_COLLAPSED = 60;

const RootStyle = styled('div')({
  display: 'flex',
  minHeight: '100%',
  overflow: 'hidden'
});

const MainStyle = styled('div')(() => ({
  flexGrow: 1,
  overflow: 'auto',
  backgroundColor: '#eff1f5',
  display: 'flex',
  flexDirection: 'column'
}));

export default function MainLayout() {
  const [open, setOpen] = useState(true);

  // Handle drawer icon click (open/close sidebar)
  const handleToggleSidebar = () => {
    setOpen((prev) => !prev);
  };

  const currentWidth = open ? DRAWER_WIDTH : DRAWER_WIDTH_COLLAPSED;

  return (
    <RootStyle>
      {/* Primary Sidebar Only */}
      <DashboardSidebar
        isOpenSidebar={open}
        onCloseSidebar={handleToggleSidebar}
      />

      {/* Main Content Area */}
      <MainStyle
        sx={{
          marginLeft: `${currentWidth}px`,
          transition: 'margin-left 0.3s cubic-bezier(0.4,0,0.2,1)'
        }}
      >
        <Header isOpenSidebar={open} setOpen={setOpen} />
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Outlet />
        </Box>
        <Footer />
      </MainStyle>
    </RootStyle>
  );
}
