import { useState, type FormEvent } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { useAppDispatch, useAppSelector } from "../store";
import { selectDepartments, selectEmployees } from "../store/selectors";
import { employeeAdded, employeeUpdated } from "../store/staffSlice";
import { STATUSES, type Employee } from "../types";
import { validateEmployee, type DraftErrors } from "../validation";

const BLANK = { name: "", email: "", title: "", departmentId: "", status: "Active", hiredOn: "", salary: "" };

interface Props {
  /** The employee to edit, or null to add a new one. */
  employee: Employee | null;
  onClose: () => void;
}

export default function EmployeeDialog({ employee, onClose }: Props) {
  const dispatch = useAppDispatch();
  const departments = useAppSelector(selectDepartments);
  const employees = useAppSelector(selectEmployees);
  const [form, setForm] = useState(employee ? { ...employee, salary: String(employee.salary) } : BLANK);
  const [errors, setErrors] = useState<DraftErrors>({});

  function submit(event: FormEvent) {
    event.preventDefault();
    const draft = {
      name: form.name.trim(),
      email: form.email.trim(),
      title: form.title.trim(),
      departmentId: form.departmentId,
      status: form.status as Employee["status"],
      hiredOn: form.hiredOn,
      salary: Number(form.salary),
    };
    const found = validateEmployee(draft, employees.filter((e) => e.id !== employee?.id));
    setErrors(found);
    if (Object.keys(found).length) return;
    dispatch(employee ? employeeUpdated({ ...draft, id: employee.id }) : employeeAdded(draft));
    onClose();
  }

  const field = (name: keyof typeof BLANK, label: string) => ({
    id: `employee-${name}`,
    label,
    value: form[name],
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [name]: e.target.value }),
    error: Boolean(errors[name]),
    helperText: errors[name],
    fullWidth: true,
  });

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={submit} noValidate>
        <DialogTitle>{employee ? "Edit employee" : "Add employee"}</DialogTitle>
        <DialogContent
          sx={{ display: "grid", gap: 2, gridTemplateColumns: { sm: "1fr 1fr" }, "&&": { pt: 1 } }}
        >
          <TextField {...field("name", "Name")} autoFocus />
          <TextField {...field("email", "Email")} type="email" />
          <TextField {...field("title", "Job title")} />
          <TextField {...field("departmentId", "Department")} select>
            {departments.map((d) => <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>)}
          </TextField>
          <TextField {...field("status", "Status")} select>
            {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
          <TextField {...field("hiredOn", "Hired on")} type="date" slotProps={{ inputLabel: { shrink: true } }} />
          <TextField {...field("salary", "Yearly salary (USD)")} type="number" />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">Save</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
