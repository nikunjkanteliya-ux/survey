import { useLocation, useNavigate } from 'react-router-dom';
import SecurityIcon from '@mui/icons-material/Security';
import MasterViewDetails from '../common/MasterViewDetails';
import { riskClassMasterConfig } from './riskClassMasterConfig';

export default function RiskClassMasterDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  return (
    <MasterViewDetails
      config={riskClassMasterConfig}
      data={state}
      icon={<SecurityIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Risk Class Master', href: '/super-admin/masters-configuration/risk-class-master' },
        { label: 'View Details' },
      ]}
      onBack={() => navigate('/super-admin/masters-configuration/risk-class-master')}
      onEdit={() => navigate('/super-admin/masters-configuration/risk-class-master')}
    />
  );
}
