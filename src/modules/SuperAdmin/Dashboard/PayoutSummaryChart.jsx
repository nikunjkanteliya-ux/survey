import { Box, Typography, Paper } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function PayoutSummaryChart({ data }) {
  const formatYAxis = (tickItem) => {
    return `₹${(tickItem / 100000).toFixed(0)}L`;
  };

  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', bgcolor: '#fff', height: 380, display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 2 }}>Payout Summary (Amount)</Typography>
      <Box sx={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fill: '#64748b', fontWeight: 600 }} dy={10} />
            <YAxis tickFormatter={formatYAxis} axisLine={false} tickLine={false} tick={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fill: '#64748b' }} />
            <Tooltip formatter={(val) => `₹${val.toLocaleString('en-IN')}`} cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontFamily: '"Poppins",sans-serif', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fontWeight: 600, color: '#475569', paddingTop: '10px' }} iconType="circle" />
            <Bar dataKey="paid" name="Paid" stackId="a" fill="#059669" radius={[0, 0, 4, 4]} />
            <Bar dataKey="pending" name="Pending" stackId="a" fill="#f59e0b" />
            <Bar dataKey="onHold" name="On Hold" stackId="a" fill="#64748b" />
            <Bar dataKey="disputed" name="Disputed" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}
