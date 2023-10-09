import { COUNTRY_CODES, CountryCode } from '@/constants';
import { number, object, string } from 'yup';

import { isPossiblePhoneNumber } from 'libphonenumber-js';

export const phone = object().shape({
  id: number().required(),
  number: string().test(
    'regex-match',
    'Invalid number',
    (value, { parent: { id } }) => {
      const country = COUNTRY_CODES.find(
        country => country.id === id,
      ) as CountryCode;

      if (!country) {
        return false;
      }

      return isPossiblePhoneNumber(`${country.code}${value}`, country.country);
    },
  ),
});
