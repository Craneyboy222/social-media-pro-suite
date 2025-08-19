export const formatEmail = (email: string): string => {
  return email.trim().toLowerCase();
};

export const formatUsername = (username: string): string => {
  return username.trim();
};

export const formatPhoneNumber = (phoneNumber: string): string => {
  return phoneNumber.replace(/[^0-9]/g, '');
};