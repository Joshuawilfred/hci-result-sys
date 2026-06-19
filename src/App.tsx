import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import NavBar from "./components/NavBar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SemesterResults from "./pages/SemesterResults";
import CourseDetail from "./pages/CourseDetail";
import Transcript from "./pages/Transcript";
import Profile from "./pages/Profile";

function ProtectedLayout() {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return (
    <>
      <NavBar />
      <main style={{ backgroundColor: "var(--bg-grey)", minHeight: "100vh" }}>
        <Outlet />
      </main>
    </>
  );
}

function LoginRoute() {
  const { isLoggedIn } = useAuth();
  if (isLoggedIn) return <Navigate to="/dashboard" replace />;
  return <Login />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginRoute />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/results" element={<SemesterResults />} />
          <Route path="/results/:courseCode" element={<CourseDetail />} />
          <Route path="/transcript" element={<Transcript />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
