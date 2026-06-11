import { Box, Typography } from '@mui/material';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import MasterCard from './common/MasterCard';
import DescriptionIcon from '@mui/icons-material/Description';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CategoryIcon from '@mui/icons-material/Category';
import SecurityIcon from '@mui/icons-material/Security';
import { templateMasterData, branchMasterData, queryMasterData, cardCategoryMasterData, riskClassMasterData } from './data/masterMockData';

const MASTERS = [
  {
    title: 'Template Master',
    description: 'Manage survey/report/form templates by module',
    icon: DescriptionIcon,
    href: '/super-admin/masters-configuration/template-master',
    data: templateMasterData,
    lastUpdated: '09 Jun 2026',
  },
  {
    title: 'Branch Master',
    description: 'Manage bank branch and location data',
    icon: AccountBalanceIcon,
    href: '/super-admin/masters-configuration/branch-master',
    data: branchMasterData,
    lastUpdated: '09 Jun 2026',
  },
  {
    title: 'Query Master',
    description: 'Manage predefined query types and reasons',
    icon: HelpOutlineIcon,
    href: '/super-admin/masters-configuration/query-master',
    data: queryMasterData,
    lastUpdated: '09 Jun 2026',
  },
  {
    title: 'Card Category Master',
    description: 'Manage dashboard / report card categories',
    icon: CategoryIcon,
    href: '/super-admin/masters-configuration/card-category-master',
    data: cardCategoryMasterData,
    lastUpdated: '09 Jun 2026',
  },
  {
    title: 'Risk Class Master',
    description: 'Manage risk classification rules and score ranges',
    icon: SecurityIcon,
    href: '/super-admin/masters-configuration/risk-class-master',
    data: riskClassMasterData,
    lastUpdated: '09 Jun 2026',
  },
];

export default function MastersConfigurationPage() {
  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 6 }}>
      <SuperAdminPageHeader
        title="Masters / Configuration"
        subtitle="Manage global reference data used across the LOS system"
        breadcrumbs={[{ label: 'Super Admin', href: '/super-admin/dashboard' }, { label: 'Masters Configuration' }]}
      />
      <Box sx={{ mx: 3, mt: 3 }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
          {MASTERS.map(m => (
            <MasterCard
              key={m.href}
              title={m.title}
              description={m.description}
              icon={m.icon}
              href={m.href}
              totalRecords={m.data.length}
              activeRecords={m.data.filter(d => d.status === 'Active').length}
              lastUpdated={m.lastUpdated}
            />
          ))}
        </div>
      </Box>
    </Box>
  );
}
