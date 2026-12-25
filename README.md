# Expense Tracker (Node.js)

**Project URL:** https://roadmap.sh/projects/expense-tracker

Solution for the [Expense Tracker project](https://roadmap.sh/projects/expense-tracker) on [roadmap.sh](https://roadmap.sh/).

A command-line app to manage personal expenses. You can add, update, delete and list expenses, and see the total for all expenses or for one month of the current year. Expenses are saved in a JSON file, so they persist between runs.

## What it should do

1. Add an expense with a description and an amount.
2. Update an existing expense.
3. Delete an expense by its ID.
4. List all expenses.
5. Show the total of all expenses.
6. Show the total of expenses for a given month of the current year.
7. Handle invalid input and edge cases, for example a negative amount, a missing argument or an expense ID that doesn't exist.

### Constraints

- Any language is allowed. This repo uses **Node.js** with **no external libraries**.
- Run from the command line, with options such as `--description`, `--amount`, `--id` and `--month`.
- Store the expenses in a simple text file: `expenses.json` in the current directory.

## Data model

Each expense has:

| Property | Description |
|---|---|
| `id` | A unique identifier |
| `date` | The local date and time the expense was added, with the UTC offset (for example `2026-08-06T12:00:00+02:00`) |
| `description` | A short description of the expense |
| `amount` | The amount spent, in cents as a whole number (`2050` means $20.50) |

## Example commands

```bash
expense-tracker add --description "Lunch" --amount 20
# Expense added successfully (ID: 1)

expense-tracker add --description "Dinner" --amount 10.50
# Expense added successfully (ID: 2)

expense-tracker list
# ID | Date       | Description | Amount
#  1 | 2026-08-06 | Lunch       | $20.00
#  2 | 2026-08-06 | Dinner      | $10.50

expense-tracker summary
# Total expenses: $30.50

expense-tracker update --id 1 --amount 25
# Expense updated successfully (ID: 1)

expense-tracker delete --id 2
# Expense with ID 2 deleted successfully.

expense-tracker summary
# Total expenses: $25.00

expense-tracker summary --month 8
# Total expenses for August: $25.00
```

## Requirements

- [Node.js](https://nodejs.org/) **20 or newer** (ES modules, no extra dependencies).

```bash
node -v
```

## Setup

```bash
npm install
```

To use the `expense-tracker` command globally (optional):

```bash
npm link
```

To remove the global command later:

```bash
npm rm -g nodejs-expense-tracker
```

## Usage

```bash
node src/expense-tracker.js <command> [options]
```

or:

```bash
npm start -- <command> [options]
```

or (after `npm link`):

```bash
expense-tracker <command> [options]
```

| Command | Options |
|---|---|
| `add` | `--description` and `--amount` |
| `update` | `--id`, and at least one of `--description` and `--amount` |
| `delete` | `--id` |
| `list` | none |
| `summary` | `--month` (1-12, optional) |

Each option also has a short form: `-d`, `-a`, `-i` and `-m`. Put a description with spaces in quotes. An amount can have at most two decimal places.

Errors go to stderr. The exit code is `1` for invalid input and `2` for an unexpected error.
