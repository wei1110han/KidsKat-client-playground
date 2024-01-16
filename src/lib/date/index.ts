import moment from 'moment';

type DateVariations = string | Date;

export const dateHandler = new (class DateHandler {
  createDate = (value: DateVariations) => moment(value);

  format = (date: DateVariations, format: string) =>
    this.createDate(date).format(format);

  isPast = (date: DateVariations) => moment(date).isSameOrBefore();

  addHours = (date: DateVariations, amount: number) =>
    moment(date).add(amount, 'hours');
  compare = (firstDate: DateVariations, secondDate: DateVariations) => ({
    secondDateIsEarlier: this.createDate(firstDate).isSameOrBefore(secondDate),
    secondDateIsPaster: this.createDate(firstDate).isSameOrAfter(secondDate),
  });
})();
