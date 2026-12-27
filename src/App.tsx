import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import ConfirmDialog from "./components/ConfirmDialog";
import Dashboard from "./pages/Dashboard";
import Departments from "./pages/Departments";
import Employees from "./pages/Employees";
import { useAppDispatch } from "./store";
import { NO_FILTERS, filtersChanged, sampleRestored } from "./store/staffSlice";

const PAGES = ["Dashboard", "Employees", "Departments"] as const;
type Page = (typeof PAGES)[number];

export default function App() {
  const dispatch = useAppDispatch();
  const [page, setPage] = useState<Page>("Dashboard");
  const [confirmReset, setConfirmReset] = useState(false);

  function showDepartment(departmentId: string) {
    dispatch(filtersChanged({ ...NO_FILTERS, departmentId }));
    setPage("Employees");
  }

  return (
    <>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Typography component="h1" variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Employee Manager
          </Typography>
          <Button color="inherit" onClick={() => setConfirmReset(true)}>
            Reset sample data
          </Button>
        </Toolbar>
        <Tabs
          value={page}
          onChange={(_, value: Page) => setPage(value)}
          textColor="inherit"
          indicatorColor="secondary"
          aria-label="Pages"
          sx={{ px: { xs: 0, sm: 1 }, "& .MuiTabs-indicator": { bgcolor: "#fff", height: 3 } }}
        >
          {PAGES.map((name) => <Tab key={name} label={name} value={name} />)}
        </Tabs>
      </AppBar>
      <Container component="main" maxWidth="lg" sx={{ py: 3 }}>
        {page === "Dashboard" && <Dashboard onDepartment={showDepartment} />}
        {page === "Employees" && <Employees />}
        {page === "Departments" && <Departments onDepartment={showDepartment} />}
        <Box component="footer" sx={{ mt: 4, color: "text.secondary", fontSize: 14 }}>
          Demo with made-up people. Changes are saved only in this browser.
        </Box>
      </Container>
      <ConfirmDialog
        open={confirmReset}
        title="Reset sample data?"
        text="This removes every change you made and brings back the original sample."
        action="Reset"
        onClose={() => setConfirmReset(false)}
        onConfirm={() => dispatch(sampleRestored())}
      />
    </>
  );
}
