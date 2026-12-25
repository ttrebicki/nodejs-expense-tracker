export const options = {
  amount: {
    type: "string",
    short: "a",
  },
  description: {
    type: "string",
    short: "d",
  },
  id: { type: "string", short: "i" },
  month: { type: "string", short: "m" },
};

export const allowedActions = ["add", "list", "update", "delete", "summary"];

export const expensesFile = "expenses.json";
