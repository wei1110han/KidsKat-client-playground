import { COUNTRY_CODES, CountryCode } from '@/constants';
import { boolean, number, object, string } from 'yup';

export const schema = object({
  name: string().required('Name is required'),
  nickname: string().required('Nickname is required'),
  accepted: boolean().oneOf(
    [true],
    'You should agree with terms and Conditions and Privacy Policy',
  ),
  phone: object().shape({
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

        return country.regex.test(value as string);
      },
    ),
  }),
});
