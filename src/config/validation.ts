/* Validation rules */

import { body } from 'express-validator';

export const userValidationRules = [
  body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters long'),
  body('email').isEmail().withMessage('Must be a valid email address'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
];

export const postValidationRules = [
  body('content').notEmpty().withMessage('Content cannot be empty'),
  body('privacy_settings').isJSON().withMessage('Privacy settings must be a valid JSON object')
];