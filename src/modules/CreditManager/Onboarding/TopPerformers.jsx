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
// import { EmojiEvents } from '@mui/icons-material';
// 
// export default function TopPerformers({ topPerformers }) {
//   return (
//     <Paper sx={{ p: 3, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
//       <Box>
//         <Typography variant="h6" fontWeight={900} sx={{ mb: 3 }}>Top Performing Staff</Typography>
//         <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3 }}>
//           {topPerformers.map((staff, idx) => (
//             <Card key={staff.id} sx={{ borderRadius: 3, border: '2px solid #f0f0f0' }}>
//               <CardContent sx={{ p: 3 }}>
//                 <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
//                   <Avatar sx={{ bgcolor: idx === 0 ? '#FFD700' : idx === 1 ? '#C0C0C0' : idx === 2 ? '#CD7F32' : '#0d4689', width: 56, height: 56, fontSize: '1.5rem', fontWeight: 900 }}>
//                     {idx < 3 ? `#${idx + 1}` : staff.name.charAt(0)}
//                   </Avatar>
//                   <Box sx={{ flex: 1 }}>
//                     <Typography variant="h6" fontWeight={900}>{staff.name}</Typography>
//                     <Typography variant="caption" color="text.secondary">{staff.role}</Typography>
//                   </Box>
//                   <EmojiEvents sx={{ fontSize: 32, color: idx === 0 ? '#FFD700' : '#cbd5e1' }} />
//                 </Stack>
//                 <Divider sx={{ my: 2 }} />
//                 <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
//                   <Box><Typography variant="caption" color="text.secondary">Cases Handled</Typography><Typography variant="body1" fontWeight={700}>{staff.casesHandled}</Typography></Box>
//                   <Box><Typography variant="caption" color="text.secondary">Accuracy</Typography><Typography variant="body1" fontWeight={700} color="#059669">{staff.accuracy}%</Typography></Box>
//                   <Box><Typography variant="caption" color="text.secondary">Avg TAT</Typography><Typography variant="body1" fontWeight={700}>{staff.avgTAT}d</Typography></Box>
//                   <Box><Typography variant="caption" color="text.secondary">Rating</Typography><Typography variant="body1" fontWeight={700} color="#0d4689">{staff.rating}/10</Typography></Box>
//                 </Box>
//               </CardContent>
//             </Card>
//           ))}
//         </Box>
//       </Box>
//     </Paper>
//   );
// }
// 