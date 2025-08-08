/* Form configuration */

export const FORM_VALIDATION = {
  email: {
    regex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    errorMessage: 'Invalid email address'
  },
  phone: {
    regex: /^\+(?:[0-9] ?){6,14}[0-9]$/,
    errorMessage: 'Invalid phone number'
  },
  required: {
    errorMessage: 'This field is required'
  },
  maxLength: {
    default: 255,
    errorMessage: 'Exceeds maximum length'
  }
};

export const FORM_ERROR_CODES = {
  INVALID_EMAIL: 'FORM_INVALID_EMAIL',
  INVALID_PHONE: 'FORM_INVALID_PHONE',
  REQUIRED_FIELD: 'FORM_REQUIRED_FIELD',
  MAX_LENGTH_EXCEEDED: 'FORM_MAX_LENGTH_EXCEEDED'
};