import { phone } from '@/validations';
import { boolean, object, string } from 'yup';

export const schema = object({
  name: string().required('Name is required').max(20, 'Nickname is too long'),
  nickname: string()
    .required('Nickname is required')
    .max(20, 'Nickname is too long'),
  accepted: boolean().oneOf(
    [true],
    'You should agree with terms and Conditions and Privacy Policy',
  ),
  phone: phone,
});
