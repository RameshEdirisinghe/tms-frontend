import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider, Navigate } from "react-router-dom";
import ProtectedRoute from "./layouts/Protected";

// login page
import Login from "./pages/login/Login";
import ForgotPassword from "./pages/login/ForgotPassword";

// error pages
import Page404 from "./pages/errors/Page404";

// admin tabs
import UserLayout from "./layouts/UserLayout";
import Dashboard from "./pages/user/Dashboard";
import Projects from "./pages/user/Projects";
import ActivityLog from "./pages/user/ActivityLog";
import Documents from "./pages/user/Documents";
import Announcements from "./pages/user/Announcements";
import Company from "./pages/user/Company";
import AuthLayout from "./layouts/AuthLayout";

function App() {
    const router = createBrowserRouter(
        createRoutesFromElements(
            <>
                <Route path="/" element={<Navigate to="/auth/login" replace />} />

                {/* Public auth routes */}
                <Route path="/auth" element={<AuthLayout />}>
                    <Route path="login" element={<Login />} />
                    <Route path="forgot-password" element={<ForgotPassword />} />
                </Route>

                {/* Protected user routes */}
                <Route path="/user" element={<ProtectedRoute roles={['user']}><UserLayout /></ProtectedRoute>}>
                    <Route index element={<Dashboard />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="activity-log" element={<ActivityLog />} />
                    <Route path="documents" element={<Documents />} />
                    <Route path="announcements" element={<Announcements />} />
                    <Route path="company" element={<Company />} />
                </Route>

                {/* Catch-all */}
                <Route path="*" element={<Page404 />} />
            </>
        )
    );

    return <RouterProvider router={router} />;
}

export default App;
