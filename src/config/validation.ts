import { body, param } from 'express-validator';

export const userValidationRules = () => [
  body('username').isString().isLength({ min: 3, max: 50 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 8 }),
];

export const postValidationRules = () => [
  body('content').isString().isLength({ max: MAX_CONTENT_LENGTH }),
];

export const commentValidationRules = () => [
  body('content').isString().isLength({ max: MAX_COMMENT_LENGTH }),
];