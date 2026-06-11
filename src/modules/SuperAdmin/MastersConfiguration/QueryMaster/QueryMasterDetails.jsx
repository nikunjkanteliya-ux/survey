import { useLocation, useNavigate } from 'react-router-dom';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import MasterViewDetails from '../common/MasterViewDetails';
import { queryMasterConfig } from './queryMasterConfig';

export default function QueryMasterDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  return (
    <MasterViewDetails
      config={queryMasterConfig}
      data={state}
      icon={<HelpOutlineIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Query Master', href: '/super-admin/masters-configuration/query-master' },
        { label: 'View Details' },
      ]}
      onBack={() => navigate('/super-admin/masters-configuration/query-master')}
      onEdit={() => navigate('/super-admin/masters-configuration/query-master')}
    />
  );
}
