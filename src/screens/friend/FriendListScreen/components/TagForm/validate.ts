import { Tag } from '@/bus/tag';
import { ObjectSchema, array, object, string } from 'yup';

export const schema = object({
  title: string().required('Name is required').max(20, 'Name is too long'),
  kids: array(),
}) as ObjectSchema<Tag.Form>;
