import PropTypes from 'prop-types';
import { Box } from '@mui/material';

import { COMPANY_LOGO, COMPANY_LOGO_ISOPENSIDEBAR } from '../pages/Global/Constants';

// ----------------------------------------------------------------------

Logo.propTypes = {
  sx: PropTypes.object,
  isOpenSidebar: PropTypes.bool
};

export default function Logo({ sx, isOpenSidebar }) {
  return (
    <Box
      component="img"
      src={isOpenSidebar ? COMPANY_LOGO : COMPANY_LOGO_ISOPENSIDEBAR}
      sx={{
        width: isOpenSidebar ? 120 : 40,
        height: 40,
        ...sx,
        transition: 'all 0.2s'
      }}
    />
  );
}
