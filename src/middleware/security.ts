import helmet from 'helmet';

export const securityMiddleware = [
  helmet(),
  // Add other security headers as needed
];