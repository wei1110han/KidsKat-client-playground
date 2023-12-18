import { phone } from '@/validations';
import { object, string } from 'yup';

export const schema = object({
  phone,
  name: string()
    .required('Parent name is required')
    .max(20, 'Parent name is too long'),
});
