export const getDateString = (date: Date): string => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  return `${day}. ${month}. ${year}`;
};

export const getTimeString = (date: Date): string => {
  const hours = date.getHours();
  const minutes = date.getMinutes();

  const hoursString = hours < 10 ? `0${hours}` : `${hours}`;
  const minutesString = minutes < 10 ? `0${minutes}` : `${minutes}`;

  return `${hoursString}:${minutesString}`;
};

export const getDateTimeString = (date: Date): string => {
  return `${getDateString(date)} ${getTimeString(date)}`;
};
