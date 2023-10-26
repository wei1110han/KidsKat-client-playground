export const getFormDate = (start: string, end: string) => {
  const [date, startTime] = start.split('T');
  const [_, endTime] = end.split('T');

  return {
    date,
    startTime: startTime.split('.')[0],
    endTime: endTime.split('.')[0],
  };
};
