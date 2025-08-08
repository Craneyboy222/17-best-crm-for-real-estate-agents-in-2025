import { body } from 'express-validator';

export const leadValidationRules = [
  body('name').isString().isLength({ min: 1 }).withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').isMobilePhone().withMessage('Valid phone number is required')
];

export const contactValidationRules = [
  body('name').isString().isLength({ min: 1 }).withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required')
];

export const opportunityValidationRules = [
  body('stage').isString().withMessage('Stage is required'),
  body('value').isDecimal().withMessage('Valid value is required')
];