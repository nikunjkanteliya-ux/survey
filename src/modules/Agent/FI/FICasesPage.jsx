import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Menu,
  MenuItem,
  Checkbox,
} from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as VisibilityIcon,
  FilterList as FilterListIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';
import { mockCases } from '../../../los/mockCases';

export default function FICasesPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [fiTypeFilter, setFiTypeFilter] = useState('all');
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [selected, setSelected] = useState([]);

  // Get FI cases
  const fiCases = useMemo(() => {
    return mockCases.filter(c => c.module === 'FI');
  }, []);

  // Apply filters
  const filteredCases = useMemo(() => {
    let filtered = fiCases;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (c) =>
          c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.borrowerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.loanType.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }

    // FI Type filter
    if (fiTypeFilter !== 'all') {
      filtered = filtered.filter((c) => c.fiType === fiTypeFilter);
    }

    return filtered;
  }, [fiCases, searchQuery, statusFilter, fiTypeFilter]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(filteredCases.map((c) => c.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    const selectedIndex = selected.indexOf(id);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = [...selected, id];
    } else {
      newSelected = selected.filter((s) => s !== id);
    }

    setSelected(newSelected);
  };

  const getStatusColor = (status) => {
    const colors = {
      Pending: 'warning',
      'Agent Allocated': 'info',
      WIP: 'secondary',
      Completed: 'success',
      Rejected: 'error',
    };
    return colors[status] || 'default';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      High: 'error',
      Escalated: 'error',
      Normal: 'success',
      Low: 'default',
    };
    return colors[priority] || 'default';
  };

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight={800} color="#0d4689" gutterBottom>
            FI Cases
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Field Investigation case management
          </Typography>
        </Box>

        {/* Filters & Search */}
        <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
            <TextField
              size="small"
              placeholder="Search by ID, Name, Loan Type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 300, flexGrow: 1 }}
            />

            <TextField
              select
              size="small"
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              sx={{ minWidth: 150 }}
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Agent Allocated">Agent Allocated</MenuItem>
              <MenuItem value="WIP">WIP</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Rejected">Rejected</MenuItem>
            </TextField>

            <TextField
              select
              size="small"
              label="FI Type"
              value={fiTypeFilter}
              onChange={(e) => setFiTypeFilter(e.target.value)}
              sx={{ minWidth: 150 }}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="Residence">Residence</MenuItem>
              <MenuItem value="Valuation">Valuation</MenuItem>
              <MenuItem value="Legal">Legal</MenuItem>
              <MenuItem value="Office">Office</MenuItem>
              <MenuItem value="Business">Business</MenuItem>
            </TextField>

            <Tooltip title="Export Selected">
              <IconButton
                disabled={selected.length === 0}
                sx={{
                  bgcolor: selected.length > 0 ? '#EFF6FF' : 'transparent',
                  color: '#0d4689',
                }}
              >
                <DownloadIcon />
              </IconButton>
            </Tooltip>
          </Stack>

          {selected.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Chip
                label={`${selected.length} selected`}
                onDelete={() => setSelected([])}
                color="primary"
              />
            </Box>
          )}
        </Paper>

        {/* Table */}
        <TableContainer component={Paper} sx={{ borderRadius: 2, overflowX: 'auto' }}>
          <Table sx={{ minWidth: 900 }}>
            <TableHead sx={{ bgcolor: '#F8FAFC' }}>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox
                    indeterminate={selected.length > 0 && selected.length < filteredCases.length}
                    checked={filteredCases.length > 0 && selected.length === filteredCases.length}
                    onChange={handleSelectAll}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={700}>
                    Case ID
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={700}>
                    Borrower Name
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={700}>
                    Loan Type
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={700}>
                    Amount
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={700}>
                    FI Type
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={700}>
                    Location
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={700}>
                    Status
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={700}>
                    Priority
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Typography variant="subtitle2" fontWeight={700}>
                    Actions
                  </Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCases.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} align="center" sx={{ py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                      No cases found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Try adjusting your filters
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredCases
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((caseItem) => (
                    <TableRow
                      key={caseItem.id}
                      hover
                      sx={{
                        '&:hover': { bgcolor: '#F8FAFC' },
                        cursor: 'pointer',
                      }}
                    >
                      <TableCell padding="checkbox">
                        <Checkbox
                          checked={selected.indexOf(caseItem.id) !== -1}
                          onChange={() => handleSelectOne(caseItem.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={700} color="#0d4689">
                          {caseItem.id}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={600}>
                          {caseItem.borrowerName}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{caseItem.loanType}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={600}>
                          ₹{(caseItem.amount / 100000).toFixed(2)}L
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={caseItem.fiType}
                          size="small"
                          sx={{
                            bgcolor: '#EFF6FF',
                            color: '#0d4689',
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {caseItem.area}, {caseItem.city}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={caseItem.status}
                          color={getStatusColor(caseItem.status)}
                          size="small"
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={caseItem.priority}
                          color={getPriorityColor(caseItem.priority)}
                          size="small"
                          variant="outlined"
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => navigate(`/fi/tasks/${caseItem.id}`)}
                            sx={{
                              bgcolor: '#EFF6FF',
                              color: '#0d4689',
                              '&:hover': { bgcolor: '#DBEAFE' },
                            }}
                          >
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>

          <TablePagination
            component="div"
            count={filteredCases.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        </TableContainer>

        {/* Summary Stats */}
        <Paper sx={{ p: 3, mt: 3, borderRadius: 2 }}>
          <Typography variant="h6" fontWeight={700} color="#0d4689" gutterBottom>
            Summary
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={4} sx={{ mt: 2 }} alignItems={{ xs: 'flex-start', sm: 'center' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Total Cases
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#0d4689">
                {filteredCases.length}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Pending
              </Typography>
              <Typography variant="h5" fontWeight={800} color="warning.main">
                {filteredCases.filter((c) => c.status === 'Pending').length}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Completed
              </Typography>
              <Typography variant="h5" fontWeight={800} color="success.main">
                {filteredCases.filter((c) => c.status === 'Completed').length}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                High Priority
              </Typography>
              <Typography variant="h5" fontWeight={800} color="error.main">
                {filteredCases.filter((c) => c.priority === 'High').length}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
