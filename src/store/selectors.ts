import { createSelector } from "@reduxjs/toolkit";
import type { Employee } from "../types";
import type { RootState } from "./index";

export const selectDepartments = (state: RootState) => state.staff.departments;
export const selectEmployees = (state: RootState) => state.staff.employees;
export const selectFilters = (state: RootState) => state.staff.filters;

export const selectDepartmentNames = createSelector([selectDepartments], (departments) =>
  Object.fromEntries(departments.map((d) => [d.id, d.name])),
);

export const selectVisibleEmployees = createSelector(
  [selectEmployees, selectFilters, selectDepartmentNames],
  (employees, filters, names) => {
    const search = filters.search.trim().toLowerCase();
    return employees.filter(
      (e) =>
        (!filters.departmentId || e.departmentId === filters.departmentId) &&
        (!filters.status || e.status === filters.status) &&
        [e.name, e.email, e.title, names[e.departmentId] ?? ""].some((text) =>
          text.toLowerCase().includes(search),
        ),
    );
  },
);

export function average(values: number[]) {
  return values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : 0;
}

export const selectDepartmentSummary = createSelector(
  [selectDepartments, selectEmployees],
  (departments, employees) =>
    departments.map((department) => {
      const members = employees.filter((e) => e.departmentId === department.id);
      return {
        ...department,
        headcount: members.length,
        averageSalary: average(members.map((e) => e.salary)),
      };
    }),
);

/** Hires per calendar year, with zero for years in between that had none. */
export function hiresByYear(employees: Employee[]) {
  if (!employees.length) return [];
  const counts = new Map<number, number>();
  for (const { hiredOn } of employees) {
    const year = Number(hiredOn.slice(0, 4));
    counts.set(year, (counts.get(year) ?? 0) + 1);
  }
  const first = Math.min(...counts.keys());
  const last = Math.max(...counts.keys());
  return Array.from({ length: last - first + 1 }, (_, i) => ({
    year: first + i,
    hires: counts.get(first + i) ?? 0,
  }));
}
