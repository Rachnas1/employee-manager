import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { afterEach, beforeAll, expect, it } from "vitest";
import App from "../App";
import { createStore } from "../store";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});
afterEach(cleanup);

it("adds an employee through the form and finds them by search", async () => {
  const user = userEvent.setup();
  const store = createStore();
  render(<Provider store={store}><App /></Provider>);

  await user.click(screen.getByRole("tab", { name: "Employees" }));
  await user.click(screen.getByRole("button", { name: "Add employee" }));
  const dialog = within(screen.getByRole("dialog"));

  await user.click(dialog.getByRole("button", { name: "Save" }));
  expect(dialog.getByText("Enter a name")).toBeTruthy();

  await user.type(dialog.getByLabelText("Name"), "Test Person");
  await user.type(dialog.getByLabelText("Email"), "test@example.com");
  await user.type(dialog.getByLabelText("Job title"), "Tester");
  await user.type(dialog.getByLabelText("Hired on"), "2026-01-05");
  await user.type(dialog.getByLabelText(/Yearly salary/), "50000");
  await user.click(dialog.getByRole("combobox", { name: "Department" }));
  await user.click(screen.getByRole("option", { name: "Data" }));
  await user.click(dialog.getByRole("button", { name: "Save" }));
  expect(store.getState().staff.employees.at(-1)).toMatchObject({ name: "Test Person", departmentId: "data" });

  await user.type(await screen.findByLabelText(/Search name/), "test@example");
  expect(screen.getByText("Showing 1 of 55 employees")).toBeTruthy();
});
