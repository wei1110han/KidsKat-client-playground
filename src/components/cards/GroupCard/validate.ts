import { Group } from '@/bus/group';

import { ObjectSchema, object, string } from 'yup';

export const schema = object({
  passcode: string()
    .matches(/^\d{4}$/, 'Please enter a 4-digit pass code')
    .required('Please enter a 4-digit pass code'),
}) as ObjectSchema<Group.JoinForm>;
