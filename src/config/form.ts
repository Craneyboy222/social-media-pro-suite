/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 50,
      regex: /^[a-zA-Z0-9_]+$/,
      errorMessage: 'Username must be 3-50 characters long and can only contain letters, numbers, and underscores.'
    },
    email: {
      regex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
      errorMessage: 'Invalid email address format.'
    },
    password: {
      minLength: 8,
      errorMessage: 'Password must be at least 8 characters long.'
    }
  },
  submission: {
    timeout: 10000 // Form submission timeout in milliseconds
  }
};