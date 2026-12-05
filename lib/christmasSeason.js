const warsaw = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Warsaw', month: '2-digit', day: '2-digit',
});
export function isChristmasSeason(date = new Date(), startDay = 6) {
  const [day, month] = warsaw.format(date).split('/').map(Number);
  return month === 12 && day >= startDay && day <= 27;
}
