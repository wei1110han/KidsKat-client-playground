import { object, string, ObjectSchema } from 'yup';
import { Group } from '@/bus/group';

export const schema = object({
  name: string()
    .trim()
    .max(30, 'Name is too long')
    .required('Please enter a group name')
    .matches(/^[\p{L}\p{N}_\- `'’‚‘‛,，]+$/u, 'Special symbols are not allowed')
    .min(2, 'Name is too short')
    .test(
      'not-only-spaces',
      'Group name cannot be empty or contain only spaces',
      value => !!value?.trim(),
    ),
  passcode: string().when('$isEdit', {
    is: true,
    then: schema =>
      schema
        .matches(/^\d{4}$/, 'Please enter a 4-digit pass code')
        .required('Please enter a 4-digit pass code'),
    otherwise: schema => schema.notRequired(),
  }),
}) as ObjectSchema<Group.Form>;
