import moment from 'moment';

type DateVariations = string | Date | undefined | moment.Moment;

export const dateHandler = new (class DateHandler {
  createDate = (value: DateVariations) => moment(value);

  format = (date: DateVariations, format: string) =>
    this.createDate(date).format(format);

  isPast = (date?: DateVariations, date2?: DateVariations) =>
    moment(date).isSameOrBefore(date2);

  addHours = (date: DateVariations, amount: number) =>
    moment(date).add(amount, 'hours');
  compare = (firstDate: DateVariations, secondDate: DateVariations) => ({
    secondDateIsEarlier: this.createDate(firstDate).isSameOrBefore(secondDate),
    secondDateIsPaster: this.createDate(firstDate).isSameOrAfter(secondDate),
  });

  getLocalDate = (date?: DateVariations) => {
    return moment(date).local().format('YYYY-MM-DD');
  };
})();
