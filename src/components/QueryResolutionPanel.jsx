import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Chip,
  Avatar,
  Stack,
  Divider,
  Alert,
  Paper
} from '@mui/material';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { respondToQuery, resolveQuery, QueryStatus } from '../los/queries';
import { notifyQueryResponded } from '../los/notifications';

/**
 * QueryResolutionPanel Component
 * 
 * Display and respond to queries
 * 
 * Props:
 * - queries: array - List of queries for the case
 * - onQueryUpdated: function - Callback when query is updated
 * - canResolve: boolean - Whether user can resolve queries (default: true)
 */
export default function QueryResolutionPanel({ queries = [], onQueryUpdated, canResolve = true }) {
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState('');

  const handleResponseChange = (queryId, value) => {
    setResponses(prev => ({
      ...prev,
      [queryId]: value
    }));
  };

  const handleRespond = async (queryId) => {
    const response = responses[queryId]?.trim();
    
    if (!response) {
      setError('Response message is required');
      return;
    }

    if (response.length < 10) {
      setError('Response must be at least 10 characters');
      return;
    }

    setLoading(queryId);
    setError('');

    try {
      const updatedQuery = respondToQuery({
        queryId,
        message: response
      });

      // Create notification
      notifyQueryResponded({
        id: queryId,
        caseId: updatedQuery.caseId,
        subject: updatedQuery.subject
      });

      // Clear response input
      setResponses(prev => {
        const newResponses = { ...prev };
        delete newResponses[queryId];
        return newResponses;
      });

      // Callback
      if (onQueryUpdated) {
        onQueryUpdated(updatedQuery);
      }
    } catch (err) {
      setError(err.message || 'Failed to respond to query');
    } finally {
      setLoading(null);
    }
  };

  const handleResolve = async (queryId) => {
    setLoading(queryId);
    setError('');

    try {
      const updatedQuery = resolveQuery({
        queryId,
        message: 'Query resolved'
      });

      // Callback
      if (onQueryUpdated) {
        onQueryUpdated(updatedQuery);
      }
    } catch (err) {
      setError(err.message || 'Failed to resolve query');
    } finally {
      setLoading(null);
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

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!queries || queries.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <CheckCircleIcon sx={{ fontSize: 48, color: 'success.main', mb: 1 }} />
        <Typography variant="body2" color="text.secondary">
          No queries on this case
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Stack spacing={3}>
        {queries.map((query) => (
          <Card
            key={query.id}
            variant="outlined"
            sx={{
              borderRadius: 2,
              borderColor: query.status === QueryStatus.OPEN ? 'error.main' : 'divider',
              borderWidth: query.status === QueryStatus.OPEN ? 2 : 1
            }}
          >
            <CardContent>
              {/* Query Header */}
              <Stack direction="row" spacing={2} alignItems="start" sx={{ mb: 2 }}>
                <Avatar
                  sx={{
                    bgcolor: query.status === QueryStatus.OPEN ? '#fee2e2' : '#e0e7ff',
                    color: query.status === QueryStatus.OPEN ? '#dc2626' : '#4f46e5'
                  }}
                >
                  <QuestionAnswerIcon />
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                    <Typography variant="h6" fontWeight={700}>
                      {query.subject}
                    </Typography>
                    <Chip
                      label={query.status}
                      size="small"
                      color={getStatusColor(query.status)}
                      sx={{ fontWeight: 700 }}
                    />
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    To: {query.to} • Created: {formatTime(query.createdAt)}
                  </Typography>
                </Box>
              </Stack>

              <Divider sx={{ mb: 2 }} />

              {/* Query Thread */}
              <Stack spacing={2}>
                {query.thread?.map((message, index) => (
                  <Paper
                    key={index}
                    sx={{
                      p: 2,
                      bgcolor: message.type === 'CREATED' ? '#f5f7fa' : '#e8f4f8',
                      borderLeft: 4,
                      borderColor: message.type === 'CREATED' ? '#ef4444' : '#0d4689'
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="caption" fontWeight={700} color="text.secondary">
                        {message.by}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatTime(message.at)}
                      </Typography>
                    </Stack>
                    <Typography variant="body2">
                      {message.message}
                    </Typography>
                  </Paper>
                ))}
              </Stack>

              {/* Response Section */}
              {query.status !== QueryStatus.RESOLVED && query.status !== QueryStatus.CLOSED && (
                <Box sx={{ mt: 3 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    placeholder="Type your response..."
                    value={responses[query.id] || ''}
                    onChange={(e) => handleResponseChange(query.id, e.target.value)}
                    disabled={loading === query.id}
                    sx={{ mb: 2 }}
                  />
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    {canResolve && query.status === QueryStatus.RESPONDED && (
                      <Button
                        variant="outlined"
                        color="success"
                        startIcon={<CheckCircleIcon />}
                        onClick={() => handleResolve(query.id)}
                        disabled={loading === query.id}
                      >
                        Mark Resolved
                      </Button>
                    )}
                    <Button
                      variant="contained"
                      startIcon={<SendIcon />}
                      onClick={() => handleRespond(query.id)}
                      disabled={loading === query.id}
                      sx={{
                        bgcolor: '#0d4689',
                        '&:hover': { bgcolor: '#0a3a6f' }
                      }}
                    >
                      {loading === query.id ? 'Sending...' : 'Send Response'}
                    </Button>
                  </Stack>
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
