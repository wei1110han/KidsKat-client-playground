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

  addMinutes = (date: DateVariations, amount: number) =>
    moment(date).add(amount, 'minutes');

  compare = (firstDate: DateVariations, secondDate: DateVariations) => ({
    secondDateIsEarlier: this.createDate(firstDate).isSameOrBefore(secondDate),
    secondDateIsPaster: this.createDate(firstDate).isSameOrAfter(secondDate),
  });

  getLocalDate = (date?: DateVariations) => {
    return moment(date).format('YYYY-MM-DD');
  };

  getMinutesUntilTargetTime = (targetTime: string): number => {
    if (!targetTime) return 0;

    const now = moment();
    const target = moment(targetTime);

    const diffInMinutes = target.diff(now, 'minutes');
    return diffInMinutes + 1;
  };
})();
