import { useState, useMemo } from 'react';
import {
  Box, Typography, Stack, Paper, Button, IconButton, Tooltip, Dialog, DialogTitle, DialogContent, DialogActions, RadioGroup, FormControlLabel, Radio, Select, MenuItem, InputLabel, FormControl
} from '@mui/material';
import { Refresh, AssignmentInd, AutoMode, PersonSearch } from '@mui/icons-material';
import { MaterialReactTable } from 'material-react-table';

export default function Allocation() {
  const [rowSelection, setRowSelection] = useState({});
  const [allocateModalOpen, setAllocateModalOpen] = useState(false);
  const [allocateMethod, setAllocateMethod] = useState('auto');
  const [allocationStep, setAllocationStep] = useState(1);
  const [selectedAssignee, setSelectedAssignee] = useState('');

  // mock data for allocation
  const mockUnassignedCases = useMemo(() => [
    { id: 'CASE-001', borrower: 'Rahul Desai', module: 'FI', amount: '₹12.5L', status: 'Unassigned', priority: 'High' },
    { id: 'CASE-002', borrower: 'Sneha Patil', module: 'PD', amount: '₹45.0L', status: 'Unassigned', priority: 'Medium' },
    { id: 'CASE-003', borrower: 'Amit Sharma', module: 'FCU', amount: '₹5.0L', status: 'Unassigned', priority: 'Low' },
  ], []);

  const columns = useMemo(() => [
    { accessorKey: 'id', header: 'Case ID', size: 100 },
    { accessorKey: 'borrower', header: 'Borrower', size: 150 },
    { accessorKey: 'module', header: 'Module', size: 100 },
    { accessorKey: 'amount', header: 'Amount', size: 100 },
    { accessorKey: 'priority', header: 'Priority', size: 100 },
    { accessorKey: 'status', header: 'Status', size: 120 },
  ], []);

  const handleAllocateSubmit = () => {
    if (allocationStep === 1) {
      if (allocateMethod === 'auto') {
        alert(`Successfully Auto-Allocated ${Object.keys(rowSelection).length} cases based on capacity rules! (Toast notification to be added)`);
        setAllocateModalOpen(false);
        setRowSelection({});
        setAllocationStep(1);
      } else {
        setAllocationStep(2);
      }
    } else if (allocationStep === 2) {
      if (!selectedAssignee) {
        alert('Please select an assignee first.');
        return;
      }
      alert(`Successfully assigned ${Object.keys(rowSelection).length} cases to ${selectedAssignee}! (Toast notification to be added)`);
      setAllocateModalOpen(false);
      setRowSelection({});
      setAllocationStep(1);
      setSelectedAssignee('');
    }
  };

  const handleClose = () => {
    setAllocateModalOpen(false);
    setAllocationStep(1);
    setSelectedAssignee('');
  };

  return (
    <Box>
      <Paper sx={{ borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.04)', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
        <MaterialReactTable
          columns={columns}
          data={mockUnassignedCases}
          enableRowSelection
          onRowSelectionChange={setRowSelection}
          state={{ rowSelection }}
          enableStickyHeader
          initialState={{ pagination: { pageSize: 10, pageIndex: 0 } }}
          muiTableContainerProps={{ sx: { height: 'calc(100vh - 350px)' } }}
          muiTopToolbarProps={{ sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } }}
          muiTableHeadCellProps={{ sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' } }}
          muiTableBodyCellProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 12 } }}
          muiTablePaperProps={{ elevation: 0, sx: { boxShadow: 'none' } }}
          renderTopToolbarCustomActions={({ table }) => (
            <Stack direction="row" spacing={2} alignItems="center">
              <Tooltip title={`Allocate Selected (${Object.keys(rowSelection).length})`}>
                <span>
                  <IconButton
                    disabled={Object.keys(rowSelection).length === 0}
                    onClick={() => setAllocateModalOpen(true)}
                    sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689', '&:disabled': { color: '#cbd5e1' } }}
                  >
                    <AssignmentInd sx={{ fontSize: 20 }} />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title="Refresh Allocation Cases">
                <IconButton onClick={() => window.location.reload()} sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689' }}>
                  <Refresh sx={{ fontSize: 20 }} />
                </IconButton>
              </Tooltip>
            </Stack>
          )}
        />
      </Paper>

      <Dialog open={allocateModalOpen} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, fontFamily: '"Poppins",sans-serif', color: '#0f172a' }}>
          {allocationStep === 1 ? 'Allocate Cases' : 'Manual Assignment'}
        </DialogTitle>
        <DialogContent dividers>
          {allocationStep === 1 && (
            <>
              <Typography sx={{ mb: 2, color: '#64748b', fontFamily: '"Poppins",sans-serif', fontSize: 14 }}>
                Choose how you want to allocate the <strong>{Object.keys(rowSelection).length}</strong> selected cases.
              </Typography>
              <RadioGroup value={allocateMethod} onChange={(e) => setAllocateMethod(e.target.value)}>
                <Paper variant="outlined" sx={{ p: 2, mb: 2, cursor: 'pointer', bgcolor: allocateMethod === 'auto' ? '#eff6ff' : '#fff', borderColor: allocateMethod === 'auto' ? '#0d4689' : '#e2e8f0' }} onClick={() => setAllocateMethod('auto')}>
                  <FormControlLabel value="auto" control={<Radio color="primary" />} label={<Typography fontWeight={700} fontFamily='"Poppins",sans-serif'><AutoMode sx={{ verticalAlign: 'middle', mr: 1, fontSize: 20 }}/>Auto Allocate</Typography>} />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>System will distribute workload based on capacity and branch mapping rules.</Typography>
                </Paper>
                <Paper variant="outlined" sx={{ p: 2, cursor: 'pointer', bgcolor: allocateMethod === 'manual' ? '#eff6ff' : '#fff', borderColor: allocateMethod === 'manual' ? '#0d4689' : '#e2e8f0' }} onClick={() => setAllocateMethod('manual')}>
                  <FormControlLabel value="manual" control={<Radio color="primary" />} label={<Typography fontWeight={700} fontFamily='"Poppins",sans-serif'><PersonSearch sx={{ verticalAlign: 'middle', mr: 1, fontSize: 20 }}/>Manual Assign</Typography>} />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>Manually select an agency or staff member for these cases.</Typography>
                </Paper>
              </RadioGroup>
            </>
          )}

          {allocationStep === 2 && (
            <Box sx={{ py: 2 }}>
              <Typography sx={{ mb: 3, color: '#64748b', fontFamily: '"Poppins",sans-serif', fontSize: 14 }}>
                Select a Staff Member or Agency to assign the <strong>{Object.keys(rowSelection).length}</strong> cases.
              </Typography>
              <FormControl fullWidth>
                <InputLabel sx={{ fontFamily: '"Poppins",sans-serif' }}>Assignee</InputLabel>
                <Select
                  value={selectedAssignee}
                  label="Assignee"
                  onChange={(e) => setSelectedAssignee(e.target.value)}
                  sx={{ fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}
                >
                  <MenuItem value="Ramesh Singh (Branch Manager)">Ramesh Singh (Branch Manager)</MenuItem>
                  <MenuItem value="Sneha Patil (Credit Officer)">Sneha Patil (Credit Officer)</MenuItem>
                  <MenuItem value="Neha Gupta (Risk Analyst)">Neha Gupta (Risk Analyst)</MenuItem>
                  <MenuItem value="Agency_001 (External)">Agency_001 (External)</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          {allocationStep === 1 ? (
            <Button onClick={handleClose} sx={{ fontWeight: 700, textTransform: 'none', color: '#64748b' }}>Cancel</Button>
          ) : (
            <Button onClick={() => setAllocationStep(1)} sx={{ fontWeight: 700, textTransform: 'none', color: '#64748b' }}>Back</Button>
          )}
          <Button onClick={handleAllocateSubmit} variant="contained" sx={{ bgcolor: '#0d4689', fontWeight: 700, textTransform: 'none' }}>
            {allocationStep === 1 && allocateMethod === 'manual' ? 'Next' : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
