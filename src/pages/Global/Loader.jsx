import { Backdrop, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';

Loader.propTypes = {
  openLoader: PropTypes.bool
};

export default function Loader({ openLoader }) {
  return (
    <Backdrop
      sx={{
        color: '#fff',
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
      open={openLoader}
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}
