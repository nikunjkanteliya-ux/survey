import { Box, Typography, Paper } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const P = '#0d4689';

export default function OnboardingStatusChart({ data }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', bgcolor: '#fff', height: 380, display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 2 }}>Onboarding Pipeline</Typography>
      <Box sx={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="group" axisLine={false} tickLine={false} tick={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fill: '#64748b', fontWeight: 600 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fill: '#64748b' }} />
            <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontFamily: '"Poppins",sans-serif', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fontWeight: 600, color: '#475569', paddingTop: '10px' }} iconType="circle" />
            <Bar dataKey="Draft" stackId="a" fill="#e2e8f0" radius={[0, 0, 4, 4]} />
            <Bar dataKey="Submitted" stackId="a" fill="#94a3b8" />
            <Bar dataKey="KYCPending" name="KYC Pending" stackId="a" fill="#f59e0b" />
            <Bar dataKey="AgreementPending" name="Agreement Pending" stackId="a" fill="#3b82f6" />
            <Bar dataKey="Approved" stackId="a" fill="#059669" />
            <Bar dataKey="Rejected" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}
