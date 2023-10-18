export const resetTimezone = (dateString: string, time: string) => {
  const date = new Date(`${dateString}T${time}`);
  date.setHours(date.getHours() - date.getTimezoneOffset() / 60);

  return date.toISOString();
};
