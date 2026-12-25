#!/usr/bin/env node
// Expense Tracker - see README.md for the spec.

import { parseArgs } from "node:util";
import { options } from "./input.js";
import { evalArgs } from "./helpers.js";
import { FriendlyError } from "./errors.js";
import {
  addExpense,
  listExpenses,
  deleteExpense,
  updateExpense,
  summary,
} from "./commands.js";

async function main() {
  try {
    const { positionals, values } = parseArgs({
      allowPositionals: true,
      options,
    });

    evalArgs(positionals);

    if (positionals[0] === "add") {
      await addExpense(values);
      return;
    }

    if (positionals[0] === "list") {
      await listExpenses();
      return;
    }

    if (positionals[0] === "delete") {
      await deleteExpense(values.id);
      return;
    }

    if (positionals[0] === "update") {
      await updateExpense(values);
      return;
    }

    if (positionals[0] === "summary") {
      await summary(values.month);
      return;
    }
  } catch (err) {
    if (
      err instanceof FriendlyError ||
      err.code?.startsWith("ERR_PARSE_ARGS_")
    ) {
      console.error(err.message);
      process.exitCode = 1;
    } else {
      console.error(err);
      process.exitCode = 2;
    }
  }
}

await main();
