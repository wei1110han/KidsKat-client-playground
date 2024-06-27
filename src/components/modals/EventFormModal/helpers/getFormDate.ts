import moment from 'moment-timezone';

export const getFormDate = (start: string, end: string) => {
  const startDate = moment(start);
  const endDate = moment(end);

  return {
    startDate: startDate.toDate(),
    endDate: endDate.toDate(),
  };
};
