import { Child } from '@/bus/child';
import { ObjectSchema, number, object, string } from 'yup';

export const schema = object({
  name: string().required('Name is required').max(20, 'Kid name is too long'),
  age: number()
    .typeError('Age is invalid')
    .max(99, 'Age is too much')
    .min(1, 'Age is invalid'),
}) as ObjectSchema<Child.Form>;
