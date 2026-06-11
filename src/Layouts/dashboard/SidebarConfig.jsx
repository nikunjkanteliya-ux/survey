import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIcon from '@mui/icons-material/Assignment';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import BarChartIcon from '@mui/icons-material/BarChart';
import ListAltIcon from '@mui/icons-material/ListAlt';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import DynamicFormIcon from '@mui/icons-material/DynamicForm';
import PeopleIcon from '@mui/icons-material/People';
import SettingsIcon from '@mui/icons-material/Settings';
import PaymentIcon from '@mui/icons-material/Payment';
import WorkIcon from '@mui/icons-material/Work';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ReceiptIcon from '@mui/icons-material/Receipt';
import { LosPermissions } from '../../los/rbac';

const getSidebarConfig = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userRole = user.roleKey;
  const stakeholder = user.stakeholder;
  
  // Stakeholder checks
  const isAgent = stakeholder === 'AGENT';
  const isAgencyManager = stakeholder === 'AGENCY_MANAGER';
  const isBankManager = stakeholder === 'BANK_MANAGER';
  const isBankAdmin = stakeholder === 'BANK_ADMIN';
  const isSuperAdminStakeholder = stakeholder === 'SUPER_ADMIN';
  
  // Role checks
  const isFIManager = userRole === 'FI_MANAGER';
  const isFCUManager = userRole === 'FCU_MANAGER';
  const isPDManager = userRole === 'PD_MANAGER';
  const isCreditManager = userRole === 'CREDIT_MANAGER';
  const isCOE = userRole === 'COE';
  const isSuperAdminRole = userRole === 'SUPER_ADMIN';

  const isFIAgent = userRole === 'FI_AGENT';
  const isFCUAgent = userRole === 'FCU_AGENT';
  const isPDAgent = userRole === 'PD_AGENT' || userRole === 'PD_USER';

  // ========== SUPER ADMIN ==========
  if (isSuperAdminStakeholder || isSuperAdminRole) {
    return [
      {
        title: 'Dashboard',
        path: '/super-admin/dashboard',
        icon: <DashboardIcon />,
        permissions: []
      },
      {
        title: 'Onboarding',
        path: '/super-admin/onboarding',
        icon: <PersonAddIcon />,
        permissions: []
      },
      {
        title: 'Employee',
        path: '/super-admin/employee',
        icon: <WorkIcon />,
        permissions: []
      },
      {
        title: 'Masters / Configuration',
        path: '/super-admin/masters-configuration',
        icon: <SettingsIcon />,
        permissions: []
      },
      // },
      {
        title: 'Invoice',
        path: '/super-admin/invoice',
        icon: <ReceiptIcon />,
        permissions: []
      },
      {
        title: 'Payout',
        path: '/super-admin/payout-management',
        icon: <PaymentIcon />,
        permissions: []
      },
      {
        title: 'User Management',
        path: '/super-admin/user-management',
        icon: <PeopleIcon />,
        permissions: []
      },
      {
        title: 'Form Builder',
        path: '/super-admin/form-builder',
        icon: <DynamicFormIcon />,
        permissions: []
      },
      // { title: 'Analytics', path: '...', icon: <BarChartIcon />, permissions: [] }
    ];
  }

  // ========== AGENCY MANAGER - Only 3 items ==========
  if (isAgencyManager) {
    const managerPath = isFIManager ? '/fi/manager' : 
                       isFCUManager ? '/fcu/manager' : 
                       isPDManager ? '/pd/manager' : '/fi/manager';
    
    return [
      {
        title: 'Dashboard',
        path: managerPath,
        icon: <DashboardIcon />,
        permissions: []
      },
      {
        title: 'Cases',
        path: `${managerPath}/all-cases`,
        icon: <FolderOpenIcon />,
        permissions: []
      },

      {
        title: 'Payout',
        path: `${managerPath}/payout`,
        icon: <PaymentIcon />,
        permissions: []
      }
    ];
  }

  // ========== AGENT - Dashboard, My Tasks, Queries, Payout ==========
  if (isAgent) {
    return [
      {
        title: 'Dashboard',
        path: '/fi/dashboard',
        icon: <DashboardIcon />,
        permissions: []
      },
      {
        title: 'My Tasks',
        path: isFCUAgent ? '/fcu/tasks' : isPDAgent ? '/pd/tasks' : '/fi/tasks',
        icon: <AssignmentIcon />,
        permissions: []
      },
      {
        title: 'Queries',
        path: '/agent/queries',
        icon: <ListAltIcon />,
        permissions: []
      },
      {
        title: 'Payout Details',
        path: '/agent/payout',
        icon: <PaymentIcon />,
        permissions: []
      }
    ];
  }

  // ========== CREDIT MANAGER ==========
  if (isBankManager || isCreditManager) {
    return [
      {
        title: 'Dashboard',
        path: '/credit-manager/dashboard',
        icon: <DashboardIcon />,
        permissions: []
      },
      {
        title: 'Cases',
        path: '/credit-manager/cases',
        icon: <FolderOpenIcon />,
        permissions: []
      },
      // Queries removed — now embedded inside each Case Details page
      // {
      //   title: 'On Boarding',
      //   path: '/credit-manager/onboard',
      //   icon: <PersonAddIcon />,
      //   permissions: []
      // },
      // Users & Access removed — commented out per requirements
      // { title: 'Analytics', path: '...', icon: <BarChartIcon />, permissions: [] }
    ];
  }

  // ========== BANK ADMIN (formerly COE) ==========
  if (isBankAdmin || isCOE) {
    return [
      {
        title: 'Dashboard',
        path: '/bank-admin/dashboard',
        icon: <DashboardIcon />,
        permissions: []
      },
      {
        title: 'Cases',
        path: '/bank-admin/all-cases',
        icon: <ListAltIcon />,
        permissions: []
      },
      {
        title: 'On Boarding',
        path: '/bank-admin/onboard',
        icon: <PersonAddIcon />,
        permissions: []
      },
      // { title: 'Analytics', path: '...', icon: <BarChartIcon />, permissions: [] },
      {
        title: 'Form Builder',
        path: '/bank-admin/form-builder',
        icon: <DynamicFormIcon />,
        permissions: []
      },
      {
        title: 'User Management',
        path: '/bank-admin/user-management',
        icon: <PeopleIcon />,
        permissions: []
      }
    ];
  }

  // Default fallback
  return [];
};

export default getSidebarConfig;

