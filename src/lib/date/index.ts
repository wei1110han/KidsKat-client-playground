import moment from 'moment';

type DateVariations = string | Date | undefined;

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
    // console.log(moment(date).local().format('YYYY-MM-DD HH'));

    return moment(date).local().format('YYYY-MM-DD');
  };
})();
