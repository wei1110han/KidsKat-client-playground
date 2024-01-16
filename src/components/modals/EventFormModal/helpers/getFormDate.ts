import moment from 'moment-timezone';

export const getFormDate = (start: string, end: string) => {
  const startDate = moment(start).local();
  const endDate = moment(end).local();

  console.log(start);

  return {
    date: startDate.format('YYYY-MM-DD'),
    startTime: startDate.format('HH:mm:ss'),
    endTime: endDate.format('HH:mm:ss'),
  };
};
