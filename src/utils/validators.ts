const EMAIL_REGEX = /^[^\s@.]+(\.[^\s@.]+)*@[^\s@.]+(\.[^\s@.]+)+$/;

export const isValidEmail = (email: string): boolean => EMAIL_REGEX.test(email);

export const isNotEmpty = (value: string): boolean => value.trim().length > 0;
