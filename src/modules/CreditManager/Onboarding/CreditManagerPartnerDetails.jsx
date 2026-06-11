// import { useState, useMemo } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import {
//   Box,
//   Container,
//   Typography,
//   Paper,
//   Grid,
//   Stack,
//   Chip,
//   Button,
//   Divider,
//   Avatar,
//   Card,
//   CardContent,
//   Tab,
//   Tabs,
//   LinearProgress,
//   IconButton,
//   Tooltip,
// } from '@mui/material';
// import {
//   ArrowBack,
//   CheckCircle,
//   Cancel,
//   Verified,
//   Business,
//   Email,
//   Phone,
//   LocationOn,
//   TrendingUp,
//   Assignment,
//   Download,
//   Shield,
//   History,
//   Person,
//   Star,
//   AccountBalance,
// } from '@mui/icons-material';
// 
// export default function CreditManagerPartnerDetails() {
//   const { partnerId } = useParams();
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState(0);
//   const [status, setStatus] = useState('Verification Pending');
// 
//   // Mock Business Logic - Agency Data
//   const agencyData = {
//     id: partnerId || 'AG-8829',
//     name: 'Fidelity Investigations Ltd',
//     type: 'Multi-Module Agency (FI & PD)',
//     manager: 'Arjun Malhotra',
//     email: 'contact@fidelity.com',
//     phone: '+91 91234 56789',
//     address: 'Sector 44, Gurgaon, NCR - 122003',
//     onboardedDate: '2026-01-15',
//     region: 'North India',
//     tier: 'Gold Partner',
//     overallRating: 4.8,
//     complianceStatus: 'Verified',
//   };
// 
//   const performanceStats = [
//     { label: 'Total Cases', value: '1,245', trend: '+12%', color: '#0d4689', icon: <Assignment /> },
//     { label: 'Avg TAT', value: '1.8 Days', trend: '-0.2d', color: '#059669', icon: <TrendingUp /> },
//     { label: 'Accuracy Rate', value: '96.5%', trend: '+0.5%', color: '#7C3AED', icon: <Verified /> },
//     { label: 'SLA Compliance', value: '98.2%', trend: 'Stable', color: '#D97706', icon: <Shield /> },
//   ];
// 
//   const handleApprove = () => {
//     setStatus('Active');
//     alert('Agency Partner Approved and moved to Active pool.');
//   };
// 
//   const handleReject = () => {
//     setStatus('Rejected');
//     alert('Agency Partner Onboarding Rejected.');
//   };
// 
//   return (
//     <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', py: 4 }}>
//       <Container maxWidth="xl">
//       {/* Sticky Header */}
//       <Paper elevation={0} sx={{ bgcolor: '#fff', borderBottom: `1px solid #e2e8f0`, position: 'sticky', top: 0, zIndex: 100 }}>
//         <Box sx={{ px: 4, py: 2 }}>
//           <Stack direction="row" justifyContent="space-between" alignItems="center">
//             <Stack direction="row" spacing={2} alignItems="center">
//               <IconButton size="small" onClick={() => navigate(-1)} sx={{ border: `1px solid #e2e8f0`, borderRadius: '8px' }}>
//                 <ArrowBack fontSize="small" />
//               </IconButton>
//               <Box>
//                 <Stack direction="row" spacing={1.5} alignItems="center">
//                   <Typography sx={{ fontWeight: 900, fontSize: '1.15rem', color: '#0d4689', fontFamily: '"Poppins",sans-serif' }}>{agencyData.id}</Typography>
//                   <Chip label={status} size="small" sx={{ bgcolor: status === 'Active' ? '#D1FAE5' : status === 'Rejected' ? '#FEE2E2' : '#FEF3C7', color: status === 'Active' ? '#059669' : status === 'Rejected' ? '#DC2626' : '#D97706', fontSize: '0.65rem', fontWeight: 700, height: 20, borderRadius: 1 }} />
//                   <Chip label={agencyData.tier} size="small" sx={{ bgcolor: '#f1f5f9', color: '#475569', fontSize: '0.65rem', fontWeight: 700, height: 20, borderRadius: 1 }} />
//                 </Stack>
//                 <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>{agencyData.name} · {agencyData.type} · {agencyData.region}</Typography>
//               </Box>
//             </Stack>
//             <Stack direction="row" spacing={1}>
//               {status === 'Verification Pending' && (
//                 <>
//                   <Button size="small" variant="contained" startIcon={<CheckCircle />} onClick={handleApprove} sx={{ bgcolor: '#059669', textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', boxShadow: 'none', fontSize: 12 }}>Approve</Button>
//                   <Button size="small" variant="outlined" startIcon={<Cancel />} onClick={handleReject} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#ef4444', color: '#ef4444', fontSize: 12 }}>Reject</Button>
//                 </>
//               )}
//               <Button size="small" variant="outlined" startIcon={<Download />} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: '8px', borderColor: '#0d4689', color: '#0d4689', fontSize: 12 }}>Download Profile</Button>
//             </Stack>
//           </Stack>
//         </Box>
//         <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} variant="scrollable" scrollButtons="auto"
//           sx={{ px: 4, '& .MuiTab-root': { textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, fontSize: 12, minHeight: 44, mx: 0.5 }, '& .Mui-selected': { color: '#0d4689' }, '& .MuiTabs-indicator': { bgcolor: '#0d4689', height: 3 } }}>
//           <Tab label="Operational Performance" icon={<TrendingUp sx={{ fontSize: 15 }}/>} iconPosition="start" />
//           <Tab label="Agent Network" icon={<Person sx={{ fontSize: 15 }}/>} iconPosition="start" />
//           <Tab label="Compliance & Audit" icon={<Assignment sx={{ fontSize: 15 }}/>} iconPosition="start" />
//           <Tab label="Billing & Payouts" icon={<AccountBalance sx={{ fontSize: 15 }}/>} iconPosition="start" />
//         </Tabs>
//       </Paper>
// 
//         {/* Stats Grid */}
//         <Grid container spacing={3} sx={{ mb: 4 }}>
//           {performanceStats.map((stat, i) => (
//             <Grid item xs={12} sm={6} md={3} key={i}>
//               <Card sx={{ borderRadius: '20px', boxShadow: 'none', border: '1px solid #e2e8f0' }}>
//                 <CardContent sx={{ p: 3 }}>
//                   <Stack direction="row" spacing={2} alignItems="center">
//                     <Avatar sx={{ bgcolor: `${stat.color}15`, color: stat.color, width: 48, height: 48 }}>
//                       {stat.icon}
//                     </Avatar>
//                     <Box>
//                       <Typography variant="caption" fontWeight={700} sx={{ color: '#64748b', textTransform: 'uppercase' }}>
//                         {stat.label}
//                       </Typography>
//                       <Stack direction="row" spacing={1} alignItems="center">
//                         <Typography variant="h5" fontWeight={900} sx={{ color: '#1e293b' }}>
//                           {stat.value}
//                         </Typography>
//                         <Typography variant="caption" sx={{ color: stat.trend.includes('+') ? '#059669' : stat.trend.includes('-') ? '#DC2626' : '#64748b', fontWeight: 700 }}>
//                           {stat.trend}
//                         </Typography>
//                       </Stack>
//                     </Box>
//                   </Stack>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
// 
// 
// 
//           <Box sx={{ p: 4 }}>
//             {activeTab === 0 && (
//               <Grid container spacing={4}>
//                 <Grid item xs={12} md={7}>
//                   <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>Monthly Throughput</Typography>
//                   <Stack spacing={4}>
//                     {[
//                       { label: 'Field Investigation (FI)', value: 85, color: '#0d4689' },
//                       { label: 'Fraud Control (FCU)', value: 72, color: '#DC2626' },
//                       { label: 'Personal Discussion (PD)', value: 94, color: '#D97706' },
//                     ].map((item, i) => (
//                       <Box key={i}>
//                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
//                            <Typography variant="body2" fontWeight={700}>{item.label}</Typography>
//                            <Typography variant="body2" fontWeight={900}>{item.value}% SLA Compliance</Typography>
//                          </Stack>
//                          <LinearProgress 
//                            variant="determinate" 
//                            value={item.value} 
//                            sx={{ height: 8, borderRadius: 4, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: item.color } }} 
//                          />
//                       </Box>
//                     ))}
//                   </Stack>
//                 </Grid>
//                 <Grid item xs={12} md={5}>
//                   <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>Quality Feedback</Typography>
//                   <Stack spacing={2}>
//                     {[
//                       'Report clarity is exceptional',
//                       'Minimal follow-ups required',
//                       'Photo documentation is highly accurate',
//                       'Minor TAT breach in rural pin codes',
//                     ].map((note, i) => (
//                       <Paper key={i} sx={{ p: 2, bgcolor: '#F8FAFC', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
//                          <Stack direction="row" spacing={2}>
//                             <Verified sx={{ color: '#059669', fontSize: 20 }} />
//                             <Typography variant="body2" fontWeight={600}>{note}</Typography>
//                          </Stack>
//                       </Paper>
//                     ))}
//                   </Stack>
//                 </Grid>
//               </Grid>
//             )}
// 
//             {activeTab === 1 && (
//                <Box>
//                   <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>Assigned Agency Staff (8 Agents)</Typography>
//                   <Grid container spacing={2}>
//                     {['Rahul Sharma', 'Amit Patel', 'Sneha Roy', 'Vikram Singh'].map((name, i) => (
//                       <Grid item xs={12} sm={6} md={3} key={i}>
//                         <Card sx={{ border: '1px solid #f1f5f9', borderRadius: '16px' }}>
//                           <CardContent sx={{ textAlign: 'center' }}>
//                             <Avatar sx={{ margin: 'auto', mb: 1, bgcolor: '#0d4689' }}><Person /></Avatar>
//                             <Typography variant="body2" fontWeight={800}>{name}</Typography>
//                             <Typography variant="caption" color="text.secondary">Senior Verification Officer</Typography>
//                             <Divider sx={{ my: 1.5 }} />
//                             <Stack direction="row" justifyContent="space-around">
//                                <Box><Typography variant="caption" fontWeight={700}>Cases</Typography><Typography variant="body2" fontWeight={900}>142</Typography></Box>
//                                <Box><Typography variant="caption" fontWeight={700}>Rating</Typography><Typography variant="body2" fontWeight={900} color="#059669">4.9</Typography></Box>
//                             </Stack>
//                           </CardContent>
//                         </Card>
//                       </Grid>
//                     ))}
//                   </Grid>
//                </Box>
//             )}
// 
//             {activeTab === 2 && (
//                <Box>
//                   <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>Compliance Checklist</Typography>
//                   <Stack spacing={2}>
//                     {[
//                       { name: 'Agency Registration Certificate', status: 'Verified', date: '21 Jan 2026' },
//                       { name: 'Professional Indemnity Insurance', status: 'Verified', date: '22 Jan 2026' },
//                       { name: 'Data Security Protocol Audit', status: 'Verified', date: '24 Jan 2026' },
//                       { name: 'Past Performance References', status: 'Under Review', date: '25 Jan 2026' },
//                     ].map((doc, i) => (
//                       <Stack key={i} direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 2, bgcolor: '#F8FAFC', borderRadius: '12px' }}>
//                         <Stack direction="row" spacing={2} alignItems="center">
//                            <Assignment sx={{ color: '#0d4689' }} />
//                            <Typography variant="body2" fontWeight={700}>{doc.name}</Typography>
//                         </Stack>
//                         <Stack direction="row" spacing={3} alignItems="center">
//                            <Typography variant="caption" color="text.secondary" fontWeight={600}>Uploaded on {doc.date}</Typography>
//                            <Chip label={doc.status} size="small" sx={{ fontWeight: 700, bgcolor: doc.status === 'Verified' ? '#D1FAE5' : '#DBEAFE', color: doc.status === 'Verified' ? '#059669' : '#0d4689' }} />
//                            <IconButton size="small"><Download /></IconButton>
//                         </Stack>
//                       </Stack>
//                     ))}
//                   </Stack>
//                </Box>
//             )}
//           </Box>
//       </Container>
//     </Box>
//   );
// }
// 