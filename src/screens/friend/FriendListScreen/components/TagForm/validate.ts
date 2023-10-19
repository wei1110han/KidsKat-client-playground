import { Tag } from '@/bus/tag';
import { ObjectSchema, array, object, string } from 'yup';

export const schema = object({
  title: string().required('Name is required'),
  kids: array(),
}) as ObjectSchema<Tag.Form>;
