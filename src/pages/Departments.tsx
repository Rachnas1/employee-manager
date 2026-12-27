import { useState, type FormEvent } from "react";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { dollars } from "../format";
import { useAppDispatch, useAppSelector } from "../store";
import { selectDepartmentSummary } from "../store/selectors";
import { departmentAdded, departmentDeleted, departmentRenamed } from "../store/staffSlice";
import type { Department } from "../types";
import { validateDepartment } from "../validation";

export default function Departments({ onDepartment }: { onDepartment: (id: string) => void }) {
  const dispatch = useAppDispatch();
  const summary = useAppSelector(selectDepartmentSummary);
  const [editing, setEditing] = useState<Department | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function reset() {
    setEditing(null);
    setName("");
    setError("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const others = summary.filter((d) => d.id !== editing?.id).map((d) => d.name);
    const problem = validateDepartment(name, others);
    if (problem) return setError(problem);
    dispatch(editing ? departmentRenamed({ id: editing.id, name: name.trim() }) : departmentAdded(name.trim()));
    reset();
  }

  return (
    <>
      <Typography variant="h1" component="h2" sx={{ mb: 2 }}>Departments</Typography>
      <Box component="form" onSubmit={submit} noValidate sx={{ display: "flex", gap: 1, mb: 2, alignItems: "flex-start", flexWrap: "wrap" }}>
        <TextField
          id="department-name" size="small" label={editing ? `New name for ${editing.name}` : "New department"}
          value={name} onChange={(e) => setName(e.target.value)} error={Boolean(error)} helperText={error}
          sx={{ minWidth: 260 }}
        />
        <Button type="submit" variant="contained" sx={{ height: 40 }}>{editing ? "Rename" : "Add department"}</Button>
        {editing && <Button onClick={reset} sx={{ height: 40 }}>Cancel</Button>}
      </Box>
      <Paper>
        <List disablePadding>
          {summary.map((d, index) => (
            <ListItem key={d.id} divider={index < summary.length - 1}>
              <ListItemText
                primary={d.name}
                secondary={d.headcount
                  ? `${d.headcount} ${d.headcount === 1 ? "person" : "people"}, average salary ${dollars(d.averageSalary)}`
                  : "No employees yet"}
              />
              <Button size="small" disabled={!d.headcount} aria-label={`View ${d.name}`} onClick={() => onDepartment(d.id)}>View</Button>
              <IconButton aria-label={`Rename ${d.name}`} onClick={() => { setEditing(d); setName(d.name); setError(""); }}>
                <EditIcon />
              </IconButton>
              <Tooltip title={d.headcount ? "Move or remove its employees first" : ""}>
                <span>
                  <IconButton aria-label={`Delete ${d.name}`} disabled={d.headcount > 0}
                    onClick={() => { if (editing?.id === d.id) reset(); dispatch(departmentDeleted(d.id)); }}>
                    <DeleteIcon />
                  </IconButton>
                </span>
              </Tooltip>
            </ListItem>
          ))}
        </List>
      </Paper>
    </>
  );
}
