import { allowedActions } from "./input.js";
import { messages } from "./messages.js";
import { FriendlyError } from "./errors.js";

export const evalArgs = (positionals) => {
  if (positionals.length !== 1 || !allowedActions.includes(positionals[0])) {
    throw new FriendlyError(messages.usage);
  }
};

const pad = (value) => String(value).padStart(2, "0");

// The local time zone offset as "+01:00" / "-05:00" / "+05:30".
// getTimezoneOffset() returns minutes with the opposite sign (-60 for UTC+1),
// and the value depends on the date, because of daylight saving time.
const formatOffset = (date) => {
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const absMinutes = Math.abs(offsetMinutes);

  return `${sign}${pad(Math.floor(absMinutes / 60))}:${pad(absMinutes % 60)}`;
};

// Current local date and time with the offset, e.g. "2026-12-20T14:28:05+01:00".
// The first 10 characters are always the local date (toISOString would give UTC).
export const getDate = (now = new Date()) => {
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  return `${date}T${time}${formatOffset(now)}`;
};

// Reads the parts of a date saved by getDate, as they were where the expense was added.
// It reads the text, because a Date object would convert it to this computer's time zone.
export const parseDate = (savedDate) => ({
  day: savedDate.slice(0, 10),
  year: Number(savedDate.slice(0, 4)),
  month: Number(savedDate.slice(5, 7)),
});

const AMOUNT_MULTIPLIER = 100;
const AMOUNT_REGEX = /^\d+(\.\d{1,2})?$/;

export const formatToDollars = (amountCents) =>
  `$${(amountCents / AMOUNT_MULTIPLIER).toFixed(2)}`;

export const checkAndFormatAmount = (rawAmount) => {
  if (!AMOUNT_REGEX.test(rawAmount)) {
    throw new FriendlyError(messages.invalidAmount);
  }

  const amount = Number(rawAmount);

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new FriendlyError(messages.invalidAmount);
  }

  return Math.round(amount * AMOUNT_MULTIPLIER);
};

export const checkId = (inputId) => {
  if (!inputId) {
    throw new FriendlyError(messages.missingId);
  }

  const id = Number(inputId);

  if (!Number.isFinite(id) || !Number.isInteger(id) || id <= 0) {
    throw new FriendlyError(messages.invalidId(inputId));
  }

  return id;
};

export const findId = (expenses, id) => {
  const index = expenses.findIndex((expense) => expense.id === id);
  if (index === -1) {
    throw new FriendlyError(messages.expenseNotFound(id));
  }
  return index;
};

export const checkMonth = (month) => {
  if (!month.length) throw new FriendlyError(messages.missingMonth);

  if (!/^([1-9]|1[0-2])$/.test(month)) {
    throw new FriendlyError(messages.invalidMonth(month));
  }
  return Number(month);
};
