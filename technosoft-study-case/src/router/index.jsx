import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "../components/dashboard/Layout";
import { Dashboard } from "../pages/Dashboard";

export function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}
