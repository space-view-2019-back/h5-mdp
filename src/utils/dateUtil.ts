/**
 * Independent time operation tool to facilitate subsequent switch to dayjs
 */
import moment from 'moment';
import { cloneDeep } from 'lodash';

const DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';
const DATE_FORMAT = 'YYYY-MM-DD';

export function formatToDateTime(
  date: moment.MomentInput = undefined,
  format = DATE_TIME_FORMAT,
): string {
  return moment(date).format(format);
}

export function formatToDate(date: moment.MomentInput = undefined, format = DATE_FORMAT): string {
  return moment(date).format(format);
}

/**
 * 加n天
 */
export function plusDay(date, dayToPlus: number): Date {
  let cloneDate = new Date(cloneDeep(date));
  const numb = cloneDate.setDate(cloneDate.getDate() + dayToPlus);
  return new Date(numb);
}
export const dateUtil = moment;
