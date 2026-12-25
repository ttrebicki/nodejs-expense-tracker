import { readExpensesFile, writeExpensesFile } from "./storage.js";
import {
  checkAndFormatAmount,
  checkId,
  findId,
  formatToDollars,
  getDate,
  checkMonth,
  parseDate,
} from "./helpers.js";
import { messages } from "./messages.js";
import { FriendlyError } from "./errors.js";
import { expensesFile } from "./input.js";
import { formatTable } from "./table.js";

export const addExpense = async (values) => {
  const description = values.description?.trim();

  // Catches a missing option (undefined), an empty string and whitespace only.
  if (!description || !values.amount) {
    throw new FriendlyError(messages.missingAmountOrDescription);
  }

  const amount = checkAndFormatAmount(values.amount);

  const data = await readExpensesFile(expensesFile);

  const expense = {
    id: data.lastId + 1,
    date: getDate(),
    description,
    amount,
  };

  data.expenses.push(expense);
  data.lastId = expense.id;

  await writeExpensesFile(expensesFile, data);

  console.log(messages.expenseAdded(expense.id));
};

export const deleteExpense = async (rawId) => {
  const id = checkId(rawId);

  const data = await readExpensesFile(expensesFile);
  const index = findId(data.expenses, id);

  data.expenses.splice(index, 1);
  await writeExpensesFile(expensesFile, data);
  console.log(messages.expenseDeleted(id));
};

export const updateExpense = async (values) => {
  const id = checkId(values.id);

  const data = await readExpensesFile(expensesFile);
  const index = findId(data.expenses, id);

  const expense = data.expenses[index];
  const description = values.description?.trim();

  if (!description && !values.amount) {
    throw new FriendlyError(messages.missingUpdateFields);
  }

  if (description !== undefined) {
    if (description.length === 0) {
      throw new FriendlyError(messages.emptyDescription);
    }

    expense.description = description;
  }

  if (values.amount !== undefined) {
    const amount = checkAndFormatAmount(values.amount);
    expense.amount = amount;
  }

  await writeExpensesFile(expensesFile, data);

  console.log(messages.expenseUpdated(expense.id));
};

// The columns of `list`, in the format formatTable expects (see table.js).
const listColumns = [
  { header: "ID", value: (expense) => String(expense.id), align: "right" },
  {
    header: "Date",
    value: (expense) => parseDate(expense.date).day,
    align: "left",
  },
  {
    header: "Description",
    value: (expense) => expense.description,
    align: "left",
  },
  {
    header: "Amount",
    value: (expense) => formatToDollars(expense.amount),
    align: "right",
  },
];

export const listExpenses = async () => {
  const { expenses } = await readExpensesFile(expensesFile);

  if (expenses.length === 0) {
    console.log(messages.noExpenses);
    return;
  }

  for (const line of formatTable(listColumns, expenses)) {
    console.log(line);
  }
};

export const summary = async (rawMonth) => {
  let expenses;
  const data = await readExpensesFile(expensesFile);

  if (rawMonth !== undefined) {
    const month = checkMonth(rawMonth);
    const currentYear = new Date().getFullYear();

    expenses = data.expenses.filter((expense) => {
      const saved = parseDate(expense.date);
      return saved.month === month && saved.year === currentYear;
    });
  } else {
    expenses = data.expenses;
  }

  const totalCents = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  console.log(messages.totalExpenses(formatToDollars(totalCents), rawMonth));
};
