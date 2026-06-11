// import {
//   Box,
//   Paper,
//   Typography,
//   Card,
//   CardContent,
//   Stack,
//   Avatar,
//   Divider,
// } from '@mui/material';
// 
// export default function ActiveBranchStaff({ activeStaff }) {
//   return (
//     <Paper sx={{ p: 3, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
//       <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2 }}>
//         {activeStaff.map((staff) => (
//           <Card key={staff.id} sx={{ borderRadius: 2, border: '1px solid #f0f0f0', transition: '0.2s', '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transform: 'translateY(-2px)' } }}>
//             <CardContent sx={{ p: 2.5 }}>
//               <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
//                 <Avatar sx={{ bgcolor: '#0d4689', width: 48, height: 48, fontSize: '1.2rem', fontWeight: 700 }}>{staff.name.charAt(0)}</Avatar>
//                 <Box sx={{ flex: 1 }}>
//                   <Typography variant="body2" fontWeight={700} sx={{ lineHeight: 1.2 }}>{staff.name}</Typography>
//                   <Typography variant="caption" color="text.secondary">{staff.id}</Typography>
//                 </Box>
//               </Stack>
//               <Divider sx={{ my: 1.5 }} />
//               <Stack spacing={1}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography variant="caption" color="text.secondary">Role</Typography><Typography variant="caption" fontWeight={700}>{staff.role}</Typography></Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography variant="caption" color="text.secondary">Dept</Typography><Typography variant="caption" fontWeight={700}>{staff.department}</Typography></Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography variant="caption" color="text.secondary">Cases</Typography><Typography variant="caption" fontWeight={700}>{staff.casesHandled}</Typography></Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography variant="caption" color="text.secondary">Performance</Typography><Typography variant="caption" fontWeight={700} color={staff.performance >= 90 ? '#059669' : '#D97706'}>{staff.performance}%</Typography></Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography variant="caption" color="text.secondary">Joined</Typography><Typography variant="caption" fontWeight={700}>{new Date(staff.joiningDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</Typography></Box>
//               </Stack>
//             </CardContent>
//           </Card>
//         ))}
//       </Box>
//     </Paper>
//   );
// }
// 