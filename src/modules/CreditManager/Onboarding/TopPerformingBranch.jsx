// import {
//   Box,
//   Paper,
//   Typography,
//   Card,
//   CardContent,
//   Stack,
//   Avatar,
//   LinearProgress,
// } from '@mui/material';
// import { AccountBalance } from '@mui/icons-material';
// 
// export default function TopPerformingBranch({ topBranches }) {
//   return (
//     <Paper sx={{ p: 3, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
//       <Box>
//         <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>Branch Performance Leaderboard</Typography>
//         <Box sx={{ display: 'grid', gap: 3 }}>
//           {topBranches.map((branch, idx) => (
//             <Card key={branch.branchCode} sx={{ borderRadius: 3, border: '2px solid #f0f0f0' }}>
//               <CardContent sx={{ p: 3 }}>
//                 <Stack direction="row" spacing={3} alignItems="center">
//                   <Avatar sx={{ bgcolor: idx === 0 ? '#FFD700' : idx === 1 ? '#C0C0C0' : idx === 2 ? '#CD7F32' : '#0d4689', width: 64, height: 64, fontSize: '1.8rem', fontWeight: 900 }}>
//                     #{idx + 1}
//                   </Avatar>
//                   <Box sx={{ flex: 1 }}>
//                     <Typography variant="h6" fontWeight={900}>{branch.branchName}</Typography>
//                     <Typography variant="caption" color="text.secondary">Branch Code: {branch.branchCode}</Typography>
//                     <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, mt: 2 }}>
//                       <Box><Typography variant="caption" color="text.secondary">Staff</Typography><Typography variant="body1" fontWeight={700}>{branch.staff}</Typography></Box>
//                       <Box><Typography variant="caption" color="text.secondary">Cases</Typography><Typography variant="body1" fontWeight={700}>{branch.casesProcessed}</Typography></Box>
//                       <Box><Typography variant="caption" color="text.secondary">Accuracy</Typography><LinearProgress variant="determinate" value={branch.accuracy} sx={{ height: 8, borderRadius: 4, mt: 0.5, bgcolor: '#f0f0f0', '& .MuiLinearProgress-bar': { bgcolor: '#059669' } }} /><Typography variant="caption" fontWeight={700}>{branch.accuracy}%</Typography></Box>
//                       <Box><Typography variant="caption" color="text.secondary">SLA</Typography><LinearProgress variant="determinate" value={branch.sla} sx={{ height: 8, borderRadius: 4, mt: 0.5, bgcolor: '#f0f0f0', '& .MuiLinearProgress-bar': { bgcolor: '#0d4689' } }} /><Typography variant="caption" fontWeight={700}>{branch.sla}%</Typography></Box>
//                     </Box>
//                   </Box>
//                   <AccountBalance sx={{ fontSize: 48, color: '#cbd5e1' }} />
//                 </Stack>
//               </CardContent>
//             </Card>
//           ))}
//         </Box>
//       </Box>
//     </Paper>
//   );
// }
// 