import { useLocation, useNavigate } from 'react-router-dom';
import DescriptionIcon from '@mui/icons-material/Description';
import MasterViewDetails from '../common/MasterViewDetails';
import { templateMasterConfig } from './templateMasterConfig';

export default function TemplateMasterDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  return (
    <MasterViewDetails
      config={templateMasterConfig}
      data={state}
      icon={<DescriptionIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Template Master', href: '/super-admin/masters-configuration/template-master' },
        { label: 'View Details' },
      ]}
      onBack={() => navigate('/super-admin/masters-configuration/template-master')}
      onEdit={() => navigate('/super-admin/masters-configuration/template-master', { state: { openEdit: state } })}
    />
  );
}
