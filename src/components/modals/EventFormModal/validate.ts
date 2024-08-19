import { Event } from '@/bus/event';

import moment from 'moment-timezone';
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
    ['OPEN_HOUSE', 'HEADING_TO', 'INVITE'],
    'Invalid event type',
  ),
  location: string()
    .max(70, 'Location is too long')
    .required('Location is required'),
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

      if (type !== 'OPEN_HOUSE') {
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
  guestKids: array()
    .required('At least one guest is required')
    .min(1, 'At least one guest is required'),
  eventIcon: number(),
  emails: array().of(
    object({
      id: string(),
      value: string().email('Email is invalid'),
    }),
  ),
}) as ObjectSchema<Event.Form>;
