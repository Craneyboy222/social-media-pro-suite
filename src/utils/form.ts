import { logInfo } from './logger';

export function validateEmail(email: string): boolean {
  const isValid = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
  logInfo(`Email validation for ${email}: ${isValid}`);
  return isValid;
}

export function validatePassword(password: string): boolean {
  const isValid = password.length >= 8;
  logInfo(`Password validation: ${isValid}`);
  return isValid;
}

export function serializeForm(formElement: HTMLFormElement): object {
  const formData = new FormData(formElement);
  const serialized: { [key: string]: any } = {};
  formData.forEach((value, key) => {
    serialized[key] = value;
  });
  logInfo('Form serialized:', serialized);
  return serialized;
}