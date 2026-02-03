import { Event } from '@/bus/event';

import {
  ObjectSchema,
  array,
  date,
  mixed,
  object,
  ref,
  string,
  number,
} from 'yup';

export const schema = object({
  type: string().oneOf(
    ['AVAILABLE', 'HEADING_TO', 'INVITE', 'CAMP'],
    'Invalid event type',
  ),
  location: string()
    .max(70, 'Location is too long')
    .when('type', {
      is: (type: string) => type !== 'AVAILABLE',
      then: (schema) => schema.required('Location is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
  date: object({
    startDate: date().required('Start date is required'),
    endDate: date()
      .required('End date is required')
      .test(
        'is-greater',
        'End time must be greater than start time',
        function (endDate) {
          const startDate = this.resolve(ref('startDate'));

          return endDate >= (startDate as Date);
        },
      ),
  }),

  capacity: mixed().test(
    'is-correct-capacity',
    'Capacity is incorrect',
    function (value) {
      const type = this.resolve(ref('type'));

      if (type !== 'AVAILABLE') {
        return true;
      }

      const number = +(value || 0);

      return !isNaN(number) && number > 0;
    },
  ),

  note: string().max(500, 'Note is too long'),
  hostKids: array()
    .required('At least one host is required')
    .min(1, 'At least one host is required'),
  eventIcon: number(),
  guestKids: array(),
  emails: array().of(
    object({
      id: string(),
      value: string()
        .required('Please enter an email or delete this field')
        .matches(
          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          'Email is invalid',
        ),
    }),
  ),
}) as ObjectSchema<Event.Form>;
