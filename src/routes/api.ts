import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "What would be the next social media platform or niche it ...", description: "Modern What would be the next social media platform or niche it ... app with enterprise quality.", quality: 'enterprise' });
});
export default api;
