import { Support } from '@/bus/support';
import { ObjectSchema, object, string } from 'yup';

export const schema = object({
  email: string().email('Email is invalid'),
  message: string().required('Reason is required'),
}) as ObjectSchema<Support.Form>;
