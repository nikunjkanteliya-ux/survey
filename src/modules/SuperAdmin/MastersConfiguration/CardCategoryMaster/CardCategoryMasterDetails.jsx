import { useLocation, useNavigate } from 'react-router-dom';
import CategoryIcon from '@mui/icons-material/Category';
import MasterViewDetails from '../common/MasterViewDetails';
import { cardCategoryMasterConfig } from './cardCategoryMasterConfig';

export default function CardCategoryMasterDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  return (
    <MasterViewDetails
      config={cardCategoryMasterConfig}
      data={state}
      icon={<CategoryIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Card Category Master', href: '/super-admin/masters-configuration/card-category-master' },
        { label: 'View Details' },
      ]}
      onBack={() => navigate('/super-admin/masters-configuration/card-category-master')}
      onEdit={() => navigate('/super-admin/masters-configuration/card-category-master')}
    />
  );
}
