import { Box, Typography, Paper } from '@mui/material';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const P = '#0d4689';

export default function CaseTrendChart({ data }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', bgcolor: '#fff', height: 380, display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 2 }}>Case Business Trend</Typography>
      <Box sx={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={P} stopOpacity={0.2} />
                <stop offset="95%" stopColor={P} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#059669" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fill: '#64748b', fontWeight: 600 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fill: '#64748b' }} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontFamily: '"Poppins",sans-serif', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontFamily: '"Poppins",sans-serif', fontSize: 11, fontWeight: 600, color: '#475569', paddingTop: '10px' }} iconType="circle" />
            <Area type="monotone" dataKey="created" name="Created Cases" stroke={P} strokeWidth={3} fillOpacity={1} fill="url(#colorCreated)" />
            <Area type="monotone" dataKey="completed" name="Completed Cases" stroke="#059669" strokeWidth={3} fillOpacity={1} fill="url(#colorCompleted)" />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}
