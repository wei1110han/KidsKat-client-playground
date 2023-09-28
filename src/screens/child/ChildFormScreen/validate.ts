import { Child } from '@/bus/child';
import { ObjectSchema, number, object, string } from 'yup';

export const schema = object({
  name: string().required('Name is required'),
  age: number().typeError('Age is invalid'),
}) as ObjectSchema<Child.Form>;
