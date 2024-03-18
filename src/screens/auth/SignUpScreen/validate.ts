import { name, phone } from '@/validations';
import { boolean, object, string } from 'yup';

export const schema = object({
  name: name('Name'),
  nickname: name('Nickname'),
  accepted: boolean().oneOf(
    [true],
    'You should agree with terms and Conditions and Privacy Policy',
  ),
  phone: phone,
});
