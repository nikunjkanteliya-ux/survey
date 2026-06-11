import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DescriptionIcon from '@mui/icons-material/Description';
import MasterListingPage from '../common/MasterListingPage';
import MasterTable from '../common/MasterTable';
import MasterStatusChip from '../common/MasterStatusChip';
import MasterActionMenu from '../common/MasterActionMenu';
import MasterFormDrawer from '../common/MasterFormDrawer';
import MasterDeleteDialog from '../common/MasterDeleteDialog';
import { templateMasterData } from '../data/masterMockData';
import { templateMasterConfig } from './templateMasterConfig';

let idCounter = templateMasterData.length + 1;

export default function TemplateMasterList() {
  const navigate = useNavigate();
  const [data, setData] = useState(templateMasterData);
  const [drawer, setDrawer] = useState({ open: false, mode: 'add', row: null });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, row: null });

  const openAdd = () => setDrawer({ open: true, mode: 'add', row: null });
  const openEdit = (row) => setDrawer({ open: true, mode: 'edit', row });
  const openDelete = (row) => setDeleteDialog({ open: true, row });
  const openView = (row) => navigate('view', { state: row });

  const handleSave = (formData, mode) => {
    if (mode === 'add') {
      const newId = `TM${String(idCounter++).padStart(3,'0')}`;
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
    { accessorKey: 'id',   header: 'Template ID',   size: 110 },
    { accessorKey: 'code', header: 'Code',           size: 140 },
    { accessorKey: 'name', header: 'Template Name',  size: 200 },
    { accessorKey: 'module', header: 'Module',       size: 100 },
    { accessorKey: 'type', header: 'Type',           size: 160 },
    { accessorKey: 'version', header: 'Version',     size: 90 },
    { accessorKey: 'effectiveFrom', header: 'Eff. From', size: 120 },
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
      title="Template Master"
      subtitle="Manage survey / report / form templates by module"
      icon={<DescriptionIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Template Master' },
      ]}
    >
      {!drawer.open && (
        <MasterTable columns={columns} data={data} onAddNew={openAdd} />
      )}

      <MasterFormDrawer
        open={drawer.open}
        onClose={() => setDrawer(d => ({ ...d, open: false }))}
        mode={drawer.mode}
        config={templateMasterConfig}
        initialData={drawer.row}
        onSave={handleSave}
      />

      <MasterDeleteDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, row: null })}
        onConfirm={handleDeactivate}
        entityName="Template"
        recordName={deleteDialog.row?.name}
      />
    </MasterListingPage>
  );
}
