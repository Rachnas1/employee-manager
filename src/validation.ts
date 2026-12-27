import type { Employee, EmployeeDraft } from "./types";

export type DraftErrors = Partial<Record<keyof EmployeeDraft, string>>;

export function validateEmployee(draft: EmployeeDraft, others: Employee[]): DraftErrors {
  const errors: DraftErrors = {};
  if (!draft.name.trim()) errors.name = "Enter a name";
  if (!draft.title.trim()) errors.title = "Enter a job title";
  if (!draft.departmentId) errors.departmentId = "Choose a department";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.hiredOn)) errors.hiredOn = "Enter a date";
  if (!Number.isFinite(draft.salary) || draft.salary <= 0) errors.salary = "Enter a salary above 0";

  const email = draft.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email";
  else if (others.some((e) => e.email.toLowerCase() === email)) {
    errors.email = "Another employee uses this email";
  }
  return errors;
}

export function validateDepartment(name: string, otherNames: string[]) {
  const wanted = name.trim().toLowerCase();
  if (!wanted) return "Enter a department name";
  if (otherNames.some((n) => n.toLowerCase() === wanted)) return "This department already exists";
  return "";
}
