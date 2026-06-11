import { useState } from 'react';
import { Box, Tabs, Tab, Typography } from '@mui/material';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import SecurityIcon from '@mui/icons-material/Security';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import GavelIcon from '@mui/icons-material/Gavel';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import { getUser } from '../../../los/rbac';
import { getModuleDisplayName } from '../../../los/agencyUtils';

import FIAgencyCases from './FI/FIAgencyCases';
import FCUAgencyCases from './FCU/FCUAgencyCases';
import PDAgencyCases from './PD/PDAgencyCases';
import LegalAgencyCases from './Legal/LegalAgencyCases';
import ValuationAgencyCases from './Valuation/ValuationAgencyCases';

const P = '#0d4689';

const MODULE_TABS = [
  { label: 'FI', sublabel: 'Field Investigation', icon: <GpsFixedIcon sx={{ fontSize: 16 }} />, color: '#3B82F6' },
  { label: 'FCU', sublabel: 'Fraud Control Unit', icon: <SecurityIcon sx={{ fontSize: 16 }} />, color: '#8B5CF6' },
  { label: 'PD', sublabel: 'Personal Discussion', icon: <RecordVoiceOverIcon sx={{ fontSize: 16 }} />, color: '#10B981' },
  { label: 'Legal', sublabel: 'Legal Opinion', icon: <GavelIcon sx={{ fontSize: 16 }} />, color: '#EC4899' },
  { label: 'Valuation', sublabel: 'Property Valuation', icon: <HomeWorkIcon sx={{ fontSize: 16 }} />, color: '#F59E0B' },
];

export default function AgencyManagerCases() {
  const [moduleTab, setModuleTab] = useState(0);
  const user = getUser();

  const renderContent = () => {
    switch (moduleTab) {
      case 0: return <FIAgencyCases />;
      case 1: return <FCUAgencyCases />;
      case 2: return <PDAgencyCases />;
      case 3: return <LegalAgencyCases />;
      case 4: return <ValuationAgencyCases />;
      default: return null;
    }
  };

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
      <SuperAdminPageHeader
        title="Cases"
        subtitle="Central control room for case tracking and agent assignment"
        icon={<FolderOpenIcon />}
        breadcrumbs={[{ label: 'Agency Manager' }, { label: 'All Cases' }]}
      />

      {/* Module Tabs */}
      <Box sx={{ bgcolor: 'white', borderBottom: '1px solid #e2e8f0', px: 4 }}>
        <Tabs
          value={moduleTab}
          onChange={(_, v) => setModuleTab(v)}
          sx={{
            minHeight: 52,
            '& .MuiTab-root': { minHeight: 52, fontWeight: 700, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontSize: 13, px: 3 },
            '& .Mui-selected': { color: `${P} !important` },
            '& .MuiTabs-indicator': { bgcolor: P, height: 3 },
          }}
        >
          {MODULE_TABS.map((m, i) => (
            <Tab
              key={m.label}
              value={i}
              icon={m.icon}
              iconPosition="start"
              label={
                <Box>
                  <Typography sx={{ fontSize: 13, fontWeight: 800, fontFamily: '"Poppins",sans-serif', lineHeight: 1.2 }}>{m.label}</Typography>
                  <Typography sx={{ fontSize: 10, color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>{m.sublabel}</Typography>
                </Box>
              }
            />
          ))}
        </Tabs>
      </Box>

      {/* Module Content */}
      {renderContent()}
    </Box>
  );
}
