import { body, param, query, validationResult } from 'express-validator';

export const validateUser = [
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

export const validatePost = [
  body('content').isString().notEmpty()
];

export const validateEvent = [
  body('title').isString().notEmpty(),
  body('event_date').isISO8601()
];

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};