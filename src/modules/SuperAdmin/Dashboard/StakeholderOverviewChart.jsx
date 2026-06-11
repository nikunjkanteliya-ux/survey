import { Box, Typography, Paper } from '@mui/material';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#0d4689', '#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];

export default function StakeholderOverviewChart({ data }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', bgcolor: '#fff', height: 380, display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 2 }}>Stakeholder Overview</Typography>
      <Box sx={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="45%" innerRadius={70} outerRadius={110} paddingAngle={2} dataKey="value" stroke="none">
              {data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 700 }} />
            <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fontWeight: 600, color: '#475569' }} />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}
