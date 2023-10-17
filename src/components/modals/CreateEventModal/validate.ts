import { Event } from '@/bus/event';
import { isPast } from 'date-fns';
import { ObjectSchema, array, mixed, number, object, ref, string } from 'yup';

export const schema = object({
  type: string().oneOf(
    ['OPEN_HOUSE', 'HEADING_TO', 'INVITE'],
    'Invalid event type',
  ),
  location: string().required('Location is required'),
  date: object({
    date: string()
      .required('Date is required')
      .test('date-not-past', 'Date should not be in the past', value =>
        isPast(new Date(value)),
      ),
    startTime: string().required(),
    endTime: string()
      .required()
      .test(
        'is-greater',
        'End time must be greater than start time',
        function (endTime) {
          const startTime = this.resolve(ref('startTime'));
          return (
            new Date(`2000-01-01 ${endTime}`) >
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
  //   capacity: mixed().when('type', {
  //     is: 'OPEN_HOUSE',
  //     then: number().required('Capacity is required'),
  //     otherwise: mixed(),
  //   } as any),
  note: string(),
  senders: array()
    .required('At least one sender is required')
    .min(1, 'At least one sender is required'),
  receivers: array()
    .required('At least one receiver is required')
    .min(1, 'At least one receiver is required'),
}) as ObjectSchema<Event.Form>;
