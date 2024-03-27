import moment from 'moment-timezone';

export const getFormDate = (start: string, end: string) => {
  const startDate = moment(start);
  const endDate = moment(end);

  return {
    date: moment(startDate)
      .add(-new Date().getTimezoneOffset(), 'minutes')
      .toDate(),
    startTime: startDate.format('HH:mm:ss'),
    endTime: endDate.format('HH:mm:ss'),
  };
};
