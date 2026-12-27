import { useState } from "react";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { BarChart } from "@mui/x-charts/BarChart";
import { dollars, longDate } from "../format";
import { useAppSelector } from "../store";
import { average, hiresByYear, selectDepartmentNames, selectDepartmentSummary, selectEmployees } from "../store/selectors";

const TEAL = "#1d5c63";
const RUST = "#b4532a";

export default function Dashboard({ onDepartment }: { onDepartment: (id: string) => void }) {
  const summary = useAppSelector(selectDepartmentSummary);
  const names = useAppSelector(selectDepartmentNames);
  const all = useAppSelector(selectEmployees);
  const [departmentId, setDepartmentId] = useState("");

  const people = departmentId ? all.filter((e) => e.departmentId === departmentId) : all;
  const hires = hiresByYear(people);
  const newest = [...people].sort((a, b) => b.hiredOn.localeCompare(a.hiredOn)).slice(0, 5);
  const stats = [
    ["Employees", people.length],
    ["On leave", people.filter((e) => e.status === "On leave").length],
    ["Average salary", people.length ? dollars(average(people.map((e) => e.salary))) : "None"],
  ];
  const byDepartment = summary.filter((d) => d.headcount > 0);

  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
        <Typography variant="h1" component="h2" sx={{ flexGrow: 1 }}>Dashboard</Typography>
        <TextField id="dashboard-department" select size="small" label="Department" value={departmentId}
          onChange={(e) => setDepartmentId(e.target.value)} sx={{ minWidth: 170, bgcolor: "background.paper" }}>
          <MenuItem value="">All departments</MenuItem>
          {summary.map((d) => <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>)}
        </TextField>
      </Box>

      <Paper component="dl" sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", m: 0, mb: 2, p: 2, gap: 2 }}>
        {stats.map(([label, value]) => (
          <div key={label}>
            <Typography component="dt" sx={{ fontSize: 14, color: "text.secondary" }}>{label}</Typography>
            <Typography component="dd" sx={{ m: 0, fontSize: { xs: 20, sm: 28 }, fontWeight: 700 }}>{value}</Typography>
          </div>
        ))}
      </Paper>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" } }}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h2" component="h3">People per department</Typography>
          <Typography sx={{ fontSize: 14, color: "text.secondary" }}>Select a bar to see its employees</Typography>
          <BarChart
            height={260}
            layout="horizontal"
            series={[{ data: byDepartment.map((d) => d.headcount), label: "People", color: TEAL }]}
            yAxis={[{ data: byDepartment.map((d) => d.name), scaleType: "band", width: 90 }]}
            xAxis={[{ tickMinStep: 1 }]}
            onItemClick={(_, item) => onDepartment(byDepartment[item.dataIndex].id)}
            hideLegend
          />
        </Paper>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h2" component="h3">Hires per year</Typography>
          <Typography sx={{ fontSize: 14, color: "text.secondary" }}>
            {departmentId ? names[departmentId] : "All departments"}
          </Typography>
          <BarChart
            height={260}
            series={[{ data: hires.map((h) => h.hires), label: "Hires", color: RUST }]}
            xAxis={[{ data: hires.map((h) => String(h.year)), scaleType: "band" }]}
            yAxis={[{ tickMinStep: 1, width: 30 }]}
            hideLegend
          />
        </Paper>
      </Box>

      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography variant="h2" component="h3" sx={{ mb: 1 }}>Newest employees</Typography>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
          {newest.map((e) => (
            <Box component="li" key={e.id} sx={{ display: "flex", justifyContent: "space-between", gap: 2, py: 0.75 }}>
              <span><strong>{e.name}</strong>, {e.title}</span>
              <Box component="span" sx={{ color: "text.secondary", whiteSpace: "nowrap" }}>{longDate(e.hiredOn)}</Box>
            </Box>
          ))}
        </Box>
      </Paper>
    </>
  );
}
