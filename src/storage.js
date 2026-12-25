import { readFile, writeFile } from "node:fs/promises";
import { messages } from "./messages.js";
import { FriendlyError } from "./errors.js";

export const readExpensesFile = async (path) => {
  try {
    const data = JSON.parse(await readFile(path, "utf-8"));
    if (!Array.isArray(data?.expenses) || typeof data?.lastId !== "number") {
      throw new FriendlyError(messages.invalidFileFormat(path));
    }

    return data;
  } catch (err) {
    if (err.code === "ENOENT") {
      return { expenses: [], lastId: 0 };
    }

    if (err.code === "EACCES") {
      throw new FriendlyError(messages.permissionDenied(path));
    }

    if (err instanceof SyntaxError) {
      throw new FriendlyError(messages.invalidFileFormat(path));
    }

    throw err;
  }
};

export const writeExpensesFile = async (path, data) => {
  if (!Array.isArray(data.expenses)) {
    // A bug in our code, not a user mistake: no FriendlyError, so main prints the stack trace.
    throw new TypeError(messages.invalidDataToSave);
  }

  try {
    await writeFile(path, JSON.stringify(data, null, 2));
  } catch (err) {
    if (err.code === "EACCES") {
      throw new FriendlyError(messages.permissionDenied(path));
    }

    throw err;
  }
};
