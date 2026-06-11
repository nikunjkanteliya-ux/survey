import PropTypes from 'prop-types';
import { useMediaQuery, useTheme } from '@mui/material';

// ----------------------------------------------------------------------

MHidden.propTypes = {
  children: PropTypes.node,
  width: PropTypes.oneOf([
    'xsDown',
    'smDown',
    'mdDown',
    'lgDown',
    'xlDown',
    'xsUp',
    'smUp',
    'mdUp',
    'lgUp',
    'xlUp'
  ]).isRequired
};

export default function MHidden({ width, children }) {
  const theme = useTheme();
  const breakpoint = width.slice(0, 2); // Extract xs, sm, md, lg, xl

  const hiddenUp = useMediaQuery(theme.breakpoints.up(breakpoint));
  const hiddenDown = useMediaQuery(theme.breakpoints.down(breakpoint));

  if (width.endsWith('Down')) {
    return hiddenDown ? null : children;
  }

  if (width.endsWith('Up')) {
    return hiddenUp ? null : children;
  }

  return null;
}
