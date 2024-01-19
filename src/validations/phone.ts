import { COUNTRY_CODES, CountryCode } from '@/constants';
import { number, object, string } from 'yup';

import { parse } from 'libphonenumber-js';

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

      if (country.country === 'CN') {
        return value?.replace(/\D/g, '').length === 11;
      }

      return !!Object.keys(parse(`${country.code}${value}`)).length;
    },
  ),
});
