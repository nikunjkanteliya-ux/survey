import { Box, Stack, Button, Chip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../../Layouts/dashboard/ViewDetailsLayout';
import MasterAuditTrail from './MasterAuditTrail';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';

export default function MasterViewDetails({ config, data, onBack, onEdit, breadcrumbs, icon }) {
  if (!data) return null;
  const primaryField = config.fields[0];

  const statusColors = {
    Active: { color: '#059669', bg: '#D1FAE5' },
    Inactive: { color: '#64748b', bg: '#F3F4F6' },
    Pending: { color: '#D97706', bg: '#FEF3C7' },
  };
  const sc = statusColors[data.status] || statusColors.Inactive;

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 6 }}>
      <ViewDetailsHeader
        title={`${config.entityName} Details`}
        breadcrumbs={breadcrumbs}
        statusLabel={data.status}
        statusColor={sc}
        onClose={onBack}

      />

      <Box sx={{ mx: 3, mt: 1 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 320px' }, gap: 3, pt: 2, '& > *': { minWidth: 0 } }}>
          {/* Left — Details */}
          <SectionCard title="Record Details">
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(auto-fill, minmax(220px, 1fr))' }, gap: 3, mt: 2 }}>
              {config.fields.map(field => (
                <DetailItem 
                  key={field.name}
                  icon={TextSnippetIcon}
                  label={field.label}
                  value={data[field.name]}
                />
              ))}
            </Box>
          </SectionCard>

          {/* Right — Stats + Audit */}
          <Stack spacing={2}>
            <SectionCard title="Usage Statistics">
              <Box sx={{ mt: 2, p: 2, bgcolor: '#EEF2FF', borderRadius: 2, textAlign: 'center' }}>
                <Box sx={{ fontSize: '2.5rem', fontWeight: 900, color: '#0d4689', lineHeight: 1 }}>
                  {data.usageCount ?? '—'}
                </Box>
                <Box sx={{ fontSize: '0.75rem', color: '#0d4689', fontWeight: 600, mt: 0.5 }}>Active References</Box>
              </Box>
              {data.usageCount > 0 && (
                <Chip label="Cannot Hard Delete" size="small"
                  sx={{ mt: 2, bgcolor: '#FEF3C7', color: '#92400E', fontWeight: 700, width: '100%', borderRadius: 2 }} />
              )}
            </SectionCard>

            <SectionCard title="Audit Trail">
              <Box sx={{ mt: 2 }}>
                <MasterAuditTrail
                  createdBy={data.createdBy} createdDate={data.createdDate}
                  updatedBy={data.updatedBy} updatedDate={data.updatedDate}
                />
              </Box>
            </SectionCard>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
