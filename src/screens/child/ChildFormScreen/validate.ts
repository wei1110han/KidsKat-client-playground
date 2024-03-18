import { Child } from '@/bus/child';
import { name } from '@/validations';
import { ObjectSchema, number, object } from 'yup';

export const schema = object({
  name: name('Name'),
  age: number()
    .typeError('Age is invalid')
    .max(99, 'Age is too much')
    .min(1, 'Age is invalid'),
}) as ObjectSchema<Child.Form>;
