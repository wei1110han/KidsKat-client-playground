import { Child } from '@/bus/child';
import { ObjectSchema, number, object, string } from 'yup';

export const schema = object({
  name: string().required('Name is required'),
  birthYear: number()
    .typeError('Birth year is greater than current year')
    .max(new Date().getFullYear(), 'Birth year is greater than current year')
    .min(new Date().getFullYear() - 18, 'Age greater that 18'),
}) as ObjectSchema<Child.Form>;
