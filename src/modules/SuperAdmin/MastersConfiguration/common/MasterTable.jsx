import { useMemo } from 'react';
import { Box, Tooltip, IconButton, Menu, MenuItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { MaterialReactTable } from 'material-react-table';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import RefreshIcon from '@mui/icons-material/Refresh';
import AddIcon from '@mui/icons-material/Add';
import TableChartIcon from '@mui/icons-material/TableChart';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { useState } from 'react';

const BTN = {
  bgcolor: '#fff',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  width: 38,
  height: 38,
  color: '#64748b',
  transition: 'all 0.2s',
};

export default function MasterTable({ columns, data, onAddNew, onRefresh }) {
  const [exportMenu, setExportMenu] = useState(null);

  const handleCSV = () => {
    const keys = data[0] ? Object.keys(data[0]) : [];
    const csv = [keys.join(','), ...data.map(r => keys.map(k => `"${r[k] ?? ''}"`).join(','))].join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'export.csv'; a.click(); setExportMenu(null);
  };

  return (
    <Box>
      <Menu anchorEl={exportMenu} open={Boolean(exportMenu)} onClose={() => setExportMenu(null)}
        PaperProps={{ sx: { borderRadius: 2, mt: 1, minWidth: 180 } }}>
        <MenuItem onClick={handleCSV}>
          <ListItemIcon><TableChartIcon fontSize="small" sx={{ color: '#059669' }} /></ListItemIcon>
          <ListItemText><Typography fontSize={13} fontWeight={700}>Export as CSV</Typography></ListItemText>
        </MenuItem>
        <MenuItem onClick={() => { alert('PDF export: integrate library (e.g. jsPDF)'); setExportMenu(null); }}>
          <ListItemIcon><PictureAsPdfIcon fontSize="small" sx={{ color: '#DC2626' }} /></ListItemIcon>
          <ListItemText><Typography fontSize={13} fontWeight={700}>Export as PDF</Typography></ListItemText>
        </MenuItem>
      </Menu>

      <MaterialReactTable
        columns={columns}
        data={data}
        enableRowSelection={true}
        enableGlobalFilter
        enableSorting
        enableHiding={false}
        enableColumnActions={false}
        enableDensityToggle={false}
        enableFullScreenToggle={false}
        enableColumnOrdering={false}
        initialState={{
          density: 'comfortable',
          showGlobalFilter: true,
          pagination: { pageSize: 10, pageIndex: 0 },
        }}
        renderTopToolbarCustomActions={() => (
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 0.5 }}>
            <Tooltip title="Export">
              <IconButton onClick={e => setExportMenu(e.currentTarget)} sx={{ ...BTN, '&:hover': { bgcolor: '#eff6ff', borderColor: '#0d4689', color: '#0d4689' } }}>
                <FileDownloadIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Refresh">
              <IconButton onClick={onRefresh || (() => window.location.reload())} sx={{ ...BTN, '&:hover': { bgcolor: '#f1f5f9', borderColor: '#475569', color: '#0f172a' } }}>
                <RefreshIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            {onAddNew && (
              <Tooltip title="Add New Record">
                <IconButton onClick={onAddNew}
                  sx={{ ...BTN, bgcolor: '#0d4689', color: '#fff', border: '1px solid #0d4689', '&:hover': { bgcolor: '#093a6e', borderColor: '#093a6e', transform: 'translateY(-1px)' } }}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        )}
        muiTablePaperProps={{ elevation: 0, sx: { boxShadow: 'none', border: 'none' } }}
        muiTableHeadCellProps={{
          sx: { bgcolor: '#f8fafc', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '11px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '12px', px: '16px', textTransform: 'uppercase', letterSpacing: '0.4px' },
        }}
        muiTableBodyCellProps={{
          sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 13, py: '10px', px: '16px', color: '#334155' }
        }}
        muiTableBodyRowProps={() => ({ sx: { '&:hover': { bgcolor: '#f8fafc' }, transition: '0.15s' } })}
        muiTopToolbarProps={{ sx: { bgcolor: 'white', borderBottom: '1px solid #f1f5f9', minHeight: 60, px: 2 } }}
        muiBottomToolbarProps={{ sx: { bgcolor: 'white', borderTop: '1px solid #f1f5f9' } }}
      />
    </Box>
  );
}
