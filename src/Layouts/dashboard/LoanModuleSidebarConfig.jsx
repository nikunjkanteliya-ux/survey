// MUI Icons
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import PieChartIcon from '@mui/icons-material/PieChart';
import PeopleIcon from '@mui/icons-material/People';
import DescriptionIcon from '@mui/icons-material/Description';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PaymentIcon from '@mui/icons-material/Payment';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DashboardIcon from '@mui/icons-material/Dashboard';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';

// ----------------------------------------------------------------------

const LoanModuleSidebarConfig = [
  { title: 'Prospect', path: '/loans/prospect', icon: <PeopleIcon /> },
  { title: 'Call Centre', path: '/loans/call-centre', icon: <AssignmentIcon /> },
  { title: 'Lead', path: '/loans/lead', icon: <DescriptionIcon /> },
  { title: 'Application', path: '/loans/application', icon: <DescriptionIcon /> },
  { title: 'BankOps', path: '/loans/bankops', icon: <AccountBalanceIcon /> },
  { title: 'Revenue', path: '/loans/revenue', icon: <AssessmentIcon /> },
  { title: 'Payout', path: '/loans/payout', icon: <PaymentIcon /> },
  { title: 'Agreement', path: '/loans/agreement', icon: <AssignmentIcon /> },
  { title: 'Sales', path: '/loans/sales', icon: <ShoppingCartIcon /> },
  { title: 'Dashboard', path: '/loans/dashboard', icon: <DashboardIcon /> },
  { title: 'Integration', path: '/loans/integration', icon: <IntegrationInstructionsIcon /> }
];

export default LoanModuleSidebarConfig;
