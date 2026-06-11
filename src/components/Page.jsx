import { forwardRef } from 'react';

import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet-async';
// material
import { Box } from '@mui/material';

// ----------------------------------------------------------------------

const Pages = forwardRef(({ children, title = '', ...other }, ref) => {
  // const userDetails = useSelector((state) => state?.loginReducer?.loginInfo);

  return (
    <Box ref={ref} {...other}>
      <Helmet>{title && <title>{title}</title>}</Helmet>
      {children}
    </Box>
  );
});

Pages.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  refreshPageComponent: PropTypes.any
};

export default Pages;
