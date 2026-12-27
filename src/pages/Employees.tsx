import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { DataGrid, GridActionsCellItem, type GridColDef } from "@mui/x-data-grid";
import ConfirmDialog from "../components/ConfirmDialog";
import EmployeeDialog from "../components/EmployeeDialog";
import { dollars, longDate } from "../format";
import { useAppDispatch, useAppSelector } from "../store";
import { selectDepartmentNames, selectDepartments, selectEmployees, selectFilters, selectVisibleEmployees } from "../store/selectors";
import { NO_FILTERS, employeeDeleted, filtersChanged } from "../store/staffSlice";
import { STATUSES, type Employee, type Filters } from "../types";

export default function Employees() {
  const dispatch = useAppDispatch();
  const departments = useAppSelector(selectDepartments);
  const names = useAppSelector(selectDepartmentNames);
  const total = useAppSelector(selectEmployees).length;
  const rows = useAppSelector(selectVisibleEmployees);
  const filters = useAppSelector(selectFilters);
  const small = useMediaQuery(useTheme().breakpoints.down("md"));
  // undefined: dialog closed. null: adding. An employee: editing.
  const [editing, setEditing] = useState<Employee | null | undefined>(undefined);
  const [deleting, setDeleting] = useState<Employee | null>(null);
  const filtered = Boolean(filters.search || filters.departmentId || filters.status);

  const columns: GridColDef<Employee>[] = [
    { field: "name", headerName: "Name", flex: 1.1, minWidth: 130 },
    { field: "title", headerName: "Job title", flex: 1.1, minWidth: 130 },
    { field: "departmentId", headerName: "Department", flex: 0.9, minWidth: 110, valueGetter: (id: string) => names[id] },
    {
      field: "status", headerName: "Status", width: 110,
      renderCell: ({ value }) => (
        <Chip size="small" label={value} color={value === "Active" ? "primary" : "secondary"} variant="outlined" />
      ),
    },
    { field: "hiredOn", headerName: "Hired", width: 125, valueFormatter: (v: string) => longDate(v) },
    { field: "salary", headerName: "Salary", type: "number", width: 110, valueFormatter: (v: number) => dollars(v) },
    {
      field: "actions", type: "actions", headerName: "Actions", width: 90,
      getActions: ({ row }) => [
        <GridActionsCellItem key="edit" icon={<EditIcon />} label={`Edit ${row.name}`} onClick={() => setEditing(row)} />,
        <GridActionsCellItem key="delete" icon={<DeleteIcon />} label={`Delete ${row.name}`} onClick={() => setDeleting(row)} />,
      ],
    },
  ];

  const change = (name: keyof Filters) => (e: { target: { value: string } }) =>
    dispatch(filtersChanged({ [name]: e.target.value }));

  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
        <Typography variant="h1" component="h2" sx={{ flexGrow: 1 }}>Employees</Typography>
        <Button variant="contained" startIcon={<AddIcon />} disabled={!departments.length} onClick={() => setEditing(null)}>
          Add employee
        </Button>
      </Box>
      <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: { xs: "1fr 1fr", md: "2fr 1fr 1fr auto" }, mb: 1.5 }}>
        <TextField
          id="search" label="Search name, email, title or department" size="small" type="search"
          value={filters.search} onChange={change("search")}
          sx={{ gridColumn: { xs: "1 / -1", md: "auto" }, bgcolor: "background.paper" }}
        />
        <TextField id="filter-department" label="Department" size="small" select value={filters.departmentId}
          onChange={change("departmentId")} sx={{ bgcolor: "background.paper" }}>
          <MenuItem value="">All</MenuItem>
          {departments.map((d) => <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>)}
        </TextField>
        <TextField id="filter-status" label="Status" size="small" select value={filters.status}
          onChange={change("status")} sx={{ bgcolor: "background.paper" }}>
          <MenuItem value="">All</MenuItem>
          {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
        <Button disabled={!filtered} onClick={() => dispatch(filtersChanged(NO_FILTERS))}>Clear</Button>
      </Box>
      <Typography role="status" sx={{ mb: 1, color: "text.secondary", fontSize: 14 }}>
        Showing {rows.length} of {total} employees
      </Typography>
      <Paper sx={{ display: "grid" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          columnVisibilityModel={small ? { departmentId: false, status: false, hiredOn: false, salary: false } : {}}
          initialState={{
            pagination: { paginationModel: { pageSize: 10 } },
            sorting: { sortModel: [{ field: "name", sort: "asc" }] },
          }}
          pageSizeOptions={[10, 25, 50]}
          disableColumnFilter
          disableColumnSelector
          disableRowSelectionOnClick
          localeText={{ noRowsLabel: "No employees match these filters" }}
          sx={{ border: 0 }}
        />
      </Paper>
      {editing !== undefined && <EmployeeDialog employee={editing} onClose={() => setEditing(undefined)} />}
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete employee?"
        text={`${deleting?.name ?? "This person"} will be removed.`}
        action="Delete"
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && dispatch(employeeDeleted(deleting.id))}
      />
    </>
  );
}
