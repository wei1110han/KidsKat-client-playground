import { Child } from '@/bus/child';
import { name } from '@/validations';
import { ObjectSchema, number, object } from 'yup';

export const schema = object({
  name: name('Name'),
  age: number()
    .typeError('Age is required')
    .max(99, 'Age is over the limit')
    .min(1, 'Age is required'),
}) as ObjectSchema<Child.Form>;
