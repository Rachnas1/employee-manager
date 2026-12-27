import { NO_FILTERS, type StaffState } from "./staffSlice";

const KEY = "employee-manager:v1";

/** Returns undefined when nothing usable is saved, so the sample data loads. */
export function loadStaff(): StaffState | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!Array.isArray(saved?.departments) || !Array.isArray(saved?.employees)) return undefined;
    return { departments: saved.departments, employees: saved.employees, filters: NO_FILTERS };
  } catch {
    return undefined;
  }
}

export function saveStaff({ departments, employees }: StaffState) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ departments, employees }));
  } catch {
    // Private browsing or full storage: the app still works until it is closed.
  }
}
