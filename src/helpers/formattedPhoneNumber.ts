import { parsePhoneNumberFromString } from 'libphonenumber-js';

export const formattedPhoneNumber = (
  phone: string | undefined | null,
): string => {
  if (!phone) return '';

  const phoneNumber = parsePhoneNumberFromString(phone);

  if (phoneNumber) {
    const countryCode = phoneNumber.countryCallingCode;
    const nationalNumber = phoneNumber.formatNational();

    return `+${countryCode} ${nationalNumber}`;
  }

  return phone;
};
