/**
 * Notification System
 * 
 * Manages in-app notifications with persistence
 */

const NOTIFICATION_STORAGE_KEY = 'los_notifications';

export const NotificationType = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  TAT_WARNING: 'tat_warning',
  TAT_BREACH: 'tat_breach',
  QUERY_RAISED: 'query_raised',
  QUERY_RESPONDED: 'query_responded',
  CASE_ASSIGNED: 'case_assigned',
  CASE_UPDATED: 'case_updated'
};

/**
 * Create a notification
 * @param {Object} notification - Notification data
 * @returns {Object} - Created notification with ID and timestamp
 */
export function createNotification({
  type = NotificationType.INFO,
  title,
  message,
  caseId = null,
  actionUrl = null,
  metadata = {}
}) {
  const notification = {
    id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type,
    title,
    message,
    caseId,
    actionUrl,
    metadata,
    createdAt: new Date().toISOString(),
    read: false
  };

  const notifications = getNotifications();
  notifications.unshift(notification);
  
  // Keep only last 100 notifications
  const trimmed = notifications.slice(0, 100);
  saveNotifications(trimmed);

  return notification;
}

/**
 * Get all notifications
 * @param {Object} filters - Filter options
 * @returns {Array} - Array of notifications
 */
export function getNotifications(filters = {}) {
  try {
    const stored = localStorage.getItem(NOTIFICATION_STORAGE_KEY);
    let notifications = stored ? JSON.parse(stored) : [];

    // Apply filters
    if (filters.unreadOnly) {
      notifications = notifications.filter(n => !n.read);
    }

    if (filters.type) {
      notifications = notifications.filter(n => n.type === filters.type);
    }

    if (filters.caseId) {
      notifications = notifications.filter(n => n.caseId === filters.caseId);
    }

    if (filters.limit) {
      notifications = notifications.slice(0, filters.limit);
    }

    return notifications;
  } catch {
    return [];
  }
}

/**
 * Save notifications to storage
 * @param {Array} notifications - Notifications array
 */
function saveNotifications(notifications) {
  try {
    localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(notifications));
  } catch (error) {
    console.error('Failed to save notifications:', error);
  }
}

/**
 * Mark notification as read
 * @param {string} notificationId - Notification ID
 */
export function markAsRead(notificationId) {
  const notifications = getNotifications();
  const notification = notifications.find(n => n.id === notificationId);
  
  if (notification) {
    notification.read = true;
    saveNotifications(notifications);
  }
}

/**
 * Mark all notifications as read
 */
export function markAllAsRead() {
  const notifications = getNotifications();
  notifications.forEach(n => n.read = true);
  saveNotifications(notifications);
}

/**
 * Delete a notification
 * @param {string} notificationId - Notification ID
 */
export function deleteNotification(notificationId) {
  const notifications = getNotifications();
  const filtered = notifications.filter(n => n.id !== notificationId);
  saveNotifications(filtered);
}

/**
 * Clear all notifications
 */
export function clearAllNotifications() {
  localStorage.removeItem(NOTIFICATION_STORAGE_KEY);
}

/**
 * Get unread notification count
 * @returns {number} - Count of unread notifications
 */
export function getUnreadCount() {
  return getNotifications({ unreadOnly: true }).length;
}

/**
 * Create TAT warning notification
 * @param {Object} caseData - Case data
 */
export function notifyTATWarning(caseData) {
  return createNotification({
    type: NotificationType.TAT_WARNING,
    title: 'TAT Warning',
    message: `Case ${caseData.id} has less than 6 hours remaining`,
    caseId: caseData.id,
    actionUrl: `/cases/${caseData.id}`,
    metadata: { tatDueAt: caseData.tatDueAt }
  });
}

/**
 * Create TAT breach notification
 * @param {Object} caseData - Case data
 */
export function notifyTATBreach(caseData) {
  return createNotification({
    type: NotificationType.TAT_BREACH,
    title: 'TAT Breached!',
    message: `Case ${caseData.id} has exceeded its TAT deadline`,
    caseId: caseData.id,
    actionUrl: `/cases/${caseData.id}`,
    metadata: { tatDueAt: caseData.tatDueAt }
  });
}

/**
 * Create query raised notification
 * @param {Object} queryData - Query data
 */
export function notifyQueryRaised(queryData) {
  return createNotification({
    type: NotificationType.QUERY_RAISED,
    title: 'New Query Raised',
    message: `Query raised on case ${queryData.caseId}: ${queryData.subject}`,
    caseId: queryData.caseId,
    actionUrl: `/cases/${queryData.caseId}`,
    metadata: { queryId: queryData.id }
  });
}

/**
 * Create query responded notification
 * @param {Object} queryData - Query data
 */
export function notifyQueryResponded(queryData) {
  return createNotification({
    type: NotificationType.QUERY_RESPONDED,
    title: 'Query Response Received',
    message: `Response received for query on case ${queryData.caseId}`,
    caseId: queryData.caseId,
    actionUrl: `/cases/${queryData.caseId}`,
    metadata: { queryId: queryData.id }
  });
}

/**
 * Create case assigned notification
 * @param {Object} caseData - Case data
 */
export function notifyCaseAssigned(caseData) {
  return createNotification({
    type: NotificationType.CASE_ASSIGNED,
    title: 'New Case Assigned',
    message: `Case ${caseData.id} has been assigned to you`,
    caseId: caseData.id,
    actionUrl: `/cases/${caseData.id}`,
    metadata: { assignedBy: caseData.assignedBy }
  });
}

/**
 * Create case updated notification
 * @param {Object} caseData - Case data
 * @param {string} updateType - Type of update
 */
export function notifyCaseUpdated(caseData, updateType) {
  return createNotification({
    type: NotificationType.CASE_UPDATED,
    title: 'Case Updated',
    message: `Case ${caseData.id} has been ${updateType}`,
    caseId: caseData.id,
    actionUrl: `/cases/${caseData.id}`,
    metadata: { updateType }
  });
}

/**
 * Check for TAT breaches and create notifications
 * Should be called periodically (e.g., every 5 minutes)
 */
export function checkTATBreaches(cases) {
  const now = new Date();
  const notifications = [];

  cases.forEach(caseData => {
    if (!caseData.tatDueAt) return;

    const due = new Date(caseData.tatDueAt);
    const hoursRemaining = (due - now) / (1000 * 60 * 60);

    // Check if already notified
    const existingNotifications = getNotifications({
      caseId: caseData.id,
      type: NotificationType.TAT_BREACH
    });

    const alreadyNotifiedBreach = existingNotifications.length > 0;

    // Breach notification
    if (hoursRemaining < 0 && !alreadyNotifiedBreach) {
      notifications.push(notifyTATBreach(caseData));
    }

    // Warning notification (6 hours before)
    const warningNotifications = getNotifications({
      caseId: caseData.id,
      type: NotificationType.TAT_WARNING
    });

    const alreadyNotifiedWarning = warningNotifications.length > 0;

    if (hoursRemaining > 0 && hoursRemaining < 6 && !alreadyNotifiedWarning) {
      notifications.push(notifyTATWarning(caseData));
    }
  });

  return notifications;
}
