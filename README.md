# Employee Manager

A responsive web app for managing employees and departments, with an interactive dashboard.

![Dashboard with headcount and hiring charts](docs/dashboard.png)

**Built with:** React, TypeScript, Redux Toolkit, Material UI, Vite

## Features

- Add, edit, delete and search employees
- Filter by department and status, and sort by any column
- Add, rename and delete departments
- Select a department's bar in the chart to see its people
- Works on phones and computers
- Keeps changes in the browser after a refresh

![Employee list with search and filters](docs/employees.png)

All 54 people are made up and generated from a fixed seed.

## Run it

You need Node.js 22 or newer.

```sh
git clone https://github.com/Rachnas1/employee-manager.git
cd employee-manager
npm install
npm run dev
```

Run the tests with `npm test`. Check types and build with `npm run build`.

## How it is organized

| Path | Contents |
|---|---|
| `src/store/` | Redux state, actions, selectors and browser storage |
| `src/pages/` | Dashboard, Employees and Departments |
| `src/components/` | Add/edit form and confirmation dialog |
| `src/validation.ts` | Form rules |
| `src/data/` | Sample data generator |
| `src/test/` | Store tests and a full add-and-search test |

Components read data through selectors, so filtering and totals are calculated in one place. A department cannot be deleted while people are in it, and the store enforces that as well as the button.

## Limitations

This is a front-end demo. It has no server or login, and each browser keeps its own copy of the data. Do not enter real employee information.

## Credits

Built with AI assistance from Claude.
