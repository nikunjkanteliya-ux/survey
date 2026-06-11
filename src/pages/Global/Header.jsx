import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Divider,
  ListItemIcon,
  ListItemText,
  Breadcrumbs,
  Link
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NotificationPanel from '../../components/NotificationPanel';
import QueriesPanel from '../../components/QueriesPanel';
import { getUnreadCount } from '../../los/notifications';
import { getUserRole } from '../../los/rbac';
import { listQueries, initializeSampleQueries } from '../../los/queries';
import getSidebarConfig from '../../Layouts/dashboard/SidebarConfig';

function getSafeUser() {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      return JSON.parse(localStorage.getItem('user') || '{}');
    } catch {
      return {};
    }
  }
  return {};
}

export default function Header({ isOpenSidebar, setOpen }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [queriesAnchor, setQueriesAnchor] = useState(null);
  const [employeeMenuAnchor, setEmployeeMenuAnchor] = useState(null);

  const user = getSafeUser();

  // Initialize sample queries on first load (for testing)
  useEffect(() => {
    initializeSampleQueries();
  }, []);

  // Calculate open queries count
  const openQueriesCount = useMemo(() => {
    const allQueries = listQueries();
    return allQueries.filter(q => q.status === 'OPEN' || q.status === 'RESPONDED').length;
  }, []);

  // Find current title and breadcrumbs
  const { currentTitle, breadcrumbs } = useMemo(() => {
    const sidebarConfig = getSidebarConfig(); // Get the config array

    // Exact match first
    let match = sidebarConfig.find(item => item.path === pathname);

    // Prefix match if no exact match (for nested routes)
    if (!match) {
      match = sidebarConfig.find(item => pathname !== '/' && pathname.startsWith(item.path));
    }

    let title = 'Dashboard';
    let crumbs = [{ title: 'Dashboard', path: '/dashboard' }];

    // Logic to handle "Cases" title when redirected to Agent views
    if (pathname === '/fi/cases') {
      title = 'Cases';
      crumbs = [{ title: 'Cases', path: '/cases' }]; // Keeps 'Cases' as the breadcrumb parent
    } else if (match) {
      title = match.title;
      if (match.path !== '/dashboard') {
        crumbs.push({ title: match.title, path: match.path });
      }
    } else {
      if (pathname.includes('/cases/')) {
        const userRole = getUserRole();
        const isFIAgent = userRole === 'FI_AGENT';
        title = isFIAgent ? 'Task Details' : 'Case Details';
        crumbs.push({ title: isFIAgent ? 'My Task' : 'Cases', path: isFIAgent ? '/my-tasks' : '/cases' });
        crumbs.push({ title: 'Details' });
      } else if (pathname.includes('/fi/tasks') || pathname === '/my-tasks') {
        title = 'My Task';
        crumbs.push({ title: 'My Task', path: '/my-tasks' });
        if (pathname.includes('/tasks/')) crumbs.push({ title: 'Details' });
      } else if (pathname.includes('/fcu/cases/')) {
        title = 'FCU Details';
        crumbs.push({ title: 'FCU', path: '/fcu/manager' });
        crumbs.push({ title: 'Details' });
      } else if (pathname.includes('/pd/cases/')) {
        title = 'PD Details';
        crumbs.push({ title: 'PD', path: '/pd/manager' });
        crumbs.push({ title: 'Details' });
      }
    }

    return { currentTitle: title, breadcrumbs: crumbs };
  }, [pathname]);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  const handleQueriesOpen = (event) => {
    setQueriesAnchor(event.currentTarget);
  };

  const handleQueriesClose = () => {
    setQueriesAnchor(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    setTimeout(() => {
      navigate('/login', { replace: true });
    }, 100);
  };

  const getRoleColor = (role) => {
    const colors = {
      'COE (Central Ops)': '#1976d2',
      'Credit Manager': '#2e7d32',
      'FI Agent': '#ed6c02',
      'FI Agency Manager': '#8e24aa',
      'FCU Agent': '#0288d1',
      'FCU Manager': '#00695c',
      'PD Agency User': '#6d4c41'
    };
    return colors[role] || '#1976d2';
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: '#fff',
        boxShadow: 'none',
        color: '#333',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        borderBottom: '1px solid #eff1f5'
      }}
    >
      <Toolbar sx={{ minHeight: '56px !important', px: { xs: 1, sm: 2 } }}>
        {/* Hamburger Menu - Always visible on mobile, optional on desktop */}
        <IconButton
          edge="start"
          color="inherit"
          onClick={() => setOpen(!isOpenSidebar)}
          sx={{
            mr: 2,
            color: '#0d4689',
            '&:hover': {
              backgroundColor: 'rgba(13, 70, 137, 0.08)'
            }
          }}
          aria-label="toggle sidebar"
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            color: '#0d4689',
            ml: 1,
            letterSpacing: '-0.5px',
            display: { xs: 'none', sm: 'block' }
          }}
        >
          {currentTitle}
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        {/* Action Icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}>
          {/* Queries Icon */}
          <IconButton
            color="inherit"
            onClick={handleQueriesOpen}
            sx={{
              color: '#0d4689',
              '&:hover': {
                backgroundColor: 'rgba(13, 70, 137, 0.08)'
              }
            }}
            aria-label="queries"
          >
            <Badge badgeContent={openQueriesCount} color="primary">
              <QuestionAnswerIcon />
            </Badge>
          </IconButton>

          {/* Notifications Icon */}
          <IconButton
            color="inherit"
            onClick={handleNotificationOpen}
            sx={{
              color: '#0d4689',
              '&:hover': {
                backgroundColor: 'rgba(13, 70, 137, 0.08)'
              }
            }}
            aria-label="notifications"
          >
            <Badge badgeContent={getUnreadCount()} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* User Profile Menu */}
          <Box
            onClick={handleMenuOpen}
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              ml: 1,
              p: 0.5,
              borderRadius: 2,
              '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' }
            }}
          >
            <Typography variant="body2" sx={{ mr: 1, fontWeight: 500, display: { xs: 'none', sm: 'block' } }}>
              {user.name || 'User'}
            </Typography>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: getRoleColor(user.role),
                fontSize: '0.9rem'
              }}
            >
              {user.name?.charAt(0) || 'U'}
            </Avatar>
          </Box>
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            sx: { width: 220, mt: 1 }
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle1" fontWeight={600}>
              {user.name || 'User'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.roleLabel || user.role || 'Role'}
            </Typography>
          </Box>
          <Divider />
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
            <ListItemText>Profile</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
            <ListItemText>Settings</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
            <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
            <ListItemText>Logout</ListItemText>
          </MenuItem>
        </Menu>
      </Toolbar>

      {/* Secondary Header for Super Admin */}
      {user?.role === 'Super Admin' && (
        <Box sx={{ bgcolor: '#f8fafc', borderTop: '1px solid #eff1f5', px: 2, display: { xs: 'none', md: 'flex' }, overflowX: 'auto', '&::-webkit-scrollbar': { height: 0 } }}>
          {getSidebarConfig().map(item => {
            const isActive = pathname.startsWith(item.path);
            if (item.title === 'Employee') {
              return (
                <Box key={item.title} sx={{ display: 'flex', alignItems: 'center' }}>
                  <Button
                    component={RouterLink}
                    to={item.path}
                    sx={{ color: isActive ? '#0d4689' : '#475569', textTransform: 'none', fontWeight: 600, fontSize: 13, py: 1.5, px: 2, pr: 0.5, minWidth: 'auto', borderRadius: 0, borderBottom: isActive ? '2px solid #0d4689' : '2px solid transparent' }}
                  >
                    {item.title}
                  </Button>
                  <IconButton size="small" onClick={(e) => setEmployeeMenuAnchor(e.currentTarget)} sx={{ mr: 1, color: isActive ? '#0d4689' : '#475569' }}>
                    <NavigateNextIcon sx={{ transform: 'rotate(90deg)', fontSize: 16 }} />
                  </IconButton>
                </Box>
              );
            }

            return (
              <Button
                key={item.title}
                component={RouterLink}
                to={item.path}
                sx={{
                  color: pathname === item.path ? '#0d4689' : '#475569',
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: 13,
                  py: 1.5,
                  px: 2,
                  minWidth: 'auto',
                  borderRadius: 0,
                  borderBottom: pathname === item.path ? '2px solid #0d4689' : '2px solid transparent',
                  whiteSpace: 'nowrap',
                  '&:hover': { bgcolor: 'transparent', color: '#0d4689' }
                }}
              >
                {item.title}
              </Button>
            );
          })}
        </Box>
      )}

      {/* Employee Department Menu */}
      <Menu anchorEl={employeeMenuAnchor} open={Boolean(employeeMenuAnchor)} onClose={() => setEmployeeMenuAnchor(null)} PaperProps={{ sx: { width: 200, mt: 1 } }}>
        {['Legal', 'Field Visit', 'Valuation', 'FCU', 'PD'].map(dept => (
          <MenuItem key={dept} onClick={() => { navigate(`/super-admin/employee?dept=${dept.toLowerCase().replace(' ', '-')}`); setEmployeeMenuAnchor(null); }}>
            <ListItemText primary={<Typography sx={{ fontSize: 13, fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>{dept} Work</Typography>} />
          </MenuItem>
        ))}
      </Menu>

      <NotificationPanel
        open={Boolean(notificationAnchor)}
        onClose={handleNotificationClose}
      />

      <QueriesPanel
        open={Boolean(queriesAnchor)}
        onClose={handleQueriesClose}
      />
    </AppBar>
  );
}
