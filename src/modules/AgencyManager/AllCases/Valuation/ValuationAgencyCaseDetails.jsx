import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
  Grid,
  Chip,
  Button,
  Stack,
  Divider,
  Table,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Tooltip,
  Avatar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  Drawer,
} from '@mui/material';
import {
  ArrowBack,
  LocationOn,
  Phone,
  Email,
  Download,
  SwapHoriz,
  PersonOutline,
  HomeOutlined,
  DescriptionOutlined,
  Assessment,
  Timeline as TimelineIcon,
  CommentOutlined,
  Visibility,
  Article,
  QuestionAnswer,
  BadgeOutlined,
  PaymentsOutlined,
  BusinessOutlined,
  EventOutlined,
  CategoryOutlined,
  GroupsOutlined,
  AttachFile as AttachFileIcon,
  Reply as ReplyIcon
} from '@mui/icons-material';
import { mockCases } from '../../../../los/mockCases';
import { getUser } from '../../../../los/rbac';
import ReassignAgentDialog from '../components/ReassignAgentDialog';
import QueryDialog from '../../../../components/QueryDialog';
import { listQueries, QueryStatus } from '../../../../los/queries';
import { ViewDetailsHeader, SectionCard, DetailItem } from '../../../../Layouts/dashboard/ViewDetailsLayout';

export default function ValuationAgencyCaseDetails() {
  const module = "Valuation";
  const { caseId } = useParams();
  const navigate = useNavigate();
  const user = getUser();
  const [selectedTab, setSelectedTab] = useState(0);
  const [newRemark, setNewRemark] = useState('');
  const [reassignDialogOpen, setReassignDialogOpen] = useState(false);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [queryDialogOpen, setQueryDialogOpen] = useState(false);
  const [threadDrawer, setThreadDrawer] = useState({ open: false, query: null });

  // Find case data
  const caseData = useMemo(() => {
    return mockCases.find((c) => c.id === caseId) || null;
  }, [caseId]);

  if (!caseData) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">Case not found</Alert>
      </Container>
    );
  }

  
  
  // Query management
  const caseQueries = useMemo(() => {
    return listQueries().filter(q => q.caseId === caseId);
  }, [caseId]);
  
  const getTabs = () => {
    return [
      { label: 'Overview', icon: <PersonOutline sx={{ fontSize: 18 }} /> },
      { label: 'Applicant', icon: <BadgeOutlined sx={{ fontSize: 18 }} /> },
      { label: 'Property', icon: <HomeOutlined sx={{ fontSize: 18 }} /> },
      { label: `${module} Report`, icon: <Assessment sx={{ fontSize: 18 }} /> },
      { label: 'Documents', icon: <Article sx={{ fontSize: 18 }} /> },
      { label: 'Timeline', icon: <TimelineIcon sx={{ fontSize: 18 }} /> },
      { label: 'Remarks', icon: <CommentOutlined sx={{ fontSize: 18 }} /> },
      { label: 'Queries', icon: <QuestionAnswer sx={{ fontSize: 18 }} /> }
    ];
  };

  const tabs = getTabs();

  const getModuleColor = (mod) => {
    const colors = {
      'FI': '#1E40AF',
      'FCU': '#5B21B6',
      'PD': '#047857',
      'Legal': '#BE185D',
      'Valuation': '#C2410C',
    };
    return colors[mod] || '#64748b';
  };

  // Mock agents for reassignment
  const mockAgents = [
    { id: 'FI_AGENT_1', name: 'Agent Ramesh Kumar', currentWorkload: 5 },
    { id: 'FI_AGENT_2', name: 'Agent Priya Sharma', currentWorkload: 3 },
    { id: 'FI_AGENT_3', name: 'Agent Vikram Singh', currentWorkload: 7 },
    { id: 'LEGAL_AGENT_1', name: 'Legal Expert Arun', currentWorkload: 4 },
    { id: 'VAL_AGENT_1', name: 'Valuer Sandeep', currentWorkload: 2 },
  ];

  const handleReassignClick = () => {
    setReassignDialogOpen(true);
  };

  const handleReassignSubmit = (data) => {
    console.log('Reassignment data:', data);
    alert(`Case ${data.caseId} reassigned from ${data.fromAgent} to ${data.toAgent}\nReason: ${data.reason}`);
    // In real app, make API call here
  };

  const handleViewReport = () => {
    setReportDialogOpen(true);
  };

  const handleAddRemark = () => {
    if (newRemark.trim()) {
      alert(`Remark added: ${newRemark}`);
      setNewRemark('');
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleGenerateCustomerProfile = () => {
    // Generate comprehensive customer profile as per BR15.6.3
    const profileData = {
      generatedAt: new Date().toISOString(),
      generatedBy: user?.name || 'Agency Manager',
      caseId: caseData.id,
      module: module,
      
      // Case Summary
      caseSummary: {
        caseId: caseData.id,
        loanType: caseData.loanType,
        loanAmount: `₹${(caseData.amount / 100000).toFixed(2)}L`,
        status: caseData.status,
        priority: caseData.priority,
        city: caseData.city,
        createdAt: new Date(caseData.createdAt).toLocaleDateString(),
        tatDue: new Date(caseData.tatDueAt).toLocaleDateString(),
      },
      
      // Applicant Profile
      applicantProfile: {
        name: caseData.borrowerName,
        mobile: mockApplicant.mobile,
        email: mockApplicant.email,
        address: mockApplicant.address,
        employer: mockApplicant.employer,
        monthlyIncome: mockApplicant.income,
        residenceType: mockApplicant.residenceType,
        familySize: mockApplicant.familySize,
      },
      
      // Property Information
      propertyInformation: {
        address: mockProperty.address,
        ownership: mockProperty.ownership,
        localityRating: mockProperty.locality,
        landmark: mockProperty.landmark,
        geoTag: mockProperty.geoTag,
      },
      
      // Assignment Details
      assignmentDetails: {
        assignedTo: caseData.assignedTo || 'Not Assigned',
        agency: 'Agency Partner Ltd.',
        currentStatus: caseData.status,
        processingDays: Math.floor((new Date() - new Date(caseData.createdAt)) / (1000 * 60 * 60 * 24)),
      },
      
      // FCU Specific Data (if applicable)
      ...(module === 'FCU' && {
        fcuDetails: {
          screeningStatus: 'Completed',
          documentsScreened: 8,
          documentsSampled: 3,
          riskLevel: 'Low',
          overallResult: 'Positive',
          remarks: 'All documents verified successfully. No discrepancies found.',
        }
      }),
      
      // Documents List
      documents: mockDocuments.map(doc => ({
        name: doc.name,
        type: doc.type,
        size: doc.size,
        uploadedOn: doc.uploaded,
      })),
    };

    // Save profile data
    const profileKey = `customer_profile_${caseData.id}_${Date.now()}`;
    localStorage.setItem(profileKey, JSON.stringify(profileData));

    // Generate formatted profile document
    const profileText = `
╔══════════════════════════════════════════════════════════════╗
║           CUSTOMER PROFILE - ${module} VERIFICATION          ║
╚══════════════════════════════════════════════════════════════╝

Generated: ${new Date().toLocaleString()}
Generated By: ${user?.name || 'Agency Manager'}
Case ID: ${caseData.id}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 CASE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Loan Type      : ${profileData.caseSummary.loanType}
Loan Amount    : ${profileData.caseSummary.loanAmount}
Status         : ${profileData.caseSummary.status}
Priority       : ${profileData.caseSummary.priority}
City           : ${profileData.caseSummary.city}
Created        : ${profileData.caseSummary.createdAt}
TAT Due        : ${profileData.caseSummary.tatDue}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 APPLICANT PROFILE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name           : ${profileData.applicantProfile.name}
Mobile         : ${profileData.applicantProfile.mobile}
Email          : ${profileData.applicantProfile.email}
Address        : ${profileData.applicantProfile.address}
Employer       : ${profileData.applicantProfile.employer}
Monthly Income : ${profileData.applicantProfile.monthlyIncome}
Residence Type : ${profileData.applicantProfile.residenceType}
Family Size    : ${profileData.applicantProfile.familySize}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PROPERTY INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Address        : ${profileData.propertyInformation.address}
Ownership      : ${profileData.propertyInformation.ownership}
Locality       : ${profileData.propertyInformation.localityRating}
Landmark       : ${profileData.propertyInformation.landmark}
Geo-Tag        : ${profileData.propertyInformation.geoTag}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 ASSIGNMENT DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Assigned To    : ${profileData.assignmentDetails.assignedTo}
Agency         : ${profileData.assignmentDetails.agency}
Current Status : ${profileData.assignmentDetails.currentStatus}
Processing Days: ${profileData.assignmentDetails.processingDays} days

${module === 'FCU' ? `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 FCU VERIFICATION SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Screening Status    : ${profileData.fcuDetails.screeningStatus}
Documents Screened  : ${profileData.fcuDetails.documentsScreened}
Documents Sampled   : ${profileData.fcuDetails.documentsSampled}
Risk Level          : ${profileData.fcuDetails.riskLevel}
Overall Result      : ${profileData.fcuDetails.overallResult}
Remarks             : ${profileData.fcuDetails.remarks}
` : ''}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DOCUMENTS (${profileData.documents.length})
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${profileData.documents.map((doc, idx) => 
  `${idx + 1}. ${doc.name} (${doc.type}) - ${doc.size} - ${doc.uploadedOn}`
).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 END OF CUSTOMER PROFILE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();

    // Download as text file
    const blob = new Blob([profileText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Customer_Profile_${caseData.id}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Show success message
    alert(`✅ Customer Profile Generated Successfully!\n\nCase ID: ${caseData.id}\nBorrower: ${caseData.borrowerName}\nModule: ${module}\n\nProfile saved and downloaded.`);
  };

  const handleRaiseQuery = () => {
    setQueryDialogOpen(true);
  };

  const handleQuerySubmit = (queryData) => {
    const query = {
      id: `Q${Date.now()}`,
      caseId: caseData.id,
      subject: queryData.subject,
      message: queryData.message,
      raisedBy: user?.name || 'Agency Manager',
      raisedByRole: user?.roleKey || 'AGENCY_MANAGER',
      raisedTo: queryData.raisedTo,
      raisedAt: new Date().toISOString(),
      status: QueryStatus.OPEN,
      responses: []
    };
    
    localStorage.setItem(`query_${query.id}`, JSON.stringify(query));
    alert(`✅ Query raised to ${queryData.raisedTo}\n\nSubject: ${queryData.subject}\n\nThe query has been sent and tracked in the system.`);
    setQueryDialogOpen(false);
  };

  // Mock data for demonstration
  const mockApplicant = {
    name: caseData.borrowerName,
    mobile: '+91 98765 43210',
    email: 'amit.sharma@email.com',
    address: `${caseData.city}, Maharashtra`,
    employer: 'TCS Limited',
    income: '₹8,50,000 /year',
    residenceType: 'Owned',
    familySize: '4 members',
  };

  const mockProperty = {
    address: `Plot 45, Sector 12, ${caseData.city}`,
    ownership: 'Self Owned',
    locality: '⭐⭐⭐⭐ (Excellent)',
    landmark: 'Near City Mall',
    geoTag: '19.0760° N, 72.8777° E',
  };

  const mockTimeline = [
    { date: '2026-01-28 10:30 AM', user: 'System', action: 'Case Created' },
    { date: '2026-01-28 11:00 AM', user: 'Bank Manager', action: 'Assigned to Agency' },
    { date: '2026-01-28 02:30 PM', user: user?.name || 'Agency Manager', action: `Allocated to ${caseData.assignedTo}` },
    { date: '2026-01-29 09:00 AM', user: caseData.assignedTo, action: 'Visit Completed' },
    { date: '2026-01-29 05:30 PM', user: caseData.assignedTo, action: 'Report Submitted' },
  ];

  const mockRemarks = [
    { date: '2026-01-29 05:35 PM', user: caseData.assignedTo, type: 'Agent', text: 'Applicant cooperative. All documents verified.' },
    { date: '2026-01-29 06:00 PM', user: user?.name || 'Agency Manager', type: 'Agency', text: 'Report looks good. Proceeding to QC.' },
  ];

  const mockDocuments = [
    { name: 'Aadhaar Card.pdf', type: 'KYC', size: '245 KB', uploaded: '28 Jan 2026' },
    { name: 'PAN Card.pdf', type: 'KYC', size: '180 KB', uploaded: '28 Jan 2026' },
    { name: 'Salary Slips.pdf', type: 'Income Proof', size: '1.2 MB', uploaded: '28 Jan 2026' },
    { name: 'Property Photos.zip', type: 'Field Visit', size: '4.5 MB', uploaded: '29 Jan 2026' },
    { name: 'FI Report.pdf', type: 'Report', size: '890 KB', uploaded: '29 Jan 2026' },
  ];

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 8, fontFamily: '"Poppins", sans-serif' }}>
        <ViewDetailsHeader
          title={caseData.id}
          breadcrumbs={`Agency Manager / All Cases / View`}
          statusLabel={caseData.status}
          statusColor={{ 
            bg: caseData.status === 'Completed' ? '#D1FAE5' : '#FEF3C7', 
            color: caseData.status === 'Completed' ? '#059669' : '#D97706', 
            border: caseData.status === 'Completed' ? '#059669' : '#D97706' 
          }}
          onClose={handleBack}
          extraChips={[
            { label: module, sx: { bgcolor: getModuleColor(module) + '20', color: getModuleColor(module), fontWeight: 900, fontFamily: '"Poppins", sans-serif' } },
            { label: `${caseData.borrowerName} • ${caseData.loanType} • ₹${(caseData.amount / 100000).toFixed(2)}L`, sx: { fontFamily: '"Poppins", sans-serif' } }
          ]}
          extraActions={
            <Stack direction="row" spacing={1.5}>
              {/* <Tooltip title="Reassign Agent">
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<SwapHoriz />}
                  onClick={handleReassignClick}
                  sx={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700, borderRadius: '8px', borderWidth: 1, color: '#0d4689', borderColor: '#0d4689', textTransform: 'none', fontSize: 12 }}
                >
                  Reassign
                </Button>
              </Tooltip> */}
              {module === 'FCU' && (
                <Tooltip title="Generate Customer Profile (BR15.6.3)">
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<Article />}
                    onClick={handleGenerateCustomerProfile}
                    sx={{ fontFamily: '"Poppins", sans-serif', textTransform: 'none', fontSize: 12, borderRadius: '8px', bgcolor: '#7C3AED', fontWeight: 700, '&:hover': { bgcolor: '#6D28D9' }, boxShadow: 'none' }}
                  >
                    Generate Profile
                  </Button>
                </Tooltip>
              )}
              {/* <Tooltip title="Raise Query to Agent or COE (BR14.11)">
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<QuestionAnswer />}
                  onClick={handleRaiseQuery}
                  sx={{ fontFamily: '"Poppins", sans-serif', textTransform: 'none', fontSize: 12, borderRadius: '8px', borderColor: '#DC2626', color: '#DC2626', fontWeight: 700, borderWidth: 1, '&:hover': { borderColor: '#B91C1C', bgcolor: '#FEE2E2' } }}
                >
                  Raise Query
                </Button>
              </Tooltip> */}
              <Tooltip title="View Full Report">
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<Visibility />}
                  onClick={handleViewReport}
                  sx={{ fontFamily: '"Poppins", sans-serif', textTransform: 'none', fontSize: 12, borderRadius: '8px', bgcolor: getModuleColor(module), fontWeight: 700, boxShadow: 'none' }}
                >
                  View Report
                </Button>
              </Tooltip>
            </Stack>
          }
          tabs={
            <Tabs
              value={selectedTab}
              onChange={(e, newValue) => setSelectedTab(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                px: 4,
                '& .MuiTab-root': { fontFamily: '"Poppins", sans-serif', fontWeight: 700, textTransform: 'none', fontSize: 13, minHeight: 44, minWidth: 100 },
                '& .Mui-selected': { color: getModuleColor(module) },
                '& .MuiTabs-indicator': { bgcolor: getModuleColor(module), height: 3 },
              }}
            >
              {tabs.map((tab, idx) => (
                <Tab key={idx} label={tab.label} icon={tab.icon} iconPosition="start" />
              ))}
            </Tabs>
          }
        />

        <Box sx={{ maxWidth: '1200px', mx: 'auto', px: 4, mt: 4 }}>
            {/* OVERVIEW TAB */}
            {tabs[selectedTab].label === 'Overview' && (
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
                <SectionCard title="Case Summary" sx={{ flex: 1 }}>
                  <Stack spacing={4}>
                    <DetailItem icon={BadgeOutlined} label="Case ID" value={caseData.id} />
                    <DetailItem icon={CategoryOutlined} label="FI Type" value={<Chip label={module} size="small" sx={{ fontWeight: 900, bgcolor: getModuleColor(module) + '20', color: getModuleColor(module), fontFamily: '"Poppins", sans-serif' }} />} />
                    <DetailItem icon={BusinessOutlined} label="Loan Type" value={caseData.loanType} />
                    <DetailItem icon={PaymentsOutlined} label="Amount" value={`₹${(caseData.amount / 100000).toFixed(2)}L`} />
                    <DetailItem icon={EventOutlined} label="Priority" value={<Chip label={caseData.priority} size="small" sx={{ fontWeight: 700, bgcolor: caseData.priority === 'High' ? '#FEE2E2' : '#F3F4F6', color: caseData.priority === 'High' ? '#DC2626' : '#64748b', fontFamily: '"Poppins", sans-serif' }} />} />
                    <DetailItem icon={EventOutlined} label="Status" value={<Chip label={caseData.status} size="small" sx={{ fontWeight: 700, fontFamily: '"Poppins", sans-serif' }} />} />
                  </Stack>
                </SectionCard>

                <SectionCard title="Assignment Details" sx={{ flex: 1 }}>
                  <Stack spacing={4}>
                    <DetailItem icon={PersonOutline} label="Assigned To" value={caseData.assignedTo || 'Not Assigned'} />
                    <DetailItem icon={GroupsOutlined} label="Agency" value="Agency Partner Ltd." />
                    <DetailItem icon={EventOutlined} label="Created" value={new Date(caseData.createdAt).toLocaleDateString()} />
                    <DetailItem icon={EventOutlined} label="TAT Due" value={<Typography sx={{ color: '#DC2626', fontWeight: 600, fontFamily: '"Poppins", sans-serif', fontSize: 13 }}>{new Date(caseData.tatDueAt).toLocaleDateString()}</Typography>} />
                    <DetailItem icon={LocationOn} label="City" value={caseData.city} />
                  </Stack>
                </SectionCard>
              </Stack>
            )}

            {/* APPLICANT TAB (FI, PD) */}
            {tabs[selectedTab].label === 'Applicant' && (
              <SectionCard title="Applicant Information">
                  <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 3
                  }}>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, fontSize: '0.7rem', fontFamily: '"Poppins", sans-serif' }}>NAME</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                        <PersonOutline sx={{ fontSize: 18, color: '#64748b' }} />
                        <Typography variant="body1" fontWeight={700} fontFamily='"Poppins", sans-serif'>{mockApplicant.name}</Typography>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, fontSize: '0.7rem', fontFamily: '"Poppins", sans-serif' }}>MOBILE</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                        <Phone sx={{ fontSize: 18, color: '#64748b' }} />
                        <Typography variant="body1" fontWeight={700} fontFamily='"Poppins", sans-serif'>{mockApplicant.mobile}</Typography>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, fontSize: '0.7rem', fontFamily: '"Poppins", sans-serif' }}>EMAIL</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                        <Email sx={{ fontSize: 18, color: '#64748b' }} />
                        <Typography variant="body1" fontWeight={700} fontFamily='"Poppins", sans-serif'>{mockApplicant.email}</Typography>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, fontSize: '0.7rem', fontFamily: '"Poppins", sans-serif' }}>ADDRESS</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5}}>
                        <LocationOn sx={{ fontSize: 18, color: '#64748b' }} />
                        <Typography variant="body1" fontWeight={700} fontFamily='"Poppins", sans-serif'>{mockApplicant.address}</Typography>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, fontSize: '0.7rem', fontFamily: '"Poppins", sans-serif' }}>EMPLOYER</Typography>
                      <Typography variant="body1" fontWeight={700} sx={{ mt: 0.5, fontFamily: '"Poppins", sans-serif' }}>{mockApplicant.employer}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, fontSize: '0.7rem', fontFamily: '"Poppins", sans-serif' }}>INCOME</Typography>
                      <Typography variant="body1" fontWeight={700} sx={{ mt: 0.5, fontFamily: '"Poppins", sans-serif' }}>{mockApplicant.income}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, fontSize: '0.7rem', fontFamily: '"Poppins", sans-serif' }}>RESIDENCE TYPE</Typography>
                      <Typography variant="body1" fontWeight={700} sx={{ mt: 0.5, fontFamily: '"Poppins", sans-serif' }}>{mockApplicant.residenceType}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, fontSize: '0.7rem', fontFamily: '"Poppins", sans-serif' }}>FAMILY</Typography>
                      <Typography variant="body1" fontWeight={700} sx={{ mt: 0.5, fontFamily: '"Poppins", sans-serif' }}>{mockApplicant.familySize}</Typography>
                    </Box>
                  </Box>
              </SectionCard>
            )}

            {/* PROPERTY TAB (FI, Legal, Valuation) */}
            {tabs[selectedTab].label === 'Property' && (
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
                <SectionCard title="Property Details" sx={{ flex: 1 }}>
                  <Stack spacing={4}>
                    <DetailItem icon={LocationOn} label="Address" value={mockProperty.address} />
                    <DetailItem icon={PersonOutline} label="Ownership" value={mockProperty.ownership} />
                    <DetailItem icon={Assessment} label="Locality Rating" value={mockProperty.locality} />
                    <DetailItem icon={LocationOn} label="Landmark" value={mockProperty.landmark} />
                    <DetailItem icon={LocationOn} label="Geo-Tag" value={mockProperty.geoTag} />
                  </Stack>
                </SectionCard>
              </Stack>
            )}

            {/* REPORT TAB (Dynamic based on FI type) */}
            {(tabs[selectedTab].label.includes('Report') || tabs[selectedTab].label === 'Risk Analysis') && (
              <SectionCard title={tabs[selectedTab].label}>
                  <Alert severity="info" sx={{ mb: 3, fontFamily: '"Poppins", sans-serif' }}>
                    <Typography variant="body2" fontWeight={700} fontFamily='"Poppins", sans-serif'>
                      Report Type: {module}
                    </Typography>
                    <Typography variant="caption" fontFamily='"Poppins", sans-serif'>
                      {module === 'FI' && 'Field Investigation completed. Residence and employment verified.'}
                      {module === 'Legal' && 'Legal verification completed. Title clear and encumbrance free.'}
                      {module === 'Valuation' && 'Property valuation completed. Market value assessed.'}
                      {module === 'PD' && 'Personal discussion completed. Repayment capacity assessed.'}
                      {module === 'FCU' && 'Fraud control review completed. No red flags identified.'}
                    </Typography>
                  </Alert>
                  <Typography variant="body2" sx={{ color: '#64748b', fontStyle: 'italic', fontFamily: '"Poppins", sans-serif' }}>
                    Full {module} report available. Click "View Report" button to see detailed findings.
                  </Typography>
              </SectionCard>
            )}

            {/* DOCUMENTS TAB */}
            {tabs[selectedTab].label === 'Documents' && (
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3, fontFamily: '"Poppins", sans-serif' }}>
                  Case Documents
                </Typography>
                <Grid container spacing={2}>
                  {mockDocuments.map((doc, idx) => (
                    <Grid item xs={12} sm={6} md={4} key={idx}>
                      <Card variant="outlined" sx={{ borderRadius: '12px', '&:hover': { boxShadow: 3 } }}>
                        <CardContent>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="body2" fontWeight={900} noWrap fontFamily='"Poppins", sans-serif'>
                                {doc.name}
                              </Typography>
                              <Chip label={doc.type} size="small" sx={{ mt: 1, fontSize: '0.65rem', fontWeight: 700, fontFamily: '"Poppins", sans-serif' }} />
                              <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#64748b', fontFamily: '"Poppins", sans-serif' }}>
                                {doc.size} • {doc.uploaded}
                              </Typography>
                            </Box>
                            <Tooltip title="Download">
                              <IconButton size="small" sx={{ color: getModuleColor(module) }}>
                                <Download sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
                <Alert severity="warning" sx={{ mt: 3, fontFamily: '"Poppins", sans-serif' }}>
                  <Typography variant="caption" fontWeight={700} fontFamily='"Poppins", sans-serif'>
                    📥 Download only. Agency Managers cannot delete documents.
                  </Typography>
                </Alert>
              </Box>
            )}

            {/* TIMELINE TAB */}
            {tabs[selectedTab].label === 'Timeline' && (
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3, fontFamily: '"Poppins", sans-serif' }}>
                  Case Timeline
                </Typography>
                <Stack spacing={3}>
                  {mockTimeline.map((event, idx) => (
                    <Box key={idx} sx={{ display: 'flex', gap: 3 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Avatar sx={{ bgcolor: getModuleColor(module), width: 32, height: 32, fontSize: '0.75rem', fontWeight: 900, fontFamily: '"Poppins", sans-serif' }}>
                          {event.user.charAt(0)}
                        </Avatar>
                        {idx !== mockTimeline.length - 1 && (
                          <Box sx={{ width: 2, flex: 1, bgcolor: '#E2E8F0', mt: 1 }} />
                        )}
                      </Box>
                      <Box sx={{ flex: 1, pb: 2 }}>
                        <Typography variant="body2" fontWeight={900} fontFamily='"Poppins", sans-serif'>
                          {event.action}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#64748b', fontFamily: '"Poppins", sans-serif' }}>
                          {event.user} • {event.date}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Box>
            )}

            {/* REMARKS TAB */}
            {tabs[selectedTab].label === 'Remarks' && (
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ mb: 3, fontFamily: '"Poppins", sans-serif' }}>
                  Case Remarks
                </Typography>
                
                {/* Add New Remark */}
                <Card variant="outlined" sx={{ borderRadius: '12px', mb: 3, bgcolor: '#F8FAFC' }}>
                  <CardContent>
                    <Typography variant="subtitle2" fontWeight={900} sx={{ mb: 2, fontFamily: '"Poppins", sans-serif' }}>
                      Add New Remark
                    </Typography>
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      placeholder="Enter your remark here..."
                      value={newRemark}
                      onChange={(e) => setNewRemark(e.target.value)}
                      sx={{ mb: 2, '& .MuiInputBase-input': { fontFamily: '"Poppins", sans-serif' } }}
                    />
                    <Button
                      variant="contained"
                      onClick={handleAddRemark}
                      disabled={!newRemark.trim()}
                      sx={{ bgcolor: getModuleColor(module), fontWeight: 700, fontFamily: '"Poppins", sans-serif', textTransform: 'none' }}
                    >
                      Add Remark
                    </Button>
                  </CardContent>
                </Card>

                {/* Existing Remarks */}
                <Stack spacing={2}>
                  {mockRemarks.map((remark, idx) => (
                    <Card key={idx} variant="outlined" sx={{ borderRadius: '12px' }}>
                      <CardContent>
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Avatar sx={{ bgcolor: remark.type === 'Agent' ? '#DBEAFE' : '#FEF3C7', color: remark.type === 'Agent' ? '#1E40AF' : '#D97706', fontWeight: 900, fontFamily: '"Poppins", sans-serif' }}>
                            {remark.user.charAt(0)}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                              <Typography variant="body2" fontWeight={900} fontFamily='"Poppins", sans-serif'>
                                {remark.user}
                              </Typography>
                              <Chip label={remark.type} size="small" sx={{ fontSize: '0.65rem', fontWeight: 700, height: 20, fontFamily: '"Poppins", sans-serif' }} />
                            </Stack>
                            <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 1, fontFamily: '"Poppins", sans-serif' }}>
                              {remark.date}
                            </Typography>
                            <Typography variant="body2" fontFamily='"Poppins", sans-serif'>
                              {remark.text}
                            </Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </Box>
            )}

            {/* QUERIES TAB */}
            {tabs[selectedTab].label === 'Queries' && (
              <Box>
                <Stack direction="row" justify="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Typography variant="h6" fontWeight={900} fontFamily='"Poppins", sans-serif'>
                    Case Queries ({caseQueries.length})
                  </Typography>
                  <Chip 
                    label={`${caseQueries.filter(q => q.status === QueryStatus.OPEN).length} Open`}
                    sx={{ 
                      bgcolor: '#FEE2E2', 
                      color: '#DC2626', 
                      fontWeight: 700,
                      fontFamily: '"Poppins", sans-serif' 
                    }}
                  />
                </Stack>
                
                {caseQueries.length === 0 ? (
                  <Alert severity="info" sx={{ border: '1px solid #3B82F6', fontFamily: '"Poppins", sans-serif' }}>
                    <Typography variant="body2" fontWeight={700} fontFamily='"Poppins", sans-serif'>
                      No queries raised on this case yet.
                    </Typography>
                    <Typography variant="caption" fontFamily='"Poppins", sans-serif'>
                      Click "Raise Query" button above to ask agent or COE for clarification.
                    </Typography>
                  </Alert>
                ) : (
                  <Stack spacing={2}>
                    {caseQueries.map((query) => {
                      const getQueryStatusColor = (status) => {
                        const colors = {
                          [QueryStatus.OPEN]: { bg: '#FEE2E2', color: '#DC2626', border: '#DC2626' },
                          [QueryStatus.RESPONDED]: { bg: '#DBEAFE', color: '#1E40AF', border: '#1E40AF' },
                          [QueryStatus.RESOLVED]: { bg: '#D1FAE5', color: '#047857', border: '#047857' },
                          [QueryStatus.CLOSED]: { bg: '#F3F4F6', color: '#64748b', border: '#64748b' },
                        };
                        return colors[status] || colors[QueryStatus.OPEN];
                      };

                      const statusColors = getQueryStatusColor(query.status);

                      return (
                        <Card 
                          key={query.id} 
                          variant="outlined" 
                          sx={{ 
                            borderLeft: `4px solid ${statusColors.border}`,
                            '&:hover': { boxShadow: 3 }
                          }}
                        >
                          <CardContent>
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                              <Stack spacing={0.5} sx={{ flex: 1 }}>
                                <Typography variant="subtitle1" fontWeight={900} sx={{ color: '#1e293b', fontFamily: '"Poppins", sans-serif' }}>
                                  {query.subject}
                                </Typography>
                                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                                  <Chip 
                                    label={query.status}
                                    size="small"
                                    sx={{ 
                                      bgcolor: statusColors.bg,
                                      color: statusColors.color,
                                      fontWeight: 700,
                                      fontSize: '0.7rem',
                                      fontFamily: '"Poppins", sans-serif'
                                    }}
                                  />
                                  <Typography variant="caption" sx={{ color: '#64748b', fontFamily: '"Poppins", sans-serif' }}>
                                    Raised by: <strong>{query.raisedBy}</strong>
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: '#64748b', fontFamily: '"Poppins", sans-serif' }}>
                                    To: <strong>{query.raisedTo}</strong>
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: '#64748b', fontFamily: '"Poppins", sans-serif' }}>
                                    {new Date(query.raisedAt).toLocaleDateString()} {new Date(query.raisedAt).toLocaleTimeString()}
                                  </Typography>
                                </Stack>
                              </Stack>
                              <Button 
                                size="small" 
                                startIcon={<QuestionAnswer />} 
                                variant="outlined"
                                onClick={() => setThreadDrawer({ open: true, query })}
                                sx={{ textTransform: 'none', fontSize: 11, fontWeight: 700, ml: 2, color: getModuleColor(module), borderColor: getModuleColor(module) }}
                              >
                                Thread
                              </Button>
                            </Stack>
                            
                            <Divider sx={{ my: 2 }} />
                            
                            <Typography variant="body2" sx={{ color: '#475569', mb: 2, fontFamily: '"Poppins", sans-serif' }}>
                              {query.message}
                            </Typography>

                            {query.responses && query.responses.length > 0 && (
                              <Box sx={{ mt: 2, pl: 2, borderLeft: '2px solid #E2E8F0' }}>
                                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase', fontFamily: '"Poppins", sans-serif' }}>
                                  Responses ({query.responses.length})
                                </Typography>
                                <Stack spacing={1} sx={{ mt: 1 }}>
                                  {query.responses.map((response, idx) => (
                                    <Box key={idx} sx={{ p: 1.5, bgcolor: '#F8FAFC', borderRadius: '8px' }}>
                                      <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5, fontFamily: '"Poppins", sans-serif' }}>
                                        <strong>{response.respondedBy}</strong> • {new Date(response.respondedAt).toLocaleDateString()}
                                      </Typography>
                                      <Typography variant="body2" fontFamily='"Poppins", sans-serif'>
                                        {response.message}
                                      </Typography>
                                    </Box>
                                  ))}
                                </Stack>
                              </Box>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </Stack>
                )}
              </Box>
            )}
          </Box>

        {/* Reassign Dialog */}
      <ReassignAgentDialog
        open={reassignDialogOpen}
        onClose={() => setReassignDialogOpen(false)}
        onReassign={handleReassignSubmit}
        selectedCases={[caseData.id]}
        moduleColors={{ primary: getModuleColor(module) }}
      />

        <QueryDialog
          open={queryDialogOpen}
          onClose={() => setQueryDialogOpen(false)}
          onSubmit={handleQuerySubmit}
          caseId={caseData.id}
          raisedByRole={user?.roleKey || 'AGENCY_MANAGER'}
        />

        <Dialog open={reportDialogOpen} onClose={() => setReportDialogOpen(false)} maxWidth="md" fullWidth>
          <DialogTitle sx={{ fontWeight: 900, fontFamily: '"Poppins", sans-serif' }}>
            {module} Report - {caseData.id}
          </DialogTitle>
          <DialogContent>
            <Alert severity="info" sx={{ mb: 2, fontFamily: '"Poppins", sans-serif' }}>
              <Typography variant="body2" fontWeight={700} fontFamily='"Poppins", sans-serif'>
                Full {module} report viewer would be embedded here
              </Typography>
            </Alert>
            <Typography variant="body2" sx={{ color: '#64748b', fontFamily: '"Poppins", sans-serif' }}>
              This would show the full PDF or structured report data for {caseData.borrowerName}'s case.
            </Typography>
          </DialogContent>
        </Dialog>


    
      {/* Thread Drawer */}
      <Drawer anchor="right" open={threadDrawer.open} onClose={() => setThreadDrawer({ open: false, query: null })} PaperProps={{ sx: { width: { xs: '100%', sm: 420 }, bgcolor: '#F8FAFC' } }}>
        <Box sx={{ p: 3, borderBottom: '1px solid #e2e8f0', bgcolor: 'white' }}>
          <Typography variant="h6" fontWeight={800} color={getModuleColor(module)} sx={{ fontFamily: '"Poppins", sans-serif' }}>Query Thread</Typography>
          {threadDrawer.query && <Typography variant="caption" color="text.secondary">{threadDrawer.query.id} · {threadDrawer.query.status}</Typography>}
        </Box>
        <Box sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>
          <Stack spacing={3}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem' }}>{threadDrawer.query?.raisedBy?.[0] || 'U'}</Avatar>
                <Typography variant="caption" fontWeight={600}>{threadDrawer.query?.raisedBy}</Typography>
              </Stack>
              <Paper sx={{ p: 2, borderRadius: 2, bgcolor: 'white', maxWidth: '85%' }}>
                <Typography variant="body2" sx={{ fontFamily: '"Poppins", sans-serif' }}>{threadDrawer.query?.message || "Please clarify the details for this case regarding the customer's verification."}</Typography>
              </Paper>
            </Box>
            {threadDrawer.query?.responses?.map((resp, i) => (
              <Box key={i} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                  <Typography variant="caption" fontWeight={600}>{resp.respondedBy}</Typography>
                  <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem', bgcolor: getModuleColor(module) }}>{resp.respondedBy.charAt(0)}</Avatar>
                </Stack>
                <Paper sx={{ p: 2, borderRadius: 2, bgcolor: getModuleColor(module), color: 'white', maxWidth: '85%' }}>
                  <Typography variant="body2" sx={{ fontFamily: '"Poppins", sans-serif' }}>{resp.message}</Typography>
                </Paper>
              </Box>
            ))}
          </Stack>
        </Box>
        <Box sx={{ p: 2, bgcolor: 'white', borderTop: '1px solid #e2e8f0' }}>
          <Stack direction="row" spacing={1}>
            <Button fullWidth variant="outlined" startIcon={<AttachFileIcon />}>Attach</Button>
            <Button fullWidth variant="contained" startIcon={<ReplyIcon />} sx={{ bgcolor: getModuleColor(module), boxShadow: 'none' }}>Reply</Button>
          </Stack>
        </Box>
      </Drawer>




    </Box>
  );
}
