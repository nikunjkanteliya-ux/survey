import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Chip,
  Button,
  Divider,
  Stack,
  Avatar,
  Paper
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import InfoIcon from '@mui/icons-material/Info';

import { listQueries, QueryStatus } from '../los/queries';

/**
 * QueriesPanel Component
 * 
 * Displays queries in a drawer similar to NotificationPanel
 * 
 * @param {boolean} open - Drawer open state
 * @param {Function} onClose - Close handler
 */
export default function QueriesPanel({ open, onClose }) {
  const navigate = useNavigate();
  const [queries, setQueries] = useState([]);
  const [filter, setFilter] = useState('all'); // all, open, resolved

  useEffect(() => {
    if (open) {
      loadQueries();
    }
  }, [open, filter]);

  const loadQueries = () => {
    const allQueries = listQueries();
    
    if (filter === 'open') {
      setQueries(allQueries.filter(q => q.status === QueryStatus.OPEN || q.status === QueryStatus.RESPONDED));
    } else if (filter === 'resolved') {
      setQueries(allQueries.filter(q => q.status === QueryStatus.RESOLVED || q.status === QueryStatus.CLOSED));
    } else {
      setQueries(allQueries);
    }
  };

  const handleQueryClick = (query) => {
    // Navigate to the case with query context
    if (query.caseId) {
      navigate(`/fi/tasks/${query.caseId}?tab=queries`);
      onClose();
    }
  };

  const getStatusColor = (status) => {
    const colorMap = {
      [QueryStatus.OPEN]: 'error',
      [QueryStatus.RESPONDED]: 'warning',
      [QueryStatus.RESOLVED]: 'success',
      [QueryStatus.CLOSED]: 'default'
    };
    return colorMap[status] || 'default';
  };

  const getStatusIcon = (status) => {
    const iconMap = {
      [QueryStatus.OPEN]: <HourglassEmptyIcon color="error" />,
      [QueryStatus.RESPONDED]: <InfoIcon color="warning" />,
      [QueryStatus.RESOLVED]: <CheckCircleIcon color="success" />,
      [QueryStatus.CLOSED]: <CheckCircleIcon color="action" />
    };
    return iconMap[status] || <QuestionAnswerIcon />;
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date() - date) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    
    return date.toLocaleDateString();
  };

  const openQueriesCount = queries.filter(
    q => q.status === QueryStatus.OPEN || q.status === QueryStatus.RESPONDED
  ).length;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: { xs: '100%', sm: 420 } }
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider', bgcolor: '#0d4689' }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" alignItems="center" spacing={1}>
              <QuestionAnswerIcon sx={{ color: 'white' }} />
              <Typography variant="h6" sx={{ color: 'white' }}>Queries</Typography>
              {openQueriesCount > 0 && (
                <Chip 
                  label={openQueriesCount} 
                  size="small" 
                  sx={{ bgcolor: 'white', color: '#0d4689', fontWeight: 700 }}
                />
              )}
            </Stack>
            <IconButton onClick={onClose} size="small" sx={{ color: 'white' }}>
              <CloseIcon />
            </IconButton>
          </Stack>

          {/* Filter Buttons */}
          <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
            <Button
              size="small"
              variant={filter === 'all' ? 'contained' : 'outlined'}
              onClick={() => setFilter('all')}
              sx={{
                color: filter === 'all' ? '#0d4689' : 'white',
                bgcolor: filter === 'all' ? 'white' : 'transparent',
                borderColor: 'white',
                '&:hover': {
                  bgcolor: filter === 'all' ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.1)',
                  borderColor: 'white'
                }
              }}
            >
              All
            </Button>
            <Button
              size="small"
              variant={filter === 'open' ? 'contained' : 'outlined'}
              onClick={() => setFilter('open')}
              sx={{
                color: filter === 'open' ? '#0d4689' : 'white',
                bgcolor: filter === 'open' ? 'white' : 'transparent',
                borderColor: 'white',
                '&:hover': {
                  bgcolor: filter === 'open' ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.1)',
                  borderColor: 'white'
                }
              }}
            >
              Open ({openQueriesCount})
            </Button>
            <Button
              size="small"
              variant={filter === 'resolved' ? 'contained' : 'outlined'}
              onClick={() => setFilter('resolved')}
              sx={{
                color: filter === 'resolved' ? '#0d4689' : 'white',
                bgcolor: filter === 'resolved' ? 'white' : 'transparent',
                borderColor: 'white',
                '&:hover': {
                  bgcolor: filter === 'resolved' ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.1)',
                  borderColor: 'white'
                }
              }}
            >
              Resolved
            </Button>
          </Stack>
        </Box>

        {/* Queries List */}
        <Box sx={{ flex: 1, overflow: 'auto', bgcolor: '#f5f7fa' }}>
          {queries.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <QuestionAnswerIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
              <Typography variant="body2" color="text.secondary">
                {filter === 'open' ? 'No open queries' : filter === 'resolved' ? 'No resolved queries' : 'No queries'}
              </Typography>
            </Box>
          ) : (
            <List sx={{ p: 2 }}>
              {queries.map((query, index) => (
                <Paper
                  key={query.id}
                  sx={{
                    mb: 2,
                    overflow: 'hidden',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: query.status === QueryStatus.OPEN ? '#ef4444' : 'divider',
                    '&:hover': {
                      boxShadow: 2,
                      cursor: 'pointer'
                    }
                  }}
                  onClick={() => handleQueryClick(query)}
                >
                  <Box sx={{ p: 2 }}>
                    <Stack direction="row" alignItems="start" spacing={2}>
                      <Avatar
                        sx={{
                          bgcolor: query.status === QueryStatus.OPEN ? '#fee2e2' : '#e0e7ff',
                          color: query.status === QueryStatus.OPEN ? '#dc2626' : '#4f46e5'
                        }}
                      >
                        {getStatusIcon(query.status)}
                      </Avatar>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                          <Typography variant="subtitle2" fontWeight={700} noWrap>
                            {query.subject}
                          </Typography>
                          <Chip
                            label={query.status}
                            size="small"
                            color={getStatusColor(query.status)}
                            sx={{ height: 20, fontSize: '0.7rem', fontWeight: 700 }}
                          />
                        </Stack>
                        
                        <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                          Case: {query.caseId} • To: {query.to}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            mb: 1
                          }}
                        >
                          {query.thread?.[0]?.message || 'No message'}
                        </Typography>

                        <Stack direction="row" alignItems="center" justifyContent="space-between">
                          <Typography variant="caption" color="text.disabled">
                            {getTimeAgo(query.createdAt)}
                          </Typography>
                          {query.thread && query.thread.length > 1 && (
                            <Chip
                              label={`${query.thread.length} messages`}
                              size="small"
                              variant="outlined"
                              sx={{ height: 20, fontSize: '0.65rem' }}
                            />
                          )}
                        </Stack>
                      </Box>
                    </Stack>
                  </Box>
                </Paper>
              ))}
            </List>
          )}
        </Box>

        {/* Footer Info */}
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider', bgcolor: 'white' }}>
          <Typography variant="caption" color="text.secondary" align="center" display="block">
            Click on a query to view details and respond
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
}
