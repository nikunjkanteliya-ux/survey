import { useState } from 'react';
import {
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Snackbar,
  Alert,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import DescriptionIcon from '@mui/icons-material/Description';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import TableViewIcon from '@mui/icons-material/TableView';

/**
 * ExportButton Component
 * Reusable export button with Excel/PDF options
 * Used across FI, FCU, and PD modules for report downloads
 * 
 * @param {Array} data - Cases to export
 * @param {Function} exportFunction - Export function (exportFIReport, exportFCUReport, etc.)
 * @param {String} bucket - Bucket name (Pending, History, etc.)
 * @param {Boolean} disabled - Disable button if no data
 */
export default function ExportButton({ data = [], exportFunction, bucket, disabled = false }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  const open = Boolean(anchorEl);
  
  const handleClick = (event) => {
    if (data.length === 0) {
      setSnackbar({
        open: true,
        message: 'No data to export',
        severity: 'warning',
      });
      return;
    }
    setAnchorEl(event.currentTarget);
  };
  
  const handleClose = () => {
    setAnchorEl(null);
  };
  
  const handleExport = async (format) => {
    setExporting(true);
    handleClose();
    
    try {
      const result = await exportFunction(data, bucket, format);
      
      if (result.success) {
        setSnackbar({
          open: true,
          message: `Successfully exported ${result.count} cases to ${format.toUpperCase()}`,
          severity: 'success',
        });
      } else {
        throw new Error(result.error || 'Export failed');
      }
    } catch (error) {
      console.error('Export error:', error);
      setSnackbar({
        open: true,
        message: `Export failed: ${error.message}`,
        severity: 'error',
      });
    } finally {
      setExporting(false);
    }
  };
  
  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };
  
  return (
    <>
      <Button
        variant="outlined"
        startIcon={exporting ? <CircularProgress size={16} /> : <DownloadIcon />}
        onClick={handleClick}
        disabled={disabled || exporting || data.length === 0}
        sx={{
          borderColor: '#0d4689',
          color: '#0d4689',
          '&:hover': {
            borderColor: '#0d4689',
            backgroundColor: 'rgba(13, 70, 137, 0.04)',
          },
        }}
      >
        {exporting ? 'Exporting...' : 'Download Report'}
      </Button>
      
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 200,
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
          },
        }}
      >
        <MenuItem onClick={() => handleExport('excel')}>
          <ListItemIcon>
            <TableViewIcon fontSize="small" sx={{ color: '#10b981' }} />
          </ListItemIcon>
          <ListItemText>
            Export to Excel
            <br />
            <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
              {data.length} cases • XLSX format
            </span>
          </ListItemText>
        </MenuItem>
        
        <MenuItem onClick={() => handleExport('pdf')}>
          <ListItemIcon>
            <PictureAsPdfIcon fontSize="small" sx={{ color: '#ef4444' }} />
          </ListItemIcon>
          <ListItemText>
            Export to PDF
            <br />
            <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
              {data.length} cases • PDF format
            </span>
          </ListItemText>
        </MenuItem>
      </Menu>
      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
