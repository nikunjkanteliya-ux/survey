import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  Card,
  CardContent,
  Stack,
  Chip,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Search,
  SearchOff,
  Assignment,
  CheckCircle,
  PlayArrow,
  QuestionAnswer,
  Visibility,
  AccessTime,
  Star
} from '@mui/icons-material';
import { mockCases } from '../../../los/mockCases';
import { listQueries, QueryStatus } from '../../../los/queries';
import { getUser } from '../../../los/rbac';
import toast from 'react-hot-toast';

export default function FCUTasksPage() {
  const navigate = useNavigate();
  const user = getUser();
  const [activeTab, setActiveTab] = useState('unclaimed');
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Get FCU cases
  const fcuCases = useMemo(() => {
    return mockCases
      .filter(c => c.module === 'FCU')
      .map(c => ({
        ...c,
        status: c.status || 'unclaimed', // unclaimed, sampled, completed
        assignedTo: c.assignedTo || null,
        sampledDate: c.sampledDate || null,
        completedDate: c.completedDate || null
      }));
  }, []);

  // Get queries for FCU module
  const fcuQueries = useMemo(() => {
    const allQueries = listQueries();
    return allQueries.filter(q => 
      (q.status === QueryStatus.OPEN || q.status === QueryStatus.RESPONDED) &&
      fcuCases.some(c => c.id === q.caseId)
    );
  }, [fcuCases]);

  // Filter cases by status
  const unclaimedCases = useMemo(() => 
    fcuCases.filter(c => c.status === 'unclaimed' || !c.assignedTo),
    [fcuCases]
  );

  const sampledCases = useMemo(() => 
    fcuCases.filter(c => c.status === 'sampled' && c.assignedTo === user?.username),
    [fcuCases, user]
  );

  const historyCases = useMemo(() => 
    fcuCases.filter(c => c.status === 'completed' && c.assignedTo === user?.username),
    [fcuCases, user]
  );

  // Search filter
  const filteredCases = useMemo(() => {
    let cases = [];
    
    if (activeTab === 'unclaimed') cases = unclaimedCases;
    else if (activeTab === 'sampled') cases = sampledCases;
    else if (activeTab === 'history') cases = historyCases;
    else if (activeTab === 'queries') return fcuQueries;

    if (!searchTerm) return cases;

    return cases.filter(c =>
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.borrowerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.city?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [activeTab, unclaimedCases, sampledCases, historyCases, fcuQueries, searchTerm]);

  const handleClaimCase = (caseId) => {
    // In real implementation, this would update the backend
    toast.success(`Case ${caseId} claimed successfully! Opening verification form...`);
    setTimeout(() => navigate(`/fcu/form/${caseId}`), 1000);
  };

  const handleContinueWork = (caseId) => {
    navigate(`/fcu/form/${caseId}`);
  };

  const handleViewCase = (caseId) => {
    navigate(`/fcu/cases/${caseId}`);
  };

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'unclaimed': return { bgcolor: '#FEF3C7', color: '#92400E' };
      case 'sampled': return { bgcolor: '#DBEAFE', color: '#1E40AF' };
      case 'completed': return { bgcolor: '#D1FAE5', color: '#065F46' };
      case 'pending': return { bgcolor: '#FEE2E2', color: '#991B1B' };
      default: return { bgcolor: '#F3F4F6', color: '#1F2937' };
    }
  };

  return (
    <Box sx={{ bgcolor: '#F9FAFB', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
            <Box>
              <Typography variant="h4" fontWeight={900} color="#1F2937">
                My FCU Tasks
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Document verification and compliance workflow
              </Typography>
            </Box>
            
            {/* Search Toggle */}
            <IconButton 
              onClick={() => setSearchVisible(!searchVisible)}
              sx={{ 
                bgcolor: searchVisible ? '#0d4689' : 'white',
                color: searchVisible ? 'white' : '#0d4689',
                border: '2px solid #0d4689',
                '&:hover': { 
                  bgcolor: searchVisible ? '#0a3a6f' : '#EFF6FF',
                  borderColor: '#0a3a6f'
                }
              }}
            >
              {searchVisible ? <SearchOff /> : <Search />}
            </IconButton>
          </Stack>

          {/* Search Bar */}
          {searchVisible && (
            <TextField
              fullWidth
              placeholder="Search by Case ID, Borrower Name, or City..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: '#9CA3AF' }} />
                  </InputAdornment>
                )
              }}
              sx={{
                mt: 2,
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'white',
                  borderRadius: 2
                }
              }}
            />
          )}
        </Box>

        {/* Tabs */}
        <Card sx={{ mb: 3, borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <CardContent sx={{ p: 0 }}>
            <Tabs
              value={activeTab}
              onChange={(e, newValue) => setActiveTab(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                px: 2,
                '& .MuiTab-root': {
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  textTransform: 'none',
                  minHeight: 64
                },
                '& .Mui-selected': {
                  color: '#0d4689'
                },
                '& .MuiTabs-indicator': {
                  bgcolor: '#0d4689',
                  height: 3
                }
              }}
            >
              <Tab 
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Star sx={{ fontSize: 18 }} />
                    <span>Unclaimed ({unclaimedCases.length})</span>
                  </Stack>
                } 
                value="unclaimed" 
              />
              <Tab 
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <PlayArrow sx={{ fontSize: 18 }} />
                    <span>Sampled ({sampledCases.length})</span>
                  </Stack>
                } 
                value="sampled" 
              />
              <Tab 
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircle sx={{ fontSize: 18 }} />
                    <span>History ({historyCases.length})</span>
                  </Stack>
                } 
                value="history" 
              />
              <Tab 
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <QuestionAnswer sx={{ fontSize: 18 }} />
                    <span>Queries ({fcuQueries.length})</span>
                  </Stack>
                } 
                value="queries" 
              />
            </Tabs>
          </CardContent>
        </Card>

        {/* Content Area */}
        {activeTab === 'queries' ? (
          /* Queries Tab */
          <Box>
            {fcuQueries.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 10, bgcolor: 'white', borderRadius: 2 }}>
                <QuestionAnswer sx={{ fontSize: 64, color: '#9CA3AF', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" fontWeight={500}>
                  No queries at the moment
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  You'll see queries raised on FCU cases here
                </Typography>
              </Box>
            ) : (
              <Stack spacing={2}>
                {fcuQueries.map((query) => {
                  const relatedCase = fcuCases.find(c => c.id === query.caseId);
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
                      onClick={() => navigate(`/fcu/cases/${query.caseId}?tab=queries`)}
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
                                Loan Amount
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                ₹{relatedCase.amount?.toLocaleString()}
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
          /* Cases Grid */
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)'
            },
            gap: 3
          }}>
            {filteredCases.length === 0 ? (
              <Box sx={{ gridColumn: '1 / -1', textAlign: 'center', py: 10, bgcolor: 'white', borderRadius: 2 }}>
                <Assignment sx={{ fontSize: 64, color: '#9CA3AF', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" fontWeight={500}>
                  {activeTab === 'unclaimed' && 'No unclaimed cases available'}
                  {activeTab === 'sampled' && 'No sampled cases in progress'}
                  {activeTab === 'history' && 'No completed cases yet'}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {activeTab === 'unclaimed' && 'New cases will appear here when assigned'}
                  {activeTab === 'sampled' && 'Claim cases from Unclaimed tab to start working'}
                  {activeTab === 'history' && 'Completed cases will be archived here'}
                </Typography>
              </Box>
            ) : (
              filteredCases.map((caseItem) => (
                <Card
                  key={caseItem.id}
                  sx={{
                    borderRadius: 2,
                    border: '1px solid #E5E7EB',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    transition: 'all 0.2s',
                    '&:hover': {
                      boxShadow: '0 8px 20px rgba(13, 70, 137, 0.12)',
                      borderColor: '#0d4689'
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="start" mb={2}>
                      <Box>
                        <Typography variant="h6" fontWeight={700} color="#1F2937" mb={0.5}>
                          {caseItem.id}
                        </Typography>
                        <Chip 
                          label={caseItem.status?.toUpperCase() || 'UNCLAIMED'} 
                          size="small"
                          sx={{
                            ...getStatusColor(caseItem.status),
                            fontWeight: 700,
                            fontSize: '0.7rem'
                          }}
                        />
                      </Box>
                      {activeTab === 'sampled' && (
                        <Tooltip title="In Progress">
                          <AccessTime sx={{ color: '#F59E0B', fontSize: 24 }} />
                        </Tooltip>
                      )}
                    </Stack>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                        Borrower
                      </Typography>
                      <Typography variant="body1" fontWeight={600} color="#374151">
                        {caseItem.borrowerName}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                          Amount
                        </Typography>
                        <Typography variant="body2" fontWeight={700} color="#0d4689">
                          ₹{caseItem.amount?.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                          City
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {caseItem.city}
                        </Typography>
                      </Box>
                    </Box>

                    {activeTab === 'unclaimed' && (
                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<PlayArrow />}
                        onClick={() => handleClaimCase(caseItem.id)}
                        sx={{
                          bgcolor: '#0d4689',
                          fontWeight: 700,
                          py: 1.2,
                          '&:hover': { bgcolor: '#0a3a6f' }
                        }}
                      >
                        Claim & Start Verification
                      </Button>
                    )}

                    {activeTab === 'sampled' && (
                      <Stack spacing={1}>
                        <Button
                          fullWidth
                          variant="contained"
                          startIcon={<Assignment />}
                          onClick={() => handleContinueWork(caseItem.id)}
                          sx={{
                            bgcolor: '#0d4689',
                            fontWeight: 700,
                            py: 1.2,
                            '&:hover': { bgcolor: '#0a3a6f' }
                          }}
                        >
                          Continue Verification
                        </Button>
                      </Stack>
                    )}

                    {activeTab === 'history' && (
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<Visibility />}
                        onClick={() => handleViewCase(caseItem.id)}
                        sx={{
                          borderColor: '#0d4689',
                          color: '#0d4689',
                          fontWeight: 700,
                          py: 1.2,
                          '&:hover': { 
                            borderColor: '#0a3a6f',
                            bgcolor: '#EFF6FF'
                          }
                        }}
                      >
                        View Report
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}
