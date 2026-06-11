import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CategoryIcon from '@mui/icons-material/Category';
import MasterListingPage from '../common/MasterListingPage';
import MasterTable from '../common/MasterTable';
import MasterStatusChip from '../common/MasterStatusChip';
import MasterActionMenu from '../common/MasterActionMenu';
import MasterFormDrawer from '../common/MasterFormDrawer';
import MasterDeleteDialog from '../common/MasterDeleteDialog';
import { cardCategoryMasterData } from '../data/masterMockData';
import { cardCategoryMasterConfig } from './cardCategoryMasterConfig';

let idCounter = cardCategoryMasterData.length + 1;

export default function CardCategoryMasterList() {
  const navigate = useNavigate();
  const [data, setData] = useState(cardCategoryMasterData);
  const [drawer, setDrawer] = useState({ open: false, mode: 'add', row: null });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, row: null });

  const openAdd = () => setDrawer({ open: true, mode: 'add', row: null });
  const openEdit = (row) => setDrawer({ open: true, mode: 'edit', row });
  const openDelete = (row) => setDeleteDialog({ open: true, row });
  const openView = (row) => navigate('view', { state: row });

  const handleSave = (formData, mode) => {
    if (mode === 'add') {
      const newId = `CC${String(idCounter++).padStart(3,'0')}`;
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
    { accessorKey: 'id',           header: 'Category ID',   size: 110 },
    { accessorKey: 'code',         header: 'Code',           size: 130 },
    { accessorKey: 'name',         header: 'Category Name',  size: 190 },
    { accessorKey: 'module',       header: 'Module',         size: 100 },
    { accessorKey: 'displayOrder', header: 'Display Order',  size: 110 },
    { accessorKey: 'description',  header: 'Description',    size: 220 },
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
      title="Card Category Master"
      subtitle="Manage dashboard and report card category groupings"
      icon={<CategoryIcon />}
      breadcrumbs={[
        { label: 'Masters', href: '/super-admin/masters-configuration' },
        { label: 'Card Category Master' },
      ]}
    >
      {!drawer.open && (
        <MasterTable columns={columns} data={data} onAddNew={openAdd} />
      )}

      <MasterFormDrawer
        open={drawer.open}
        onClose={() => setDrawer(d => ({ ...d, open: false }))}
        mode={drawer.mode}
        config={cardCategoryMasterConfig}
        initialData={drawer.row}
        onSave={handleSave}
      />

      <MasterDeleteDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, row: null })}
        onConfirm={handleDeactivate}
        entityName="Card Category"
        recordName={deleteDialog.row?.name}
      />
    </MasterListingPage>
  );
}
