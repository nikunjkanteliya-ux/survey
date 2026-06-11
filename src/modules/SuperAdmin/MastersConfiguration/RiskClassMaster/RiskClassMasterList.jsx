import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SecurityIcon from '@mui/icons-material/Security';
import { Chip } from '@mui/material';
import MasterListingPage from '../common/MasterListingPage';
import MasterTable from '../common/MasterTable';
import MasterStatusChip from '../common/MasterStatusChip';
import MasterActionMenu from '../common/MasterActionMenu';
import MasterFormDrawer from '../common/MasterFormDrawer';
import MasterDeleteDialog from '../common/MasterDeleteDialog';
import { riskClassMasterData } from '../data/masterMockData';
import { riskClassMasterConfig } from './riskClassMasterConfig';

const LEVEL_COLOR = { Low: '#059669', Medium: '#D97706', High: '#EA580C', Critical: '#DC2626' };

let idCounter = riskClassMasterData.length + 1;

export default function RiskClassMasterList() {
  const navigate = useNavigate();
  const [data, setData] = useState(riskClassMasterData);
  const [drawer, setDrawer] = useState({ open: false, mode: 'add', row: null });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, row: null });

  const openAdd = () => setDrawer({ open: true, mode: 'add', row: null });
  const openEdit = (row) => setDrawer({ open: true, mode: 'edit', row });
  const openDelete = (row) => setDeleteDialog({ open: true, row });
  const openView = (row) => navigate('view', { state: row });

  const handleSave = (formData, mode) => {
    if (mode === 'add') {
      const newId = `RC${String(idCounter++).padStart(3,'0')}`;
      setData(prev => [{ ...formData, id: newId, usageCount: 0, createdBy: 'Admin', createdDate: new Date().toISOString().split('T')[0] }, ...prev]);
    } else {
      setData(prev => prev.map(r => r.id === formData.id ? { ...r, ...formData, updatedBy: 'Admin', updatedDate: new Date().toISOString().split('T')[0] } : r));
    }
  };

  const handleDeactivate = () => {
    setData(prev => prev.map(r => r.id === deleteDialog.row.id ? { ...r, status: 'Inactive' } : r));
    setDeleteDialog({ open: false, row: null });
  };

  const columns = useMemo(() => [
    { accessorKey: 'id',        header: 'Risk ID',       size: 100 },
    { accessorKey: 'code',      header: 'Code',           size: 130 },
    { accessorKey: 'name',      header: 'Risk Name',      size: 200 },
    {
      accessorKey: 'level', header: 'Level', size: 110,
      Cell: ({ cell }) => {
        const l = cell.getValue(); const c = LEVEL_COLOR[l] || '#64748b';
        return <Chip label={l} size="small" sx={{ bgcolor: c + '18', color: c, fontWeight: 700, fontSize: '0.7rem', height: 22 }} />;
      },
    },
    {
      id: 'scoreRange', header: 'Score Range', size: 130,
      Cell: ({ row }) => `${row.original.scoreFrom} – ${row.original.scoreTo}`,
    },
    { accessorKey: 'module',  header: 'Module',  size: 100 },
    { accessorKey: 'action',  header: 'Action Required', size: 170 },
    {
      accessorKey: 'status', header: 'Status', size: 110,
      Cell: ({ cell }) => <MasterStatusChip status={cell.getValue()} />,
    },
    {
      id: 'actions', header: 'Actions', size: 130, enableSorting: false,
      Cell: ({ row }) => (
        <MasterActionMenu row={row} onView={openView} onEdit={openEdit} onDeactivate={openDelete} />
      ),
    },
  ], []);

  return (
    <MasterListingPage
      title="Risk Class Master"
      subtitle="Manage risk classification rules and score ranges"
      icon={<SecurityIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Risk Class Master' },
      ]}
    >
      {!drawer.open && (
        <MasterTable columns={columns} data={data} onAddNew={openAdd} />
      )}

      <MasterFormDrawer
        open={drawer.open}
        onClose={() => setDrawer(d => ({ ...d, open: false }))}
        mode={drawer.mode}
        config={riskClassMasterConfig}
        initialData={drawer.row}
        onSave={handleSave}
      />

      <MasterDeleteDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, row: null })}
        onConfirm={handleDeactivate}
        entityName="Risk Class"
        recordName={deleteDialog.row?.name}
      />
    </MasterListingPage>
  );
}
