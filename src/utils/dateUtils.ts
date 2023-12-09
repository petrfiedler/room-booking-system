export const getDateString = (date: Date): string => {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();

  return `${day}. ${month}. ${year}`;
};

export const getTimeString = (date: Date): string => {
  if (!date) return '';
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();

  const hoursString = hours < 10 ? `0${hours}` : `${hours}`;
  const minutesString = minutes < 10 ? `0${minutes}` : `${minutes}`;

  return `${hoursString}:${minutesString}`;
};

export const getDateTimeString = (date: Date): string => {
  if (!date) return '';
  return `${getDateString(date)} ${getTimeString(date)}`;
};
