import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import MasterListingPage from '../common/MasterListingPage';
import MasterTable from '../common/MasterTable';
import MasterStatusChip from '../common/MasterStatusChip';
import MasterActionMenu from '../common/MasterActionMenu';
import MasterFormDrawer from '../common/MasterFormDrawer';
import MasterDeleteDialog from '../common/MasterDeleteDialog';
import { branchMasterData } from '../data/masterMockData';
import { branchMasterConfig } from './branchMasterConfig';

let idCounter = branchMasterData.length + 1;

export default function BranchMasterList() {
  const navigate = useNavigate();
  const [data, setData] = useState(branchMasterData);
  const [drawer, setDrawer] = useState({ open: false, mode: 'add', row: null });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, row: null });

  const openAdd = () => setDrawer({ open: true, mode: 'add', row: null });
  const openEdit = (row) => setDrawer({ open: true, mode: 'edit', row });
  const openDelete = (row) => setDeleteDialog({ open: true, row });
  const openView = (row) => navigate('view', { state: row });

  const handleSave = (formData, mode) => {
    if (mode === 'add') {
      const newId = `BM${String(idCounter++).padStart(3,'0')}`;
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
    { accessorKey: 'id',      header: 'Branch ID',   size: 110 },
    { accessorKey: 'code',    header: 'Code',         size: 130 },
    { accessorKey: 'name',    header: 'Branch Name',  size: 200 },
    { accessorKey: 'bank',    header: 'Bank',         size: 130 },
    { accessorKey: 'region',  header: 'Region',       size: 100 },
    { accessorKey: 'city',    header: 'City',         size: 110 },
    { accessorKey: 'manager', header: 'Manager',      size: 150 },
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
      title="Branch Master"
      subtitle="Manage bank branch and location data"
      icon={<AccountBalanceIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Branch Master' },
      ]}
    >
      {!drawer.open && (
        <MasterTable columns={columns} data={data} onAddNew={openAdd} />
      )}

      <MasterFormDrawer
        open={drawer.open}
        onClose={() => setDrawer(d => ({ ...d, open: false }))}
        mode={drawer.mode}
        config={branchMasterConfig}
        initialData={drawer.row}
        onSave={handleSave}
      />

      <MasterDeleteDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, row: null })}
        onConfirm={handleDeactivate}
        entityName="Branch"
        recordName={deleteDialog.row?.name}
      />
    </MasterListingPage>
  );
}
