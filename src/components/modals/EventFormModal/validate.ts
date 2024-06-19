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
    date: date().required('Date is required'),
    startTime: string().required(),
    endTime: string()
      .required()
      .test(
        'is-greater',
        'End time must be greater than start time',
        function (endTime) {
          const startTime = this.resolve(ref('startTime'));

          return (
            new Date(`2000-01-01 ${endTime}`) >=
            new Date(`2000-01-01 ${startTime}`)
          );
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
}) as ObjectSchema<Event.Form>;
