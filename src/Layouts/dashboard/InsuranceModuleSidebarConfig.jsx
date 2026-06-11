// MUI Icons
import PeopleIcon from '@mui/icons-material/People';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import DescriptionIcon from '@mui/icons-material/Description';
import AssignmentIcon from '@mui/icons-material/Assignment';
import RestoreIcon from '@mui/icons-material/Restore';
import ForumIcon from '@mui/icons-material/Forum';
import GavelIcon from '@mui/icons-material/Gavel';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';

// ----------------------------------------------------------------------

const InsuranceModuleSidebarConfig = [
  { title: 'Prospect', path: '/insurance/prospect', icon: <PeopleIcon /> },
  { title: 'Call Centre', path: '/insurance/call-centre', icon: <HeadsetMicIcon /> },
  { title: 'Leads', path: '/insurance/leads', icon: <DescriptionIcon /> },
  { title: 'Cases/Application', path: '/insurance/cases', icon: <AssignmentIcon /> },
  { title: 'Renewal', path: '/insurance/renewal', icon: <RestoreIcon /> },
  { title: 'Engagement', path: '/insurance/engagement', icon: <ForumIcon /> },
  { title: 'Agreement', path: '/insurance/agreement', icon: <GavelIcon /> },
  { title: 'Integration', path: '/insurance/integration', icon: <IntegrationInstructionsIcon /> }
];

export default InsuranceModuleSidebarConfig;
