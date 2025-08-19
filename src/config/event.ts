/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 100, // Maximum number of event listeners
  logging: true, // Enable logging for event handling
  errorHandling: {
    logErrors: true, // Log errors during event handling
    notifyAdmin: true, // Notify admin on critical errors
    adminEmail: 'admin@example.com' // Admin email for notifications
  },
  notificationSettings: {
    email: true, // Enable email notifications for events
    sms: false, // Enable SMS notifications for events
    push: true // Enable push notifications for events
  }
};