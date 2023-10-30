export const getFormDate = (
  start: string = new Date().toISOString(),
  end: string = new Date().toISOString(),
) => {
  const [date, startTime] = start.split('T');
  const [_, endTime] = end.split('T');

  return {
    date,
    startTime: startTime.split('.')[0],
    endTime: endTime.split('.')[0],
  };
};
