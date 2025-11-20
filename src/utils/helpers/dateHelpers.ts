import dayjs, { Dayjs } from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import relativeTime from "dayjs/plugin/relativeTime";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { dateFormats } from "~/utils/constants";
import { maxWord } from "./stringHelpers";

dayjs.extend(relativeTime);
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

const userTimezone = dayjs.tz.guess();

/**
 * Convert a date to UTC before storing/sending to backend
 * @param {string|Date|dayjs.Dayjs} date - The date in the user's timezone
 * @returns {string} - UTC date in ISO format
 */
export const convertToUTC = (
  date: string | Date | dayjs.Dayjs,
  format: string = dateFormats.DATE
): string => {
  if (!date) return "";
  return dayjs(date).tz(userTimezone).utc().format(format);
};

/**
 * @function convertToUserTZ
 * @description Convert a UTC date to the user's timezone for display
 * @param {string|Date|dayjs.Dayjs} date - The UTC date
 * @param {string} format - The desired format (optional)
 * @returns {string} - Formatted date in the user's timezone
 */
export const convertToUserTZ = (
  date: string | Date | dayjs.Dayjs,
  format: string = dateFormats.DATE,
  returnDayJsObj: boolean = false
): Dayjs | string => {
  // Check if the input is a time string and append a default date
  const dateTime =
    typeof date === "string" && date.match(/^\d{2}:\d{2}:\d{2}$/)
      ? `1970-01-01T${date}Z`
      : date;

  const convertedDate = dayjs.utc(dateTime).tz(userTimezone);
  return returnDayJsObj
    ? (convertedDate as Dayjs)
    : (convertedDate.format(format) as string);
};

// Get the current date in the user's timezone
export const getNowUserTZ = () => dayjs().tz(userTimezone);

/**
 * @function formatTime
 * @description function to format time
 */
export const formatTime = (time: string, format = dateFormats.TIME): string =>
  dayjs(`1970-01-01T${time}Z`).format(format);

/**
 * @function generateStartsIn
 * @description generate a string from a date that shows when an event will start from now in hours or minutes
 */

export const generateStartsIn = (date: string) => {
  const now = new Date();
  const eventDate = new Date(date);
  const diff = eventDate.getTime() - now.getTime();
  const minutes = Math.floor(diff / 1000 / 60);
  const hours = Math.floor(minutes / 60);

  if (diff < 0) {
    if (Math.abs(minutes) < 60) {
      return `${Math.abs(minutes)} minutes ago`;
    }
    if (Math.abs(hours) < 24) {
      return `${Math.abs(hours)} hours ago`;
    }
    if (Math.abs(hours) > 24) {
      const days = Math.floor(hours / 24);
      return `${Math.abs(days)} days ago`;
    }
  }
  if (hours < 1) {
    return minutes === -1 ? "Done" : `${minutes} minutes`;
  }
  if (hours < 24) {
    return `${hours} hours`;
  }
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `${days} days`;
  }
  return "";
};

/**
 * @function getDayType
 * @description function to return morning, afternoon or night
 */
export const getDayType = (arg: string) => {
  const name = maxWord(arg, 20);
  const now = new Date();
  const currentHour = now.getHours();

  if (currentHour < 12) {
    return `Good Morning, ${name ?? ""}`;
  }
  if (currentHour < 18) {
    return `Good Afternoon, ${name ?? ""}`;
  }
  return `Good Evening, ${name ?? ""}`;
};

/**
 * @function formatDays
 * @description function to format days
 */
export const formatDays = (day: string): string => {
  const dayMap: { [key: string]: string } = {
    Monday: "Mon",
    Tuesday: "Tues",
    Wednesday: "Weds",
    Thursday: "Thurs",
    Friday: "Fri",
    Saturday: "Sat",
    Sunday: "Sun",
  };

  return dayMap[day];
};

/**
 * @function getDuration
 * @description function to get the duration of a job
 */

const getDuration = (start: string, end: string) => {
  const startDate = dayjs(start);
  const endDate = dayjs(end);

  if (!endDate.isAfter(startDate)) {
    return "End date must be greater than start date";
  }

  const diffInDays = endDate.diff(startDate, "days");
  const diffInMonths = endDate.diff(startDate, "months");
  const diffInYears = endDate.diff(startDate, "years");

  if (diffInYears > 0) {
    return `${diffInYears} year${diffInYears > 1 ? "s" : ""}`;
  }
  if (diffInMonths > 0) {
    return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""}`;
  }
  if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""}`;
  }
  return "1 day";
};

/**
 * @function timeFromNow
 * @description function to get the time from now
 */
const timeFromNow = (arg: string): string => {
  const now = dayjs();
  const inputTime = dayjs(arg);
  const diffInHours = now.diff(inputTime, "hour");

  return diffInHours < 24 ? `${diffInHours} hours ago` : inputTime.fromNow();
};

/**
 * @function timeFromNowInDays
 * @description function to get the time from now in days
 */
const timeFromNowInDays = (arg: string | Date): string => {
  const now = dayjs();
  const inputTime = dayjs(arg);
  const diffInDays = now.diff(inputTime, "day");

  if (diffInDays < 1) {
    return "Today";
  } else if (diffInDays < 2) {
    return "Yesterday";
  } else {
    return dayjs(arg).format("DD MMMM YYYY");
  }
};

/**
 * @function generateLastSeen
 * @description generate a string that shows when a user was last seen
 * @param {string} created_at
 * @returns {string}
 */

export const generateLastSeen = (created_at: string): string => {
  const date = new Date(created_at);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours < 1) {
    return minutes === -1 ? "just now" : `${minutes} minutes ago`;
  }
  if (hours < 24) {
    return `${hours} hours ago`;
  }
  if (hours > 24) {
    return date.toDateString();
  }
  return "";
};

/**
 * @param {string} timezoneString - IANA timezone (e.g., "America/New_York")
 * @returns {string} Timezone abbreviation (e.g., "EST") or the original string if conversion fails
 */
function getTimezoneShortForm(timezoneString: string) {
  try {
    const now = dayjs().tz(timezoneString);
    return now.format("z");
  } catch (error) {
    console.warn(
      `Could not resolve timezone abbreviation for: ${timezoneString}`,
      error
    );
    return timezoneString;
  }
}

function getMonthShortName(month: string | number): string | null {
  let date: Date;

  if (typeof month === "number") {
    if (month < 1 || month > 12) return null;
    date = new Date(2000, month - 1, 1);
  } else {
    date = new Date(`${month} 1, 2000`);
    if (isNaN(date.getTime())) return null;
  }

  return date.toLocaleString("en-US", { month: "short" });
}

export {
  customParseFormat,
  dayjs,
  Dayjs,
  getDuration,
  getMonthShortName,
  getTimezoneShortForm,
  relativeTime,
  timeFromNow,
  timeFromNowInDays,
  timezone,
  userTimezone,
  utc,
};
