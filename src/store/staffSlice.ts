import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import { createSample } from "../data/sample";
import type { Department, Employee, EmployeeDraft, Filters } from "../types";

export interface StaffState {
  departments: Department[];
  employees: Employee[];
  filters: Filters;
}

export const NO_FILTERS: Filters = { search: "", departmentId: "", status: "" };

export const sampleState = (): StaffState => ({ ...createSample(), filters: NO_FILTERS });

const staffSlice = createSlice({
  name: "staff",
  initialState: sampleState,
  reducers: {
    employeeAdded: {
      prepare: (draft: EmployeeDraft) => ({ payload: { ...draft, id: nanoid() } }),
      reducer: (state, action: PayloadAction<Employee>) => {
        state.employees.push(action.payload);
      },
    },
    employeeUpdated: (state, action: PayloadAction<Employee>) => {
      const index = state.employees.findIndex((e) => e.id === action.payload.id);
      if (index >= 0) state.employees[index] = action.payload;
    },
    employeeDeleted: (state, action: PayloadAction<string>) => {
      state.employees = state.employees.filter((e) => e.id !== action.payload);
    },
    departmentAdded: {
      prepare: (name: string) => ({ payload: { id: nanoid(), name } }),
      reducer: (state, action: PayloadAction<Department>) => {
        state.departments.push(action.payload);
      },
    },
    departmentRenamed: (state, action: PayloadAction<Department>) => {
      const department = state.departments.find((d) => d.id === action.payload.id);
      if (department) department.name = action.payload.name;
    },
    departmentDeleted: (state, action: PayloadAction<string>) => {
      // Never leave an employee pointing at a department that is gone.
      if (state.employees.some((e) => e.departmentId === action.payload)) return;
      state.departments = state.departments.filter((d) => d.id !== action.payload);
      if (state.filters.departmentId === action.payload) state.filters.departmentId = "";
    },
    filtersChanged: (state, action: PayloadAction<Partial<Filters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    sampleRestored: () => sampleState(),
  },
});

export const {
  employeeAdded,
  employeeUpdated,
  employeeDeleted,
  departmentAdded,
  departmentRenamed,
  departmentDeleted,
  filtersChanged,
  sampleRestored,
} = staffSlice.actions;
export default staffSlice.reducer;
