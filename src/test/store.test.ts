import { describe, expect, it } from "vitest";
import { createSample } from "../data/sample";
import { createStore } from "../store";
import { hiresByYear, selectDepartmentSummary, selectVisibleEmployees } from "../store/selectors";
import { departmentAdded, departmentDeleted, employeeAdded, employeeDeleted, employeeUpdated, filtersChanged } from "../store/staffSlice";
import type { EmployeeDraft } from "../types";
import { validateDepartment, validateEmployee } from "../validation";

const draft: EmployeeDraft = {
  name: "Test Person", email: "test@example.com", title: "Tester",
  departmentId: "eng", status: "Active", hiredOn: "2026-01-05", salary: 50000,
};

describe("sample data", () => {
  it("is the same every time, with unique people", () => {
    const { employees } = createSample();
    expect(employees).toEqual(createSample().employees);
    expect(new Set(employees.map((e) => e.email)).size).toBe(employees.length);
    expect(employees.every((e) => e.email.endsWith("@example.com"))).toBe(true);
  });
});

describe("store", () => {
  it("adds, edits and deletes an employee", () => {
    const store = createStore();
    const before = store.getState().staff.employees.length;
    const { payload } = store.dispatch(employeeAdded(draft));
    store.dispatch(employeeUpdated({ ...payload, title: "Lead" }));
    expect(store.getState().staff.employees.at(-1)?.title).toBe("Lead");
    store.dispatch(employeeDeleted(payload.id));
    expect(store.getState().staff.employees).toHaveLength(before);
  });

  it("combines search and filters", () => {
    const store = createStore();
    store.dispatch(employeeAdded(draft));
    store.dispatch(filtersChanged({ search: " TEST p", departmentId: "eng" }));
    expect(selectVisibleEmployees(store.getState()).map((e) => e.name)).toEqual(["Test Person"]);
    store.dispatch(filtersChanged({ status: "On leave" }));
    expect(selectVisibleEmployees(store.getState())).toEqual([]);
  });

  it("only deletes an empty department", () => {
    const store = createStore();
    const { payload } = store.dispatch(departmentAdded("Legal"));
    store.dispatch(departmentDeleted("eng"));
    store.dispatch(departmentDeleted(payload.id));
    const ids = store.getState().staff.departments.map((d) => d.id);
    expect(ids).toContain("eng");
    expect(ids).not.toContain(payload.id);
  });

  it("counts every employee in the summary", () => {
    const state = createStore().getState();
    const sum = selectDepartmentSummary(state).reduce((n, d) => n + d.headcount, 0);
    expect(sum).toBe(state.staff.employees.length);
  });
});

it("fills gaps between hiring years with zero", () => {
  const people = ["2020-05-01", "2022-05-01"].map((hiredOn, i) => ({ ...draft, hiredOn, id: String(i) }));
  expect(hiresByYear(people)).toEqual([
    { year: 2020, hires: 1 }, { year: 2021, hires: 0 }, { year: 2022, hires: 1 },
  ]);
});

it("reports invalid input", () => {
  expect(validateEmployee(draft, [])).toEqual({});
  expect(validateEmployee({ ...draft, name: " ", salary: 0 }, [])).toHaveProperty("name");
  expect(validateEmployee({ ...draft, email: "TEST@example.com" }, [{ ...draft, id: "1" }])).toHaveProperty("email");
  expect(validateDepartment(" data ", ["Data"])).toMatch(/already exists/);
});
