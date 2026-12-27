export const STATUSES = ["Active", "On leave"] as const;
export type Status = (typeof STATUSES)[number];

export interface Department {
  id: string;
  name: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  title: string;
  departmentId: string;
  status: Status;
  /** ISO date, for example 2025-03-31 */
  hiredOn: string;
  /** Yearly salary in US dollars */
  salary: number;
}

export type EmployeeDraft = Omit<Employee, "id">;

export interface Filters {
  search: string;
  departmentId: string;
  status: Status | "";
}
