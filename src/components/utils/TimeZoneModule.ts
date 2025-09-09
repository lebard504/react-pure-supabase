import moment, { Moment } from "moment-timezone";

const default_timezone: string = "America/Tegucigalpa";

/**
 * Get current UNIX timestamp for a given timezone
 */
export const nowInUnix = (timezone: string = default_timezone): number => {
  return moment().tz(timezone).unix();
};

/**
 * Get start of the day in UNIX timestamp for a given timezone
 */
export const getStartOfDayUnix = (timezone: string = default_timezone): number => {
  return moment().tz(timezone).startOf("day").unix();
};

/**
 * Get end of the day in UNIX timestamp for a given timezone
 */
export const getEndOfDayUnix = (timezone: string = default_timezone): number => {
  return moment().tz(timezone).endOf("day").unix();
};

/**
 * Get the current time in UNIX with offset adjustment
 */
export const getUnixTime = (timezone: string = default_timezone) => {
  const now = moment().tz(timezone);
  const startOfDay = now.clone().startOf("day");
  let hour = now.unix() - startOfDay.unix();

  const utcOffsetSeconds = now.utcOffset() * 60 * -1;
  hour += utcOffsetSeconds;

  return { hour, dayName: now.format("dddd") };
};

/**
 * Format a UNIX timestamp to readable date & time
 */
export const formatUnixDate = (
  unixTime: number,
  timezone: string = default_timezone
): { Hour: string; Date: string } => {
  const date = moment.unix(unixTime).tz(timezone);
  return {
    Hour: date.format("hh:mm A"),
    Date: date.format("MM/DD/YYYY"),
  };
};

/**
 * Get current moment object for a given timezone
 */
export const nowMoment = (timezone: string = default_timezone): Moment => {
  return moment().tz(timezone);
};

/**
 * Convert a UNIX timestamp to a moment object in a specific timezone
 */
export const getMomentFromUnix = (time: number, timezone: string = default_timezone): Moment => {
  return moment.unix(time).tz(timezone);
};

/**
 * Get the hour from a UNIX timestamp
 */
export const getHourFromUnix = (time: number, timezone: string = default_timezone): number => {
  return moment.unix(time).tz(timezone).get("hour");
};

/**
 * Get formatted time from UNIX timestamp
 */
export const getFormattedTimeFromUnix = (time: number, timezone: string = default_timezone): string => {
  return moment.unix(time).tz(timezone).format("h:mm A");
};

/**
 * Get start of the month in UNIX timestamp
 */
export const startOfMonthInUnix = (timezone: string = default_timezone): number => {
  return moment().tz(timezone).startOf("month").unix();
};

/**
 * Get end of the month in UNIX timestamp
 */
export const endOfMonthInUnix = (timezone: string = default_timezone): number => {
  return moment().tz(timezone).endOf("month").unix();
};

/**
 * Get the first and last day of a given month
 */
export const firstEndDayOfMonth = (month: number, year: number, timezone: string = default_timezone) => {
  const startDate = moment([year, month - 1]).tz(timezone).startOf("day");
  const endDate = startDate.clone().endOf("month");

  return { start_date: startDate.unix(), end_date: endDate.unix() };
};

/**
 * Convert a UNIX timestamp to a formatted ISO date
 */
export const formatIsoDate = (time: number, timezone: string = default_timezone): string => {
  return moment.unix(time).tz(timezone).format("YYYY-MM-DDTHH:mm:ss.SSS[Z]");
};

/**
 * Get the current hour in UNIX timestamp
 */
export const getCurrentHour = (timezone: string = default_timezone): number => {
  return moment().tz(timezone).minute(0).second(0).unix();
};

/**
 * Convert a UNIX timestamp to a 12-hour format with AM/PM
 */
export const unixTo12HourFormat = (unixTimestamp: number): string => {
  const date = new Date(unixTimestamp * 1000);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${hours}:${minutes.toString().padStart(2, "0")} ${ampm}`;
};

/**
 * Add days to the current moment in a specific timezone
 */
export const addDaysToCurrentMoment = (timezone: string = default_timezone, days: number, timeTest: number | null = null): number => {
  const baseMoment = timeTest ? moment.unix(timeTest) : moment();
  return baseMoment.tz(timezone).add(days, "days").unix();
};

/**
 * Add months to the current moment in a specific timezone
 */
export const addMonthsToCurrentMoment = (timezone: string = default_timezone, months: number): number => {
  return moment().tz(timezone).add(months, "months").unix();
};

/**
 * Format expiration date for cards
 */
export const formatExpirationDate = (year: number, month: number): string => {
  return moment({ year, month }).add(1, "month").format("MM/YYYY");
};

/**
 * Get the difference in seconds between two timestamps
 */
export const diffDateOTP = (initialDate: number, finalDate: number): number => {
  return (finalDate - initialDate) / 1000;
};

/**
 * Transform date format from "MM/YY" to "YYYY-MM"
 */
export const transformFormat = (dateString: string): string => {
  const [date, year] = dateString.split("/").map(str => str.trim());
  return `20${year}-${date}`;
};