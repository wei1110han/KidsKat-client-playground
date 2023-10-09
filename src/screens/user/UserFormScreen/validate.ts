import { phone } from '@/validations';
import { object, string } from 'yup';

export const schema = object({
  phone,
  name: string().required(''),
});
