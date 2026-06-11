import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { NavLink as RouterLink, matchPath, useLocation } from 'react-router-dom';
// MUI
import { alpha, useTheme, styled } from '@mui/material/styles';
import {
  Box,
  List,
  Collapse,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Button
} from '@mui/material';
// MUI Icons
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// Components
import Loader from '../pages/Global/Loader';
import { can, getUserRole } from '../los/rbac';

// ----------------------------------------------------------------------
const ListItemStyle = styled((props) => <ListItemButton disableGutters {...props} />)(
  ({ theme }) => ({
    ...theme.typography.body2,
    height: 48,
    position: 'relative',
    textTransform: 'capitalize',
    paddingLeft: theme.spacing(0),
    paddingRight: theme.spacing(0),
    color: 'rgba(255, 255, 255, 0.7)',
    transition: 'all 0.2s',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.08)',
      color: '#fff',
      '& .MuiListItemIcon-root': {
        color: '#fff',
      }
    },
    '&:before': {
      top: 0,
      right: 0,
      width: 4,
      bottom: 0,
      content: "''",
      display: 'none',
      position: 'absolute',
      backgroundColor: '#fff',
      boxShadow: '0 0 15px 3px rgba(255, 255, 255, 0.8)'
    }
  })
);

const ListItemIconStyle = styled(ListItemIcon)({
  width: 10,
  height: 10,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#e8e4e4e3',
  '& svg': {
    fontSize: '18px' // smaller icon size
  }
});

// ----------------------------------------------------------------------
NavItem.propTypes = {
  item: PropTypes.object,
  active: PropTypes.func,
  onModuleClick: PropTypes.func
};

function NavItem({ item, active, onModuleClick }) {
  const theme = useTheme();
  const isActiveRoot = active(item.path);
  const { title, icon, info, children } = item;
  const [open] = useState(isActiveRoot);

  const activeRootStyle = {
    color: '#fff',
    backgroundColor: alpha(theme.palette.primary.main, 1),
    fontWeight: 700,
    '& .MuiListItemIcon-root': {
      color: '#fff',
    },
    '&:before': { 
      display: 'block',
      backgroundColor: '#fff', 
      width: 4,
      boxShadow: '0 0 12px 2px rgba(255, 255, 255, 0.6)'
    },
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.dark || theme.palette.primary.main, 0.9),
    }
  };
  
  const handleClick = () => {
    if (item.title === 'Loans') {
      onModuleClick && onModuleClick('Loans');
    } else if (item.title.trim() === 'Insurance') {
      onModuleClick && onModuleClick('Insurance');
    }
  };

  const activeSubStyle = { color: 'text.primary' };

  if (children) {
    return (
      <>
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {children.map((child) => {
              const isActiveSub = active(child.path);
              return (
                <ListItemStyle key={child.title} sx={{ ...(isActiveSub && activeSubStyle) }}>
                  <ListItemIconStyle>
                    <Box
                      sx={{
                        display: 'flex',
                        borderRadius: '50%',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'text.disabled',
                        transition: theme.transitions.create('transform'),
                        ...(isActiveSub && { transform: 'scale(2)', bgcolor: 'primary.main' })
                      }}
                    />
                  </ListItemIconStyle>
                </ListItemStyle>
              );
            })}
          </List>
        </Collapse>
      </>
    );
  }

  return (
    <ListItemStyle
      sx={{ ...(isActiveRoot && activeRootStyle) }}
      onClick={handleClick}
      component={RouterLink}
      to={item.path}
    >
      <ListItemIconStyle>{icon}</ListItemIconStyle>
      <ListItemText disableTypography primary={title} />
      {info && info}
    </ListItemStyle>
  );
}

NavSection.propTypes = {
  navConfig: PropTypes.array,
  onModuleClick: PropTypes.func,
  isCollapsed: PropTypes.bool
};

export default function NavSection({ navConfig, onModuleClick, isCollapsed, ...other }) {
  const [openLoader, setOpenLoader] = useState(false);
  const { pathname } = useLocation();
  const match = (path) => {
    // Special handling for FI Agent Case Redirection
    if (path === '/cases' && pathname === '/fi/cases') return true;
    // Special handling for FI Agent Tasks
    if (path === '/my-tasks' && pathname.startsWith('/fi/tasks')) return true;
    // Special handling for FCU Agent Tasks
    if (path === '/fcu/tasks' && pathname.startsWith('/fcu/tasks')) return true;
    // Special handling for PD Agent Tasks
    if (path === '/pd/tasks' && pathname.startsWith('/pd/tasks')) return true;
    // Special handling for FCU Dashboard
    if (path === '/fcu/dashboard' && pathname === '/fcu/dashboard') return true;
    // Special handling for PD Dashboard
    if (path === '/pd/dashboard' && pathname === '/pd/dashboard') return true;
    // Special handling for PD Analytics
    if (path === '/pd/analytics' && pathname === '/pd/analytics') return true;
    // Special handling for Manager Dashboards - Strict Match (prevents sub-pages from highlighting Dashboard)
    const dashboardPaths = [
      '/fcu/manager', '/fi/manager', '/credit-manager/dashboard', '/pd/manager', '/bank-admin/dashboard',
      '/fi/dashboard', '/fcu/dashboard', '/pd/dashboard', '/dashboard'
    ];
    if (dashboardPaths.includes(path)) {
      return pathname.replace(/\/$/, '') === path.replace(/\/$/, '');
    }
    
    // Special handling for User Management Details
    if (path === '/super-admin/user-management' && pathname.startsWith('/super-admin/users')) return true;

    // Special handling for Payout Management Details
    if (path === '/super-admin/payout-management' && pathname.startsWith('/super-admin/payout-management')) return true;

    // Special handling for Agency Manager Cases Details
    if (path && path.endsWith('/manager/all-cases') && pathname.includes('/manager/cases/')) return true;

    // Standard matching (for Cases, Analytics etc. where sub-pages SHOULD highlight parent)
    return path ? !!matchPath({ path, end: false }, pathname) : false;
  };

  useEffect(() => {
    getSidebar();
    getReportSidebar();
  }, []);

  const getSidebar = async () => {
    setOpenLoader(true);
    setOpenLoader(false);
  };

  const getReportSidebar = async () => {
    try {
      setOpenLoader(true);
    } catch (error) {
      console.log(error);
    } finally {
      setOpenLoader(false);
    }
  };

  const hasPermission = (item) => {
    if (!item.permissions || item.permissions.length === 0) {
      return true;
    }

    const userRole = getUserRole();
    if (!userRole) {
      return false;
    }

    return item.permissions.some(permission => can(permission, userRole));
  };

  const filteredNavConfig = navConfig.filter(hasPermission);

  return (
    <Box {...other}>
      <List disablePadding>
        {filteredNavConfig.map((item) => (
          <NavItem key={item.title} item={item} active={match} onModuleClick={onModuleClick} />
        ))}
      </List>
      <Loader openLoader={openLoader} />
    </Box>
  );
}
