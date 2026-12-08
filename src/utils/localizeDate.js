// src/utils/localizeDate.js
// Translates English month names inside a date string to Arabic, in place.
// Dates in src/data/*.js are stored as plain English strings (e.g. "March 2020");
// this keeps that single source of truth while rendering the right month per locale.
const MONTHS_AR = {
  January: 'يناير',
  February: 'فبراير',
  March: 'مارس',
  April: 'أبريل',
  May: 'مايو',
  June: 'يونيو',
  July: 'يوليو',
  August: 'أغسطس',
  September: 'سبتمبر',
  October: 'أكتوبر',
  November: 'نوفمبر',
  December: 'ديسمبر',
};

const MONTH_PATTERN = new RegExp(Object.keys(MONTHS_AR).join('|'), 'g');

export function localizeDate(dateStr, lang) {
  if (!dateStr || lang !== 'ar') return dateStr;
  return dateStr.replace(MONTH_PATTERN, (month) => MONTHS_AR[month]);
}
