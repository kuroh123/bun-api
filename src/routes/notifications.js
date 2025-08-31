const express = require('express');
const router = express.Router();

// In-memory storage for notifications (use database in production)
let notifications = [];

// POST /api/notifications - Send notification
router.post('/', async (req, res) => {
  try {
    const { targetUser, title, message, type, data } = req.body;
    
    // Validate required fields
    if (!targetUser || !title || !message || !type) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: targetUser, title, message, type'
      });
    }
    
    const notification = {
      id: Date.now().toString(),
      targetUser,
      title,
      message,
      type,
      data: data || {},
      timestamp: new Date().toISOString(),
      read: false
    };
    
    notifications.push(notification);
    
    console.log(`📱 New notification for ${targetUser}: ${message}`);
    
    res.json({
      success: true,
      message: 'Notification sent successfully',
      data: notification
    });
  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending notification',
      error: error.message
    });
  }
});

// GET /api/notifications/:userId - Get notifications for user
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 50, unreadOnly = false } = req.query;
    
    let userNotifications = notifications
      .filter(notif => notif.targetUser === userId);
    
    if (unreadOnly === 'true') {
      userNotifications = userNotifications.filter(notif => !notif.read);
    }
    
    userNotifications = userNotifications
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, parseInt(limit));
    
    res.json({
      success: true,
      data: userNotifications,
      count: userNotifications.length
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching notifications',
      error: error.message
    });
  }
});

// PUT /api/notifications/:id/read - Mark notification as read
router.put('/:id/read', async (req, res) => {
  try {
    const { id } = req.params;
    
    const notification = notifications.find(notif => notif.id === id);
    if (notification) {
      notification.read = true;
      console.log(`✅ Notification ${id} marked as read`);
    }
    
    res.json({
      success: true,
      message: 'Notification marked as read'
    });
  } catch (error) {
    console.error('Error updating notification:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating notification',
      error: error.message
    });
  }
});

// DELETE /api/notifications/:id - Delete notification
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const index = notifications.findIndex(notif => notif.id === id);
    if (index > -1) {
      notifications.splice(index, 1);
      console.log(`🗑️ Notification ${id} deleted`);
    }
    
    res.json({
      success: true,
      message: 'Notification deleted'
    });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting notification',
      error: error.message
    });
  }
});

// GET /api/notifications - Get all notifications (for testing)
router.get('/', async (req, res) => {
  try {
    res.json({
      success: true,
      data: notifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
      count: notifications.length
    });
  } catch (error) {
    console.error('Error fetching all notifications:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching notifications',
      error: error.message
    });
  }
});

module.exports = router;
