// import {
//   Box,
//   Paper,
//   IconButton,
//   Tooltip,
//   Typography,
//   Chip,
//   Stack,
// } from '@mui/material';
// import {
//   Visibility,
//   CheckCircle,
//   FileDownload,
//   Refresh,
//   PersonAdd,
//   Cancel,
// } from '@mui/icons-material';
// import { MaterialReactTable } from 'material-react-table';
// import { useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// 
// export default function StaffOnboarding({ pendingStaff, handleApprove, handleReject, setExportMenu }) {
//   const navigate = useNavigate();
//   const [rowSelection, setRowSelection] = useState({});
// 
//   const openRecommendationJourney = () => {
//     window.open('/credit-manager/staff-onboarding-recommendation', '_blank', 'noopener,noreferrer');
//   };
// 
//   const getStatusColor = (status) => ({
//     'Pending Approval': { bg: '#FEF3C7', color: '#D97706' },
//     'Documents Pending': { bg: '#FEE2E2', color: '#DC2626' },
//     'Under Review': { bg: '#DBEAFE', color: '#0d4689' },
//     'Active': { bg: '#D1FAE5', color: '#059669' },
//   }[status] || { bg: '#F3F4F6', color: '#64748b' });
// 
//   const getDocStatusColor = (status) => ({
//     'Complete': { bg: '#D1FAE5', color: '#059669' },
//     'Pending': { bg: '#FEE2E2', color: '#DC2626' },
//   }[status] || { bg: '#F3F4F6', color: '#64748b' });
// 
//   const columns = useMemo(
//     () => [
//       { accessorKey: 'id', header: 'Emp ID', size: 100, Cell: ({ cell }) => <Typography sx={{ fontWeight: 700, fontSize: 12, color: '#0d4689', fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography> },
//       { accessorKey: 'name', header: 'Full Name', size: 150, Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{cell.getValue()}</Typography> },
//       { accessorKey: 'role', header: 'Role', size: 150, Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography> },
//       { accessorKey: 'department', header: 'Department', size: 130, Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography> },
//       { accessorKey: 'experience', header: 'Experience', size: 100, Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography> },
//       {
//         accessorKey: 'documentStatus',
//         header: 'Documents',
//         size: 110,
//         Cell: ({ cell }) => {
//           const colors = getDocStatusColor(cell.getValue());
//           return <Chip label={cell.getValue()} size="small" sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700, fontSize: '0.7rem' }} />;
//         },
//       },
//       {
//         accessorKey: 'status',
//         header: 'Status',
//         size: 140,
//         Cell: ({ cell }) => {
//           const colors = getStatusColor(cell.getValue());
//           return <Chip label={cell.getValue()} size="small" sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700 }} />;
//         },
//       },
//       { accessorKey: 'submittedBy', header: 'Submitted By', size: 140, Cell: ({ cell }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{cell.getValue()}</Typography> },
//       {
//         accessorKey: 'actions',
//         header: 'Actions',
//         size: 160,
//         enableSorting: false,
//         enableHiding: false,
//         Cell: ({ row }) => (
//           <Stack direction="row" spacing={1}>
//             <Tooltip title="Approve">
//               <IconButton size="small" onClick={() => handleApprove(row.original.id)} sx={{ bgcolor: '#D1FAE5', color: '#059669', '&:hover': { bgcolor: '#A7F3D0' } }}>
//                 <CheckCircle sx={{ fontSize: 18 }} />
//               </IconButton>
//             </Tooltip>
//             <Tooltip title="View">
//               <IconButton size="small" onClick={() => navigate(`/credit-manager/onboard/${row.original.id}`)} sx={{ bgcolor: '#F3F4F6', color: '#64748b', '&:hover': { bgcolor: '#E5E7EB' } }}>
//                 <Visibility sx={{ fontSize: 18 }} />
//               </IconButton>
//             </Tooltip>
//             <Tooltip title="Reject">
//               <IconButton size="small" onClick={() => handleReject(row.original.id)} sx={{ bgcolor: '#FEE2E2', color: '#DC2626', '&:hover': { bgcolor: '#FECACA' } }}>
//                 <Cancel sx={{ fontSize: 18 }} />
//               </IconButton>
//             </Tooltip>
//           </Stack>
//         ),
//       },
//     ],
//     [navigate, handleApprove, handleReject]
//   );
// 
//   return (
//     <Paper sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
//       <MaterialReactTable
//         columns={columns}
//         data={pendingStaff}
//         enableRowSelection
//         onRowSelectionChange={setRowSelection}
//         state={{ rowSelection }}
//         enableGlobalFilter
//         enableSorting
//         enableHiding
//         initialState={{ density: 'comfortable', showGlobalFilter: false, pagination: { pageSize: 10, pageIndex: 0 } }}
//         enableColumnActions={false}
//         enableDensityToggle={false}
//         enableFullScreenToggle={false}
//         enableColumnOrdering={false}
//         renderTopToolbarCustomActions={() => (
//           <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 0.5 }}>
//             <Tooltip title="Export Data"><IconButton onClick={(e) => setExportMenu(e.currentTarget)} sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689' }}><FileDownload sx={{ fontSize: 20 }} /></IconButton></Tooltip>
//             <Tooltip title="Refresh"><IconButton onClick={() => window.location.reload()} sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689' }}><Refresh sx={{ fontSize: 20 }} /></IconButton></Tooltip>
//             <Tooltip title="Recommend New Staff"><IconButton onClick={openRecommendationJourney} sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: '#0d4689' }}><PersonAdd sx={{ fontSize: 20 }} /></IconButton></Tooltip>
//           </Box>
//         )}
//         muiTableContainerProps={{ sx: { height: 'calc(100vh - 280px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } }}
//         muiTopToolbarProps={{ sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } }}
//         muiTableHeadCellProps={{ sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } }}
//         muiTableBodyCellProps={{ sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } }}
//         muiTableBodyRowProps={{ sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' } } }}
//         muiTablePaperProps={{ elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } }}
//       />
//     </Paper>
//   );
// }
// 