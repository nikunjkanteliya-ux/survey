import { useState, useEffect } from 'react';
import { PerformanceMonitor } from '../utils/performanceUtils';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Stack,
  Alert,
  IconButton,
  Tooltip,
  Divider
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SamplingIcon from '@mui/icons-material/Science';
import QueryIcon from '@mui/icons-material/HelpOutline';
import SendIcon from '@mui/icons-material/Send';
import VisibilityIcon from '@mui/icons-material/Visibility';

/**
 * FCU Document Result Types (in order of severity - lowest to highest)
 */
export const FCUResult = {
  POSITIVE: 'Positive',
  FAILURE: 'Failure',
  REFER_TO_CREDIT: 'Refer to Credit',
  NEGATIVE: 'Negative',
  RISK_ALERT: 'Risk Alert'
};

const resultSeverity = {
  [FCUResult.POSITIVE]: 1,
  [FCUResult.FAILURE]: 2,
  [FCUResult.REFER_TO_CREDIT]: 3,
  [FCUResult.NEGATIVE]: 4,
  [FCUResult.RISK_ALERT]: 5
};

/**
 * FCU Document Screening Component
 * 
 * Features:
 * - List all documents
 * - Screen/Sample/Query actions per document
 * - Result selection for sampled documents
 * - Overall case result calculation (lowest severity)
 * - Hard stop if sampled docs don't have results
 * 
 * @param {Array} documents - List of documents to screen
 * @param {Function} onSubmit - Submit handler
 * @param {boolean} hasOpenQueries - Whether case has open queries
 */
export default function FCUDocumentScreening({ documents = [], onSubmit, hasOpenQueries = false }) {
  const [documentActions, setDocumentActions] = useState({});
  const [documentResults, setDocumentResults] = useState({});
  const [documentRemarks, setDocumentRemarks] = useState({});

  useEffect(() => {
    // Initialize state for all documents
    const initialActions = {};
    const initialResults = {};
    const initialRemarks = {};
    
    documents.forEach(doc => {
      initialActions[doc.id] = doc.fcuAction || null; // null, 'screened', 'sampled', 'query'
      initialResults[doc.id] = doc.fcuResult || '';
      initialRemarks[doc.id] = doc.fcuRemarks || '';
    });

    setDocumentActions(initialActions);
    setDocumentResults(initialResults);
    setDocumentRemarks(initialRemarks);
  }, [documents]);

  const handleAction = (docId, action) => {
    setDocumentActions(prev => ({
      ...prev,
      [docId]: action
    }));

    // Clear result if changing from sampled to screened/query
    if (action !== 'sampled') {
      setDocumentResults(prev => ({
        ...prev,
        [docId]: ''
      }));
    }
  };

  const handleResultChange = (docId, result) => {
    setDocumentResults(prev => ({
      ...prev,
      [docId]: result
    }));
  };

  const handleRemarksChange = (docId, remarks) => {
    setDocumentRemarks(prev => ({
      ...prev,
      [docId]: remarks
    }));
  };

  const getSampledDocuments = () => {
    return documents.filter(doc => documentActions[doc.id] === 'sampled');
  };

  const getOverallCaseResult = () => {
    const sampledDocs = getSampledDocuments();
    if (sampledDocs.length === 0) return FCUResult.POSITIVE; // Default if all screened

    const results = sampledDocs
      .map(doc => documentResults[doc.id])
      .filter(result => result); // Filter out empty results

    if (results.length === 0) return null; // No results yet

    // Find the worst (highest severity) result
    let worstResult = results[0];
    let worstSeverity = resultSeverity[worstResult];

    results.forEach(result => {
      if (resultSeverity[result] > worstSeverity) {
        worstResult = result;
        worstSeverity = resultSeverity[result];
      }
    });

    return worstResult;
  };

  const canSubmit = () => {
    // All documents must have an action
    const allHaveActions = documents.every(doc => documentActions[doc.id]);
    if (!allHaveActions) return false;

    // All sampled documents must have results
    const sampledDocs = getSampledDocuments();
    const allSampledHaveResults = sampledDocs.every(doc => documentResults[doc.id]);
    if (!allSampledHaveResults) return false;

    // No open queries
    if (hasOpenQueries) return false;

    return true;
  };

  const handleSubmit = () => {
    PerformanceMonitor.start('FCU_SCREENING_SUBMIT');
    if (!canSubmit()) return;

    const submissionData = {
      documentActions,
      documentResults,
      documentRemarks,
      overallResult: getOverallCaseResult(),
      sampledCount: getSampledDocuments().length,
      screenedCount: documents.filter(doc => documentActions[doc.id] === 'screened').length,
      queryCount: documents.filter(doc => documentActions[doc.id] === 'query').length
    };

    onSubmit(submissionData);
    PerformanceMonitor.end('FCU_SCREENING_SUBMIT');
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'screened': return 'success';
      case 'sampled': return 'warning';
      case 'query': return 'error';
      default: return 'default';
    }
  };

  const getResultColor = (result) => {
    switch (result) {
      case FCUResult.POSITIVE: return 'success';
      case FCUResult.FAILURE: return 'warning';
      case FCUResult.REFER_TO_CREDIT: return 'info';
      case FCUResult.NEGATIVE: return 'error';
      case FCUResult.RISK_ALERT: return 'error';
      default: return 'default';
    }
  };

  const overallResult = getOverallCaseResult();
  const sampledDocs = getSampledDocuments();

  return (
    <Box>
      {/* Hard Stop Alert */}
      {hasOpenQueries && (
        <Alert severity="error" sx={{ mb: 2 }}>
          <Typography variant="body2" fontWeight={600}>
            Hard Stop: Cannot submit with open queries
          </Typography>
          <Typography variant="caption">
            Please resolve all queries before submitting FCU screening.
          </Typography>
        </Alert>
      )}

      {/* Overall Case Result */}
      {overallResult && (
        <Card sx={{ 
          mb: 3, 
          borderLeft: `6px solid`, 
          borderLeftColor: `${getResultColor(overallResult)}.main`,
          bgcolor: '#f8fafc',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
        }}>
          <CardContent sx={{ py: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1 }}>
                  Screening Outcome
                </Typography>
                <Typography variant="h5" sx={{ color: '#0d4689', fontWeight: 800 }}>
                  {overallResult}
                </Typography>
              </Box>
              <Chip
                label={`${sampledDocs.length} Documents Sampled`}
                variant="outlined"
                color={getResultColor(overallResult)}
                sx={{ fontWeight: 700, borderRadius: 1 }}
              />
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* Documents Table */}
      <TableContainer component={Card} sx={{ borderRadius: 2, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: '#f1f5f9' }}>
              <TableCell sx={{ fontWeight: 700, color: '#44546f' }}>Document Name</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#44546f' }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#44546f', width: '280px' }}>Action</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#44546f', width: '180px' }}>Result</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#44546f' }}>Remarks</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#44546f', textAlign: 'center' }}>View</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id} hover>
                <TableCell>
                  <Typography variant="body2" fontWeight={500}>
                    {doc.name}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="caption" color="text.secondary">
                    {doc.type || 'Document'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Tooltip title="Screen">
                      <Button
                        size="small"
                        variant={documentActions[doc.id] === 'screened' ? 'contained' : 'outlined'}
                        color="success"
                        onClick={() => handleAction(doc.id, 'screened')}
                        startIcon={<CheckCircleIcon />}
                      >
                        Screen
                      </Button>
                    </Tooltip>
                    <Tooltip title="Sample">
                      <Button
                        size="small"
                        variant={documentActions[doc.id] === 'sampled' ? 'contained' : 'outlined'}
                        color="warning"
                        onClick={() => handleAction(doc.id, 'sampled')}
                        startIcon={<SamplingIcon />}
                      >
                        Sample
                      </Button>
                    </Tooltip>
                    <Tooltip title="Raise Query">
                      <Button
                        size="small"
                        variant={documentActions[doc.id] === 'query' ? 'contained' : 'outlined'}
                        color="error"
                        onClick={() => handleAction(doc.id, 'query')}
                        startIcon={<QueryIcon />}
                      >
                        Query
                      </Button>
                    </Tooltip>
                  </Stack>
                </TableCell>
                <TableCell>
                  {documentActions[doc.id] === 'sampled' ? (
                    <FormControl size="small" fullWidth required>
                      <InputLabel>Result</InputLabel>
                      <Select
                        value={documentResults[doc.id] || ''}
                        onChange={(e) => handleResultChange(doc.id, e.target.value)}
                        label="Result"
                      >
                        <MenuItem value={FCUResult.POSITIVE}>{FCUResult.POSITIVE}</MenuItem>
                        <MenuItem value={FCUResult.FAILURE}>{FCUResult.FAILURE}</MenuItem>
                        <MenuItem value={FCUResult.REFER_TO_CREDIT}>{FCUResult.REFER_TO_CREDIT}</MenuItem>
                        <MenuItem value={FCUResult.NEGATIVE}>{FCUResult.NEGATIVE}</MenuItem>
                        <MenuItem value={FCUResult.RISK_ALERT}>{FCUResult.RISK_ALERT}</MenuItem>
                      </Select>
                    </FormControl>
                  ) : (
                    <Typography variant="caption" color="text.disabled">
                      {documentActions[doc.id] === 'screened' ? 'N/A' : '-'}
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <TextField
                    size="small"
                    placeholder="Add remarks..."
                    value={documentRemarks[doc.id] || ''}
                    onChange={(e) => handleRemarksChange(doc.id, e.target.value)}
                    multiline
                    rows={1}
                    sx={{ minWidth: 200 }}
                  />
                </TableCell>
                <TableCell>
                  <IconButton size="small" color="primary">
                    <VisibilityIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Validation Messages & Footer */}
      <Box sx={{ mt: 4 }}>
        {!canSubmit() && (
          <Alert severity="warning" sx={{ mb: 2, border: '1px solid #ff9800' }}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Pending Screening Requirements:
            </Typography>
            <Box sx={{ ml: 2 }}>
              {!documents.every(doc => documentActions[doc.id]) && (
                <Typography variant="caption" display="block">
                  • Please select an action (Screen/Sample/Query) for all documents.
                </Typography>
              )}
              {sampledDocs.some(doc => !documentResults[doc.id]) && (
                <Typography variant="caption" display="block">
                  • Please provide results for all sampled documents.
                </Typography>
              )}
              {hasOpenQueries && (
                <Typography variant="caption" display="block">
                  • Cannot submit: Please resolve all open queries first.
                </Typography>
              )}
            </Box>
          </Alert>
        )}

        <Divider sx={{ mb: 3 }} />

        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<SendIcon />}
            onClick={handleSubmit}
            disabled={!canSubmit()}
            sx={{ px: 6, py: 1.5, fontWeight: 700, bgcolor: '#0d4689', '&:hover': { bgcolor: '#0a3a71' } }}
          >
            Submit FCU Screening
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
