/* Event configuration */

export const EVENT_CONFIG = {
  maxParticipants: 1000,
  defaultVisibility: 'public',
  notification: {
    reminderTime: 24, // hours before the event
    channels: ['email', 'sms'],
    emailTemplate: 'default-event-reminder'
  },
  security: {
    allowGuestAccess: false,
    captchaEnabled: true
  }
};