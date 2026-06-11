import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { Chip } from '@mui/material';
import MasterListingPage from '../common/MasterListingPage';
import MasterTable from '../common/MasterTable';
import MasterStatusChip from '../common/MasterStatusChip';
import MasterActionMenu from '../common/MasterActionMenu';
import MasterFormDrawer from '../common/MasterFormDrawer';
import MasterDeleteDialog from '../common/MasterDeleteDialog';
import { queryMasterData } from '../data/masterMockData';
import { queryMasterConfig } from './queryMasterConfig';

const PRIORITY_COLOR = { Critical: '#DC2626', High: '#EA580C', Medium: '#D97706', Low: '#059669' };

let idCounter = queryMasterData.length + 1;

export default function QueryMasterList() {
  const navigate = useNavigate();
  const [data, setData] = useState(queryMasterData);
  const [drawer, setDrawer] = useState({ open: false, mode: 'add', row: null });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, row: null });

  const openAdd = () => setDrawer({ open: true, mode: 'add', row: null });
  const openEdit = (row) => setDrawer({ open: true, mode: 'edit', row });
  const openDelete = (row) => setDeleteDialog({ open: true, row });
  const openView = (row) => navigate('view', { state: row });

  const handleSave = (formData, mode) => {
    if (mode === 'add') {
      const newId = `QM${String(idCounter++).padStart(3,'0')}`;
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
    { accessorKey: 'id',       header: 'Query ID',  size: 100 },
    { accessorKey: 'code',     header: 'Code',       size: 130 },
    { accessorKey: 'name',     header: 'Query Name', size: 200 },
    { accessorKey: 'category', header: 'Category',   size: 180 },
    { accessorKey: 'module',   header: 'Module',     size: 100 },
    {
      accessorKey: 'priority', header: 'Priority', size: 110,
      Cell: ({ cell }) => {
        const p = cell.getValue(); const c = PRIORITY_COLOR[p] || '#64748b';
        return <Chip label={p} size="small" sx={{ bgcolor: c + '18', color: c, fontWeight: 700, fontSize: '0.7rem', height: 22 }} />;
      },
    },
    { accessorKey: 'sla',      header: 'SLA',       size: 110 },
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
      title="Query Master"
      subtitle="Manage predefined query types and escalation rules"
      icon={<HelpOutlineIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Query Master' },
      ]}
    >
      {!drawer.open && (
        <MasterTable columns={columns} data={data} onAddNew={openAdd} />
      )}

      <MasterFormDrawer
        open={drawer.open}
        onClose={() => setDrawer(d => ({ ...d, open: false }))}
        mode={drawer.mode}
        config={queryMasterConfig}
        initialData={drawer.row}
        onSave={handleSave}
      />

      <MasterDeleteDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, row: null })}
        onConfirm={handleDeactivate}
        entityName="Query Type"
        recordName={deleteDialog.row?.name}
      />
    </MasterListingPage>
  );
}
