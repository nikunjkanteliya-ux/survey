import { Chip } from '@mui/material';
import { computeTat } from '../../los/tat';

export default function TATBadge({ dueAtIso, paused = false, size = 'small' }) {
  const tat = computeTat({ dueAtIso, paused });

  const color =
    tat.state === 'breached'
      ? 'error'
      : tat.state === 'near'
        ? 'warning'
        : tat.state === 'paused'
          ? 'info'
          : 'default';

  const label =
    tat.state === 'paused'
      ? `TAT paused • ${tat.remainingLabel}`
      : tat.state === 'breached'
        ? `Breached • ${tat.remainingLabel}`
        : tat.state === 'near'
          ? `Due • ${tat.remainingLabel}`
          : `Due • ${tat.remainingLabel}`;

  return <Chip label={label} color={color} size={size} variant={tat.state === 'ok' ? 'outlined' : 'filled'} />;
}


