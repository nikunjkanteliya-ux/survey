import { useLocation, useNavigate } from 'react-router-dom';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import MasterViewDetails from '../common/MasterViewDetails';
import { branchMasterConfig } from './branchMasterConfig';

export default function BranchMasterDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  return (
    <MasterViewDetails
      config={branchMasterConfig}
      data={state}
      icon={<AccountBalanceIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Branch Master', href: '/super-admin/masters-configuration/branch-master' },
        { label: 'View Details' },
      ]}
      onBack={() => navigate('/super-admin/masters-configuration/branch-master')}
      onEdit={() => navigate('/super-admin/masters-configuration/branch-master')}
    />
  );
}
