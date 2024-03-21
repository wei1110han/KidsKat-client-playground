import { name, phone } from '@/validations';
import { boolean, object } from 'yup';

export const schema = object({
  name: name('Name'),
  nickname: name('Family name'),
  accepted: boolean().oneOf(
    [true],
    'You should agree with terms and Conditions and Privacy Policy',
  ),
  phone: phone,
});
