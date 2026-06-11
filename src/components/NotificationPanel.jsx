import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Badge,
  Chip,
  Button,
  Divider,
  Stack,
  Alert
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import NotificationsIcon from '@mui/icons-material/Notifications';
import InfoIcon from '@mui/icons-material/Info';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import AssignmentIcon from '@mui/icons-material/Assignment';
import UpdateIcon from '@mui/icons-material/Update';
import DeleteIcon from '@mui/icons-material/Delete';
import DoneAllIcon from '@mui/icons-material/DoneAll';

import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAllNotifications,
  getUnreadCount,
  NotificationType
} from '../los/notifications';

/**
 * NotificationPanel Component
 * 
 * Displays notifications in a drawer
 * 
 * @param {boolean} open - Drawer open state
 * @param {Function} onClose - Close handler
 */
export default function NotificationPanel({ open, onClose }) {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all'); // all, unread

  useEffect(() => {
    if (open) {
      loadNotifications();
    }
  }, [open, filter]);

  const loadNotifications = () => {
    const filters = filter === 'unread' ? { unreadOnly: true } : {};
    setNotifications(getNotifications(filters));
  };

  const handleNotificationClick = (notification) => {
    markAsRead(notification.id);
    loadNotifications();
    
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
      onClose();
    }
  };

  const handleMarkAllRead = () => {
    markAllAsRead();
    loadNotifications();
  };

  const handleDelete = (notificationId, event) => {
    event.stopPropagation();
    deleteNotification(notificationId);
    loadNotifications();
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all notifications?')) {
      clearAllNotifications();
      loadNotifications();
    }
  };

  const getNotificationIcon = (type) => {
    const iconMap = {
      [NotificationType.INFO]: <InfoIcon color="info" />,
      [NotificationType.SUCCESS]: <CheckCircleIcon color="success" />,
      [NotificationType.WARNING]: <WarningIcon color="warning" />,
      [NotificationType.ERROR]: <ErrorIcon color="error" />,
      [NotificationType.TAT_WARNING]: <AccessTimeIcon color="warning" />,
      [NotificationType.TAT_BREACH]: <ErrorIcon color="error" />,
      [NotificationType.QUERY_RAISED]: <QuestionAnswerIcon color="primary" />,
      [NotificationType.QUERY_RESPONDED]: <QuestionAnswerIcon color="success" />,
      [NotificationType.CASE_ASSIGNED]: <AssignmentIcon color="primary" />,
      [NotificationType.CASE_UPDATED]: <UpdateIcon color="info" />
    };

    return iconMap[type] || <NotificationsIcon />;
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date() - date) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    
    return date.toLocaleDateString();
  };

  const unreadCount = getUnreadCount();

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: { xs: '100%', sm: 400 } }
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" alignItems="center" spacing={1}>
              <NotificationsIcon color="primary" />
              <Typography variant="h6">Notifications</Typography>
              {unreadCount > 0 && (
                <Chip label={unreadCount} color="error" size="small" />
              )}
            </Stack>
            <IconButton onClick={onClose} size="small">
              <CloseIcon />
            </IconButton>
          </Stack>

          {/* Filter Buttons */}
          <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
            <Button
              size="small"
              variant={filter === 'all' ? 'contained' : 'outlined'}
              onClick={() => setFilter('all')}
            >
              All
            </Button>
            <Button
              size="small"
              variant={filter === 'unread' ? 'contained' : 'outlined'}
              onClick={() => setFilter('unread')}
            >
              Unread ({unreadCount})
            </Button>
          </Stack>
        </Box>

        {/* Notifications List */}
        <Box sx={{ flex: 1, overflow: 'auto' }}>
          {notifications.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <NotificationsIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
              <Typography variant="body2" color="text.secondary">
                {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
              </Typography>
            </Box>
          ) : (
            <List sx={{ p: 0 }}>
              {notifications.map((notification, index) => (
                <Box key={notification.id}>
                  <ListItem
                    disablePadding
                    secondaryAction={
                      <IconButton
                        edge="end"
                        size="small"
                        onClick={(e) => handleDelete(notification.id, e)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    }
                  >
                    <ListItemButton
                      onClick={() => handleNotificationClick(notification)}
                      sx={{
                        bgcolor: notification.read ? 'transparent' : 'action.hover',
                        '&:hover': {
                          bgcolor: notification.read ? 'action.hover' : 'action.selected'
                        }
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        {getNotificationIcon(notification.type)}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <Typography
                              variant="body2"
                              fontWeight={notification.read ? 400 : 600}
                              sx={{ flex: 1 }}
                            >
                              {notification.title}
                            </Typography>
                            {!notification.read && (
                              <Box
                                sx={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  bgcolor: 'primary.main'
                                }}
                              />
                            )}
                          </Stack>
                        }
                        secondary={
                          <>
                            <Typography variant="caption" display="block" sx={{ mt: 0.5 }}>
                              {notification.message}
                            </Typography>
                            <Typography variant="caption" color="text.disabled" sx={{ mt: 0.5 }}>
                              {getTimeAgo(notification.createdAt)}
                            </Typography>
                          </>
                        }
                      />
                    </ListItemButton>
                  </ListItem>
                  {index < notifications.length - 1 && <Divider />}
                </Box>
              ))}
            </List>
          )}
        </Box>

        {/* Footer Actions */}
        {notifications.length > 0 && (
          <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
            <Stack spacing={1}>
              {unreadCount > 0 && (
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<DoneAllIcon />}
                  onClick={handleMarkAllRead}
                >
                  Mark All as Read
                </Button>
              )}
              <Button
                fullWidth
                variant="outlined"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={handleClearAll}
              >
                Clear All
              </Button>
            </Stack>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
