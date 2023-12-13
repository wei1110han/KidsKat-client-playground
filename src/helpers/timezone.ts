const OPERATIONS = {
  '+': (a: number, b: number) => a + b,
  '-': (a: number, b: number) => a - b,
};

export const removeTimezone = (date: Date) => {
  const newDate = new Date(date);

  const func = OPERATIONS['-'];

  newDate.setHours(func(newDate.getHours(), newDate.getTimezoneOffset() / 60));
  newDate.setHours(func(newDate.getHours(), newDate.getTimezoneOffset() / 60));

  return newDate;
};

export const addTimezone = (date: Date) => {
  const newDate = new Date(date);

  const func = OPERATIONS['+'];

  newDate.setHours(func(newDate.getHours(), newDate.getTimezoneOffset() / 60));
  newDate.setHours(func(newDate.getHours(), newDate.getTimezoneOffset() / 60));

  return newDate;
};
