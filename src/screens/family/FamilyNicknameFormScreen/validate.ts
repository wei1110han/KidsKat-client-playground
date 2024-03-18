import { Family } from '@/bus/family';
import { name } from '@/validations';
import { ObjectSchema, object } from 'yup';

export const schema = object({
  nickname: name('Nickname'),
}) as ObjectSchema<Family.ReqUpdateMyDetail>;
