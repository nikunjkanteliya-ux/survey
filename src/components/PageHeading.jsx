// material
import { styled } from '@mui/material/styles';
import { Box, List, ListItemText, ListItemIcon } from '@mui/material';

// ----------------------------------------------------------------------
const ListItemStyle = styled(Box)(({ theme }) => ({
  ...theme.typography.body2,
  position: 'relative',
  textTransform: 'uppercase',
  color: theme.palette.secondary.main,
  fontSize: 18,
  display: 'flex',
  justifyContent: 'center',
  fontWeight: 'bold',
  padding: theme.spacing(1, 0)
}));

const ListItemIconStyle = styled(ListItemIcon)(({ theme }) => ({
  width: 22,
  height: 22,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: theme.spacing(1),
  paddingTop: theme.spacing(0.75)
}));

// ----------------------------------------------------------------------
export default function PageTitle({ icon, info, ...other }) {
  return (
    <Box {...other}>
      <List disablePadding>
        <ListItemStyle>
          {icon && <ListItemIconStyle>{icon}</ListItemIconStyle>}
          <ListItemText disableTypography primary={info} />
        </ListItemStyle>
      </List>
    </Box>
  );
}
