import { phone } from '@/validations';
import { object } from 'yup';

export const schema = object({
  phone: phone,
});
