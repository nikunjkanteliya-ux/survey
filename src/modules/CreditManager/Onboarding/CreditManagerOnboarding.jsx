// import { useState } from 'react';
// import {
//   Box,
//   Container,
//   Typography,
//   Paper,
//   Stack,
//   MenuItem,
//   Menu,
//   ListItemIcon,
//   ListItemText,
//   Tabs,
//   Tab,
// } from '@mui/material';
// import {
//   PictureAsPdf,
//   TableChart,
//   Description,
//   PersonAdd,
//   Person,
//   Badge,
//   Verified,
//   EmojiEvents,
//   AccountBalance,
// } from '@mui/icons-material';
// import StaffOnboarding from './StaffOnboarding';
// import ActiveBranchStaff from './ActiveBranchStaff';
// import TopPerformers from './TopPerformers';
// import TopPerformingBranch from './TopPerformingBranch';
// 
// function KPICard({ title, value, trend, trendLabel, icon, onClick, helperText }) {
//   const P = '#0d4689';
//   return (
//     <Paper elevation={0} onClick={onClick} sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', bgcolor: '#fff', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { borderColor: P, boxShadow: `0 8px 24px ${P}15`, transform: 'translateY(-2px)' } }}>
//       <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
//         <Box>
//           <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 0.5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</Typography>
//           <Typography sx={{ fontSize: '1.8rem', fontWeight: 900, color: '#1e293b', fontFamily: '"Poppins",sans-serif', lineHeight: 1.1 }}>{value}</Typography>
//         </Box>
//         <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: `${P}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: P }}>
//           {icon}
//         </Box>
//       </Stack>
//       <Box sx={{ mt: 'auto' }}>
//         <Stack direction="row" spacing={1} alignItems="center">
//           {trend && <Typography sx={{ fontSize: 12, fontWeight: 800, color: trend.startsWith('+') ? '#059669' : '#ef4444', fontFamily: '"Poppins",sans-serif', bgcolor: trend.startsWith('+') ? '#ecfdf5' : '#fef2f2', px: 1, py: 0.25, borderRadius: 1 }}>{trend}</Typography>}
//           <Typography sx={{ fontSize: 11, color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>{trendLabel}</Typography>
//         </Stack>
//         {helperText && <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 2, pt: 2, borderTop: '1px solid #f1f5f9' }}>{helperText}</Typography>}
//       </Box>
//     </Paper>
//   );
// }
// 
// export default function CreditManagerOnboarding() {
//   const [exportMenu, setExportMenu] = useState(null);
//   const [activeTab, setActiveTab] = useState(0);
// 
//   const [pendingStaff, setPendingStaff] = useState([
//     { id: 'EMP001', name: 'Ramesh Patel', role: 'Credit Officer', department: 'Lending', submittedBy: 'HR Department', submittedDate: '2026-01-28', status: 'Pending Approval', phone: '+91 9876543210', email: 'ramesh.p@bank.com', branchCode: 'BR001', experience: '5 years', documentStatus: 'Complete' },
//     { id: 'EMP002', name: 'Sneha Reddy', role: 'Loan Processor', department: 'Operations', submittedBy: 'Operations Head', submittedDate: '2026-01-27', status: 'Documents Pending', phone: '+91 9876543211', email: 'sneha.r@bank.com', branchCode: 'BR001', experience: '3 years', documentStatus: 'Pending' },
//     { id: 'EMP003', name: 'Vikram Singh', role: 'Field Coordinator', department: 'Verification', submittedBy: 'Branch Manager', submittedDate: '2026-01-29', status: 'Pending Approval', phone: '+91 9876543212', email: 'vikram.s@bank.com', branchCode: 'BR001', experience: '7 years', documentStatus: 'Complete' },
//     { id: 'EMP004', name: 'Priya Sharma', role: 'Credit Analyst', department: 'Risk Management', submittedBy: 'Risk Head', submittedDate: '2026-01-26', status: 'Pending Approval', phone: '+91 9876543213', email: 'priya.s@bank.com', branchCode: 'BR001', experience: '4 years', documentStatus: 'Complete' },
//     { id: 'EMP005', name: 'Amit Verma', role: 'Verification Officer', department: 'Verification', submittedBy: 'Verification Head', submittedDate: '2026-01-25', status: 'Under Review', phone: '+91 9876543214', email: 'amit.v@bank.com', branchCode: 'BR001', experience: '6 years', documentStatus: 'Complete' },
//   ]);
// 
//   const activeStaff = [
//     { id: 'EMP101', name: 'Rajesh Kumar', role: 'Senior Credit Officer', department: 'Lending', status: 'Active', joiningDate: '2024-03-15', casesHandled: 145, performance: 96 },
//     { id: 'EMP102', name: 'Neha Gupta', role: 'Loan Processor', department: 'Operations', status: 'Active', joiningDate: '2024-06-20', casesHandled: 98, performance: 92 },
//     { id: 'EMP103', name: 'Arun Patel', role: 'Field Coordinator', department: 'Verification', status: 'Active', joiningDate: '2023-11-10', casesHandled: 234, performance: 94 },
//     { id: 'EMP104', name: 'Kavita Singh', role: 'Credit Analyst', department: 'Risk', status: 'Active', joiningDate: '2025-01-05', casesHandled: 67, performance: 89 },
//     { id: 'EMP105', name: 'Suresh Reddy', role: 'Verification Officer', department: 'Verification', status: 'Active', joiningDate: '2024-08-12', casesHandled: 112, performance: 91 },
//     { id: 'EMP106', name: 'Meena Sharma', role: 'Loan Processor', department: 'Operations', status: 'Active', joiningDate: '2024-09-18', casesHandled: 89, performance: 88 },
//     { id: 'EMP107', name: 'Deepak Joshi', role: 'Credit Officer', department: 'Lending', status: 'Active', joiningDate: '2024-02-28', casesHandled: 156, performance: 95 },
//     { id: 'EMP108', name: 'Anjali Verma', role: 'Risk Analyst', department: 'Risk', status: 'Active', joiningDate: '2024-07-15', casesHandled: 78, performance: 90 },
//   ];
// 
//   const topPerformers = [
//     { id: 'EMP101', name: 'Rajesh Kumar', role: 'Senior Credit Officer', casesHandled: 145, accuracy: 96, avgTAT: 2.1, rating: 9.2 },
//     { id: 'EMP107', name: 'Deepak Joshi', role: 'Credit Officer', casesHandled: 156, accuracy: 95, avgTAT: 2.3, rating: 9.0 },
//     { id: 'EMP103', name: 'Arun Patel', role: 'Field Coordinator', casesHandled: 234, accuracy: 94, avgTAT: 2.5, rating: 8.9 },
//     { id: 'EMP102', name: 'Neha Gupta', role: 'Loan Processor', casesHandled: 98, accuracy: 92, avgTAT: 2.8, rating: 8.5 },
//   ];
// 
//   const topBranches = [
//     { branchCode: 'BR001', branchName: 'Mumbai Central', staff: 45, casesProcessed: 567, accuracy: 94, sla: 96 },
//     { branchCode: 'BR002', branchName: 'Delhi North', staff: 38, casesProcessed: 489, accuracy: 92, sla: 94 },
//     { branchCode: 'BR003', branchName: 'Bangalore HSR', staff: 42, casesProcessed: 523, accuracy: 91, sla: 92 },
//     { branchCode: 'BR004', branchName: 'Pune Shivaji Nagar', staff: 35, casesProcessed: 445, accuracy: 89, sla: 90 },
//   ];
// 
//   const handleApprove = (staffId) => {
//     setPendingStaff((prev) => prev.map((staff) => staff.id === staffId ? { ...staff, status: 'Active' } : staff));
//     alert(`Staff ${staffId} approved successfully!`);
//   };
// 
//   const handleReject = (staffId) => {
//     if (window.confirm('Are you sure you want to reject this onboarding request?')) {
//       setPendingStaff((prev) => prev.map((staff) => staff.id === staffId ? { ...staff, status: 'Documents Pending' } : staff));
//       alert(`Staff ${staffId} rejection noted.`);
//     }
//   };
// 
//   const handleExportCSV = () => {
//     const data = pendingStaff.map((staff) => `"${staff.id}","${staff.name}","${staff.role}","${staff.department}","${staff.status}","${staff.submittedBy}"`).join('\n');
//     const blob = new Blob(['"Emp ID","Name","Role","Department","Status","Submitted By"\n' + data], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `staff_onboarding_${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//     setExportMenu(null);
//   };
// 
//   const handleExportExcel = () => {
//     const data = pendingStaff.map((staff) => `${staff.id}\t${staff.name}\t${staff.role}\t${staff.department}\t${staff.status}\t${staff.submittedBy}`).join('\n');
//     const blob = new Blob(['Emp ID\tName\tRole\tDepartment\tStatus\tSubmitted By\n' + data], { type: 'application/vnd.ms-excel' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `staff_onboarding_${new Date().toISOString().split('T')[0]}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//     setExportMenu(null);
//   };
// 
//   const handleExportPDF = () => {
//     alert('PDF export - print dialog will open');
//     window.print();
//     setExportMenu(null);
//   };
// 
//   return (
//     <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 4 }}>
//       <Paper elevation={0} sx={{ bgcolor: '#fff', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 100 }}>
//         <Box sx={{ px: 4, py: 2.5 }}>
//           <Stack direction="row" justifyContent="space-between" alignItems="center">
//             <Stack direction="row" spacing={2} alignItems="center">
//               <Box sx={{ p: 1.5, borderRadius: '10px', bgcolor: '#0d468912', color: '#0d4689', display: 'flex' }}>
//                 <Person />
//               </Box>
//               <Box>
//                 <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', color: '#1e293b', fontFamily: '"Poppins",sans-serif', lineHeight: 1.2 }}>
//                   Staff Management
//                 </Typography>
//                 <Typography sx={{ fontSize: '0.82rem', color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 0.3 }}>
//                   Manage staff onboarding, performance, and branch operations
//                 </Typography>
//               </Box>
//             </Stack>
//           </Stack>
//         </Box>
//         <Tabs
//           value={activeTab}
//           onChange={(event, newValue) => setActiveTab(newValue)}
//           variant="scrollable"
//           scrollButtons="auto"
//           sx={{
//             px: 4,
//             '& .MuiTab-root': {
//               fontWeight: 700,
//               fontSize: '0.9rem',
//               textTransform: 'none',
//               minHeight: 44,
//               mx: 0.5,
//               fontFamily: '"Poppins",sans-serif',
//             },
//             '& .Mui-selected': {
//               color: '#0d4689',
//             },
//             '& .MuiTabs-indicator': {
//               bgcolor: '#0d4689',
//               height: 3,
//             },
//           }}
//         >
//           <Tab label="Staff Onboarding" icon={<PersonAdd sx={{ fontSize: 18 }} />} iconPosition="start" />
//           <Tab label="Active Branch Staff" icon={<Verified sx={{ fontSize: 18 }} />} iconPosition="start" />
//           <Tab label="Top Performers" icon={<EmojiEvents sx={{ fontSize: 18 }} />} iconPosition="start" />
//           <Tab label="Top Performing Branch" icon={<AccountBalance sx={{ fontSize: 18 }} />} iconPosition="start" />
//         </Tabs>
//       </Paper>
// 
//       <Container maxWidth="xl" sx={{ pt: 4 }}>
//         <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
//           <KPICard title="Pending Approval" value={pendingStaff.filter((staff) => staff.status === 'Pending Approval').length} trend="+2" trendLabel="new this week" icon={<Person />} />
//           <KPICard title="Active Staff" value={activeStaff.length} helperText="Across all departments" icon={<Verified />} />
//           <KPICard title="This Month" value="8" helperText="New joinings completed" icon={<Badge />} />
//           <KPICard title="Avg Onboarding" value="5d" helperText="Time to complete process" icon={<PersonAdd />} />
//         </Box>
// 
//         <Menu anchorEl={exportMenu} open={Boolean(exportMenu)} onClose={() => setExportMenu(null)} PaperProps={{ sx: { borderRadius: 2, mt: 1 } }}>
//           <MenuItem onClick={handleExportCSV}><ListItemIcon><TableChart fontSize="small" sx={{ color: '#059669' }} /></ListItemIcon><ListItemText><Typography fontWeight={700}>Export as CSV</Typography></ListItemText></MenuItem>
//           <MenuItem onClick={handleExportExcel}><ListItemIcon><Description fontSize="small" sx={{ color: '#16a34a' }} /></ListItemIcon><ListItemText><Typography fontWeight={700}>Export as Excel</Typography></ListItemText></MenuItem>
//           <MenuItem onClick={handleExportPDF}><ListItemIcon><PictureAsPdf fontSize="small" sx={{ color: '#DC2626' }} /></ListItemIcon><ListItemText><Typography fontWeight={700}>Export as PDF</Typography></ListItemText></MenuItem>
//         </Menu>
// 
//         <Box sx={{ mt: 3 }}>
//           {activeTab === 0 && <StaffOnboarding pendingStaff={pendingStaff} handleApprove={handleApprove} handleReject={handleReject} setExportMenu={setExportMenu} />}
//           {activeTab === 1 && <ActiveBranchStaff activeStaff={activeStaff} />}
//           {activeTab === 2 && <TopPerformers topPerformers={topPerformers} />}
//           {activeTab === 3 && <TopPerformingBranch topBranches={topBranches} />}
//         </Box>
//       </Container>
//     </Box>
//   );
// }
// 