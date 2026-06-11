import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  IconButton,
  Tooltip,
  Stack,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
} from '@mui/material';
import {
  Visibility,
  LocationOn,
  Send,
  RateReview,
  Search,
  SearchOff,
  Business,
  Home,
  Gavel,
  Forum,
  Security,
  Description,
  QuestionAnswer,
} from '@mui/icons-material';
import { mockCases } from '../../../los/mockCases';
import { listQueries, QueryStatus } from '../../../los/queries';
import { getUser } from '../../../los/rbac';
import toast from 'react-hot-toast';
import { emitAuditEvent } from '../../../los/audit';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

function getSafeUser() {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      return JSON.parse(localStorage.getItem('user') || '{}');
    } catch {
      return {};
    }
  }
  return {};
}

export default function FIAgentTasksPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showSearch, setShowSearch] = useState(false);
  const [submittedTasks, setSubmittedTasks] = useState([]);

  const user = getSafeUser();
  const agentId = user.agentId || 'FI_AGENT_1';

  // Get all tasks for these modules regardless of assigned agent
  const allTasks = useMemo(() => {
    return mockCases
      .filter((c) =>
        ['FI', 'Valuation', 'Legal', 'PD', 'FCU'].includes(c.module)
      )
      .map((task) => ({
        ...task,
        status: submittedTasks.includes(task.id) ? 'Submitted' : task.status,
        displayAmount: `₹${task.amount.toLocaleString('en-IN')}`,
        applicantName: task.borrowerName || 'N/A',
        applicationNo: task.id
      }));
  }, [agentId, submittedTasks]);

  // Get queries to this agent
  const queriesToMe = useMemo(() => {
    const allQueries = listQueries();
    // Filter open and responded queries
    return allQueries.filter(q =>
      (q.status === QueryStatus.OPEN || q.status === QueryStatus.RESPONDED) &&
      q.to !== 'COE' // Assuming queries directed to COE are not for agents
    );
  }, []);

  // Apply all filters
  const filteredTasks = useMemo(() => {
    let filtered = allTasks;

    // Tab filter
    if (activeTab === 'pending') {
      filtered = filtered.filter(t =>
        t.status === 'Pending' ||
        t.status === 'WIP' ||
        t.status === 'Agent Allocated' ||
        t.status === 'In-Progress' ||
        t.status === 'Unclaimed' ||
        t.status === 'Sampled'
      );
    } else if (activeTab === 'completed') {
      filtered = filtered.filter(t => t.status === 'Completed');
    }

    // Module filter
    if (moduleFilter !== 'All') {
      filtered = filtered.filter(t => t.module === moduleFilter);
    }

    // Type filter
    if (typeFilter !== 'All') {
      filtered = filtered.filter(t => t.fiType === typeFilter);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(t =>
        t.id.toLowerCase().includes(query) ||
        (t.applicantName && t.applicantName.toLowerCase().includes(query)) ||
        (t.city && t.city.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [allTasks, activeTab, moduleFilter, typeFilter, searchQuery]);

  // Get unique FI types
  const fiTypes = useMemo(() => {
    const types = new Set(allTasks.map(t => t.fiType).filter(Boolean));
    return ['All', ...Array.from(types)];
  }, [allTasks]);

  const getStatusColor = (status) => {
    const colors = {
      'Pending': { bgcolor: '#FEF3C7', color: '#92400E' },
      'WIP': { bgcolor: '#DBEAFE', color: '#1E40AF' },
      'Completed': { bgcolor: '#D1FAE5', color: '#065F46' },
      'Rejected': { bgcolor: '#FEE2E2', color: '#991B1B' },
      'Agent Allocated': { bgcolor: '#E0E7FF', color: '#3730A3' },
      'Submitted': { bgcolor: '#FEE2E2', color: '#991B1B' },
      'In-Progress': { bgcolor: '#DBEAFE', color: '#1E40AF' },
      'Unclaimed': { bgcolor: '#FEF3C7', color: '#92400E' },
      'Sampled': { bgcolor: '#DBEAFE', color: '#1E40AF' },
      'Query': { bgcolor: '#FEE2E2', color: '#991B1B' }
    };
    return colors[status] || { bgcolor: '#F3F4F6', color: '#374151' };
  };

  const getModuleBadgeColor = (module) => {
    const colors = {
      'FI': { bgcolor: '#DBEAFE', color: '#0d4689' },
      'Valuation': { bgcolor: '#F0FDF4', color: '#16a34a' },
      'Legal': { bgcolor: '#FDF2F8', color: '#db2777' },
      'PD': { bgcolor: '#FEF3C7', color: '#D97706' },
      'FCU': { bgcolor: '#FEE2E2', color: '#DC2626' }
    };
    return colors[module] || { bgcolor: '#F3F4F6', color: '#64748b' };
  };

  const getTypeIcon = (module, fiType) => {
    if (module === 'Legal' || fiType === 'Legal') return <Gavel sx={{ fontSize: 16 }} />;
    if (module === 'Valuation' || fiType === 'Valuation') return <Business sx={{ fontSize: 16 }} />;
    if (module === 'PD' || fiType === 'PD') return <Forum sx={{ fontSize: 16 }} />;
    if (module === 'FCU' || fiType === 'FCU') return <Security sx={{ fontSize: 16 }} />;
    if (fiType === 'Residence') return <Home sx={{ fontSize: 16 }} />;
    if (fiType === 'Office') return <Business sx={{ fontSize: 16 }} />;
    return <Description sx={{ fontSize: 16 }} />;
  };

  const pendingCount = allTasks.filter(t =>
    t.status === 'Pending' ||
    t.status === 'WIP' ||
    t.status === 'Agent Allocated' ||
    t.status === 'In-Progress' ||
    t.status === 'Unclaimed' ||
    t.status === 'Sampled'
  ).length;

  const completedCount = allTasks.filter(t => t.status === 'Completed').length;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#EFF1F5', pb: 4 }}>
      <SuperAdminPageHeader 
        title="My Tasks"
        subtitle="Manage your assigned cases and field investigations"
        icon={<Description />}
        breadcrumbs={[
          { label: 'Agent', href: '/fi/dashboard' },
          { label: 'My Tasks' }
        ]}
      />
      <Container maxWidth="xl" sx={{ mt: 3 }}>
        {/* Tabs with Filters */}
        <Card sx={{ mb: 3, borderRadius: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={activeTab}
              onChange={(_, newValue) => setActiveTab(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                px: 2,
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  minHeight: 48,
                  color: '#64748B'
                },
                '& .Mui-selected': {
                  color: '#0d4689 !important'
                }
              }}
            >
              <Tab label={`All (${allTasks.length})`} value="all" />
              <Tab label={`Pending (${pendingCount})`} value="pending" />
              <Tab label={`Completed (${completedCount})`} value="completed" />
              <Tab
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <QuestionAnswer sx={{ fontSize: 16 }} />
                    <span>Queries ({queriesToMe.length})</span>
                  </Stack>
                }
                value="queries"
              />
            </Tabs>
          </Box>

          {/* Filters Section */}
          <CardContent sx={{ p: 2, pt: 2.5 }}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="flex-start">
              {/* Toggle Search Button */}
              <Tooltip title={showSearch ? "Hide Search" : "Show Search"} arrow>
                <IconButton
                  onClick={() => setShowSearch(!showSearch)}
                  sx={{
                    bgcolor: showSearch ? '#0d4689' : '#F3F4F6',
                    color: showSearch ? 'white' : '#64748b',
                    '&:hover': {
                      bgcolor: showSearch ? '#0a3a6e' : '#E5E7EB'
                    }
                  }}
                >
                  {showSearch ? <Search /> : <SearchOff />}
                </IconButton>
              </Tooltip>

              {/* Conditional Search Bar */}
              {showSearch && (
                <TextField
                  placeholder="Search by ID, Name, or City"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  size="small"
                  sx={{ flex: 1 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: '#64748b', fontSize: 20 }} />
                      </InputAdornment>
                    ),
                    sx: { fontSize: '0.875rem' }
                  }}
                />
              )}

              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel sx={{ fontSize: '0.875rem' }}>Module</InputLabel>
                <Select
                  value={moduleFilter}
                  onChange={(e) => setModuleFilter(e.target.value)}
                  label="Module"
                  sx={{ fontSize: '0.875rem' }}
                >
                  <MenuItem value="All">All Modules</MenuItem>
                  <MenuItem value="FI">FI</MenuItem>
                  <MenuItem value="Valuation">Valuation</MenuItem>
                  <MenuItem value="Legal">Legal</MenuItem>
                  <MenuItem value="PD">PD</MenuItem>
                  <MenuItem value="FCU">FCU</MenuItem>
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel sx={{ fontSize: '0.875rem' }}>Type</InputLabel>
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  label="Type"
                  sx={{ fontSize: '0.875rem' }}
                >
                  {fiTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          </CardContent>
        </Card>

        {/* Queries View */}
        {activeTab === 'queries' ? (
          <Box>
            {queriesToMe.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 10, bgcolor: 'white', borderRadius: 2, mt: 3 }}>
                <QuestionAnswer sx={{ fontSize: 64, color: '#9CA3AF', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" fontWeight={500}>
                  No queries at the moment
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  You'll see queries raised on your cases here
                </Typography>
              </Box>
            ) : (
              <Stack spacing={2}>
                {queriesToMe.map((query) => {
                  const relatedCase = mockCases.find(c => c.id === query.caseId);
                  const statusColor = query.status === QueryStatus.OPEN
                    ? { bgcolor: '#FEE2E2', color: '#991B1B' }
                    : { bgcolor: '#FEF3C7', color: '#92400E' };

                  return (
                    <Card
                      key={query.id}
                      sx={{
                        borderRadius: 2,
                        border: '2px solid',
                        borderColor: query.status === QueryStatus.OPEN ? '#FCA5A5' : '#FDE047',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                        transition: 'all 0.2s',
                        '&:hover': {
                          boxShadow: '0 4px 16px rgba(13, 70, 137, 0.15)',
                          borderColor: '#0d4689'
                        },
                        cursor: 'pointer'
                      }}
                      onClick={() => navigate(`/fi/tasks/${query.caseId}?tab=queries`)}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="start" sx={{ mb: 2 }}>
                          <Box sx={{ flex: 1 }}>
                            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                              <QuestionAnswer sx={{ fontSize: 20, color: '#0d4689' }} />
                              <Typography variant="h6" fontWeight={700} color="#1F2937">
                                {query.subject}
                              </Typography>
                            </Stack>
                            <Typography variant="caption" color="text.secondary">
                              Case: {query.caseId} • To: {query.to}
                            </Typography>
                          </Box>
                          <Chip
                            label={query.status}
                            size="small"
                            sx={{
                              ...statusColor,
                              fontWeight: 700,
                              fontSize: '0.7rem',
                              height: 24
                            }}
                          />
                        </Stack>

                        <Box sx={{ bgcolor: '#F9FAFB', p: 2, borderRadius: 2, mb: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            {query.thread?.[0]?.message || 'No message'}
                          </Typography>
                        </Box>

                        {relatedCase && (
                          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2 }}>
                            <Box>
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                                Borrower
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {relatedCase.borrowerName}
                              </Typography>
                            </Box>
                            <Box>
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                                Module
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {relatedCase.module}
                              </Typography>
                            </Box>
                            <Box>
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                                Query Age
                              </Typography>
                              <Typography variant="body2" fontWeight={600} color="error.main">
                                {(() => {
                                  const hours = Math.floor((new Date() - new Date(query.createdAt)) / (1000 * 60 * 60));
                                  return hours < 24 ? `${hours}h ago` : `${Math.floor(hours / 24)}d ago`;
                                })()}
                              </Typography>
                            </Box>
                          </Box>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </Stack>
            )}
          </Box>
        ) : (
          /* Task Cards Grid - CSS Grid with Auto-Fill */
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(auto-fill, minmax(280px, 1fr))'
              },
              gap: 3,
              width: '100%'
            }}
          >
            {filteredTasks.map((task) => {
              const moduleBadge = getModuleBadgeColor(task.module);
              const typeIcon = getTypeIcon(task.module, task.fiType);

              return (
                <Box key={task.id} sx={{ display: 'flex' }}>
                  <Card
                    sx={{
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 2,
                      border: '1px solid #E5E7EB',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                      transition: 'all 0.2s ease-in-out',
                      '&:hover': {
                        boxShadow: '0 4px 12px rgba(13, 70, 137, 0.15)',
                        borderColor: '#0d4689'
                      }
                    }}
                  >
                    {/* Card Header - Fixed Height */}
                    <Box
                      sx={{
                        p: 2,
                        bgcolor: '#F9FAFB',
                        borderBottom: '1px solid #E5E7EB',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        minHeight: '64px'
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box
                          sx={{
                            ...moduleBadge,
                            p: 0.5,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          {typeIcon}
                        </Box>
                        <Typography variant="subtitle2" fontWeight={700} color="#0d4689" sx={{ letterSpacing: '0.02em' }}>
                          {task.id}
                        </Typography>
                      </Stack>
                      <Chip
                        label={task.status}
                        size="small"
                        sx={{
                          ...getStatusColor(task.status),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          height: 22,
                          borderRadius: 1
                        }}
                      />
                    </Box>

                    {/* Card Content - Flex Grow to Push Actions to Bottom */}
                    <CardContent
                      sx={{
                        p: 2,
                        flexGrow: 1,
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                    >
                      {/* Module Badge */}
                      <Chip
                        label={task.module}
                        size="small"
                        sx={{
                          ...moduleBadge,
                          fontWeight: 700,
                          fontSize: '0.65rem',
                          height: 20,
                          width: 'fit-content',
                          mb: 1.5
                        }}
                      />

                      {/* Borrower Details */}
                      <Typography
                        variant="subtitle1"
                        fontWeight={700}
                        sx={{
                          mb: 1.5,
                          color: '#1F2937',
                          lineHeight: 1.3
                        }}
                      >
                        {task.applicantName}
                      </Typography>

                      {/* Details Grid - Takes remaining space */}
                      <Stack spacing={1.2} sx={{ flexGrow: 1 }}>
                        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                          <Box>
                            <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 500, display: 'block', mb: 0.3 }}>
                              Applicant Name
                            </Typography>
                            <Typography variant="body2" fontWeight={600} sx={{ color: '#374151', fontSize: '0.8rem' }}>
                              {task.applicantName}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 500, display: 'block', mb: 0.3 }}>
                              Loan Type
                            </Typography>
                            <Typography variant="body2" fontWeight={600} sx={{ color: '#374151', fontSize: '0.8rem' }}>
                              {task.loanType}
                            </Typography>
                          </Box>
                        </Box>

                        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                          <Box>
                            <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 500, display: 'block', mb: 0.3 }}>
                              Amount
                            </Typography>
                            <Typography variant="body2" fontWeight={700} sx={{ color: '#059669', fontSize: '0.8rem' }}>
                              {task.displayAmount}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 500, display: 'block', mb: 0.3 }}>
                              {task.module} Type
                            </Typography>
                            <Typography variant="body2" fontWeight={600} sx={{ color: '#374151', fontSize: '0.8rem' }}>
                              {task.fiType || 'Standard'}
                            </Typography>
                          </Box>
                        </Box>

                        <Box>
                          <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 500, display: 'block', mb: 0.3 }}>
                            Location
                          </Typography>
                          <Stack direction="row" alignItems="center" spacing={0.5}>
                            <LocationOn sx={{ fontSize: 13, color: '#9CA3AF' }} />
                            <Typography variant="body2" fontWeight={600} sx={{ color: '#374151', fontSize: '0.8rem' }}>
                              {task.area}, {task.city} {task.pincode}
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>
                    </CardContent>

                    {/* Card Actions - Fixed at Bottom */}
                    <Box
                      sx={{
                        p: 1.5,
                        borderTop: '1px solid #F3F4F6',
                        bgcolor: '#FAFAFA',
                        display: 'flex',
                        justifyContent: 'space-around',
                        alignItems: 'center',
                        minHeight: '56px'
                      }}
                    >
                      <Tooltip title="View Details" arrow>
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/fi/tasks/${task.id}`)}
                          sx={{
                            color: '#0d4689',
                            '&:hover': {
                              bgcolor: '#EEF2FF',
                              color: '#0d4689'
                            }
                          }}
                        >
                          <Visibility sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Review Form" arrow>
                        <IconButton
                          size="small"
                          onClick={() => {
                            // Open the appropriate form based on task module for review/edit
                            const formRoutes = {
                              FI: `/fi/form/${task.id}`,
                              Valuation: `/fi/valuation-form/${task.id}`,
                              Legal: `/fi/legal-form/${task.id}`,
                              PD: `/fi/pd-form/${task.id}`,
                              FCU: `/fi/fcu-form/${task.id}`
                            };
                            const route = formRoutes[task.module] || `/fi/form/${task.id}`;
                            window.open(route, '_blank');
                          }}
                          sx={{
                            color: '#F59E0B',
                            '&:hover': {
                              bgcolor: '#FEF3C7',
                              color: '#D97706'
                            }
                          }}
                        >
                          <RateReview sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Submit Form" arrow>
                        <IconButton
                          size="small"
                          onClick={() => {
                            // Submit the form - update status and emit audit event
                            // Emit audit event
                            emitAuditEvent({
                              caseId: task.id,
                              action: `${task.module}_VERIFICATION_SUBMITTED`,
                              meta: {
                                module: task.module,
                                borrower: task.borrowerName,
                                submittedBy: 'FI_AGENT_1',
                                submittedAt: new Date().toISOString()
                              }
                            });

                            // Show success toast
                            toast.success(`Verification for ${task.borrowerName} sent to agency!`);

                            // Update local state to reflect submission without reloading
                            setSubmittedTasks(prev => [...prev, task.id]);
                          }}
                          sx={{
                            color: '#059669',
                            '&:hover': {
                              bgcolor: '#D1FAE5',
                              color: '#047857'
                            }
                          }}
                        >
                          <Send sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Card>
                </Box>
              );
            })}
          </Box>
        )}

        {/* Empty State */}
        {activeTab !== 'queries' && filteredTasks.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 10, bgcolor: 'white', borderRadius: 2, mt: 3 }}>
            <Typography variant="h6" color="text.secondary" fontWeight={500}>
              No tasks found for this filter
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {searchQuery || moduleFilter !== 'All' || typeFilter !== 'All'
                ? 'Try adjusting your filters'
                : activeTab === 'pending'
                  ? 'No pending tasks at the moment'
                  : activeTab === 'completed'
                    ? 'No completed tasks yet'
                    : "You don't have any assigned tasks yet"}
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}
