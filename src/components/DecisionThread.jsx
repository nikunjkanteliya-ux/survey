import { useState } from 'react';
import { Box, Typography, IconButton, Stack, Paper, TextField, Button, Drawer, Avatar } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';

const P = '#0d4689';

export default function DecisionThread({ open, onClose, caseId }) {
  const [inputValue, setInputValue] = useState('');
  const [localMessages, setLocalMessages] = useState([]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setLocalMessages([...localMessages, { text: inputValue, time: 'Just now' }]);
    setInputValue('');
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 400 } } }}>
      <Box sx={{ p: 2, borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', color: '#1e293b' }}>
          Query Thread — {caseId || 'Unknown'}
        </Typography>
        <IconButton size="small" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Box sx={{ flex: 1, overflowY: 'auto', p: 2, bgcolor: '#f8fafc' }}>
        <Stack spacing={2}>
          {/* Mock Chat Messages */}
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Avatar sx={{ width: 32, height: 32, bgcolor: '#e2e8f0', color: '#475569', fontSize: 13, fontWeight: 700 }}>AM</Avatar>
            <Box>
              <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, bgcolor: '#fff', border: '1px solid #e2e8f0' }}>
                <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', color: '#1e293b' }}>
                  The uploaded property document is blurry. Please re-upload a clear copy.
                </Typography>
              </Paper>
              <Typography sx={{ fontSize: 10, color: '#94a3b8', mt: 0.5, ml: 1, fontFamily: '"Poppins",sans-serif' }}>
                Agency Manager • 2 hours ago
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.5, flexDirection: 'row-reverse' }}>
            <Avatar sx={{ width: 32, height: 32, bgcolor: `${P}20`, color: P, fontSize: 13, fontWeight: 700 }}>ME</Avatar>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, bgcolor: P, color: '#fff' }}>
                <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>
                  I have asked the field agent to re-visit and upload it by today evening.
                </Typography>
              </Paper>
              <Typography sx={{ fontSize: 10, color: '#94a3b8', mt: 0.5, mr: 1, fontFamily: '"Poppins",sans-serif' }}>
                You • 1 hour ago
              </Typography>
            </Box>
          </Box>
          {localMessages.map((msg, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1.5, flexDirection: 'row-reverse' }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: `${P}20`, color: P, fontSize: 13, fontWeight: 700 }}>ME</Avatar>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, bgcolor: P, color: '#fff' }}>
                  <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>
                    {msg.text}
                  </Typography>
                </Paper>
                <Typography sx={{ fontSize: 10, color: '#94a3b8', mt: 0.5, mr: 1, fontFamily: '"Poppins",sans-serif' }}>
                  You • {msg.time}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>
      <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0', bgcolor: '#fff' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 1 }}>
          <TextField
            size="small"
            fullWidth
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}
          />
          <Button variant="contained" onClick={handleSend} sx={{ bgcolor: P, minWidth: 40, px: 0 }}>
            <SendIcon sx={{ fontSize: 18 }} />
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
