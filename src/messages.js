import { allowedActions, options } from "./input.js";

const optionsUsage = Object.entries(options)
  .map(([name, { short }]) => `--${name} <value> (-${short})`)
  .join(", ");

export const messages = {
  // Usage
  usage: `Usage: expense-tracker <${allowedActions.join("|")}> [${optionsUsage}]`,

  // Input validation
  missingAmountOrDescription: "Amount and description are required.",
  missingUpdateFields:
    "At least one field (description or amount) must be provided.",
  missingId: "Missing ID",
  missingMonth: "Missing month",
  invalidMonth: (inputMonth) => `Invalid month: ${inputMonth}`,
  invalidId: (inputId) => `Invalid ID: ${inputId}`,
  invalidAmount:
    "Amount must be a number larger than 0, with at most two decimal places.",
  emptyDescription: "Description must not be empty.",

  // Command results
  expenseAdded: (id) => `Expense added successfully (ID: ${id})`,
  expenseUpdated: (id) => `Expense updated successfully (ID: ${id})`,
  expenseDeleted: (id) => `Expense with ID ${id} deleted successfully.`,
  totalExpenses: (total, month) =>
    month !== undefined
      ? `Total expenses for ${new Intl.DateTimeFormat("en-US", { month: "long" }).format(new Date(2026, month - 1))}: ${total}`
      : `Total expenses: ${total}`,

  // Nothing found
  noExpenses: "No expenses found.",
  expenseNotFound: (id) => `Expense with ID ${id} not found.`,

  // Data file
  invalidFileFormat: (path) => `File content has wrong format in file: ${path}`,
  permissionDenied: (path) => `Permission denied: ${path}`,
  invalidDataToSave: "Data to save must have an expenses array",
};
