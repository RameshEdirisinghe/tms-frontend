
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider, Navigate  } from "react-router-dom"
import ProtectedRoute from "./layouts/Protected"

// login page
import Login from "./pages/login/Login";
import ForgotPassword from "./pages/login/ForgotPassword";

// error pages
import Page404 from "./pages/errors/Page404";

// user tabs
import UserLayout from "./layouts/UserLayout"
import UserDashboard from "./pages/user/UserDashboard"
import Projects from "./pages/user/Projects"
import ActivityLog from "./pages/user/ActivityLog"
import Documents from "./pages/user/Documents"
import Announcements from "./pages/user/Announcements"
import Company from "./pages/user/Company"
import AdminLayout from "./layouts/AdminLayout"

// admin tabs
import AdminDashboard from "./pages/admin/AdminDashboard"
import AdminTeams from "./pages/admin/AdminTeams"
import AdminProjects from "./pages/admin/AdminProjects"
import AdminDocuments from "./pages/admin/AdminDocuments"
import AdminAnnouncements from "./pages/admin/AdminAnnouncements"
import AdminCompany from "./pages/admin/AdminCompany"
import AdminChats from "./pages/admin/AdminChats"
import Employees from "./pages/admin/Employees"
import AuthLayout from "./layouts/AuthLayout.tsx";
import VerifyOtp from "./pages/login/VerifyOtp.tsx";
import ResetPassword from "./pages/login/ResetPassword.tsx";

function App() {
    const router = createBrowserRouter(
        createRoutesFromElements(
            <>
                <Route path="/" element={<Navigate to="/auth/login" replace />} />

                {/* Public auth routes */}
                <Route path="/auth" element={<AuthLayout />}>
                    <Route path="login" element={<Login />} />
                    <Route path="forgot-password" element={<ForgotPassword />} />
                    <Route path="verify-otp" element={<VerifyOtp />} />
                    <Route path="reset-password" element={<ResetPassword />} />
                </Route>

                {/* Protected user routes */}
                <Route path="/user" element={<ProtectedRoute roles={['user']}> <UserLayout/> </ProtectedRoute>}>
                    <Route index element={<UserDashboard/>}/>
                    <Route path="projects" element={<Projects/>}/>
                    <Route path="activity-log" element={<ActivityLog/>}/>
                    <Route path="documents" element={<Documents/>}/>
                    <Route path="announcements" element={<Announcements/>}/>
                    <Route path="company" element={<Company/>}/>
                </Route>

                {/* Protected admin routes */}
                <Route path="/admin" element={<ProtectedRoute roles={['user']}> <AdminLayout/> </ProtectedRoute>}>
                    <Route index element={<AdminDashboard/>}/>
                    <Route path="teams" element={<AdminTeams/>}/>
                    <Route path="projects" element={<AdminProjects/>}/>
                    <Route path="documents" element={<AdminDocuments/>}/>
                    <Route path="announcements" element={<AdminAnnouncements/>}/>
                    <Route path="company" element={<AdminCompany/>}/>
                    <Route path="chats" element={<AdminChats/>}/>
                    <Route path="employees" element={<Employees/>}/>
                </Route>

                <Route path="*" element={<Page404/>}/>
            </>
        )
    );

    return <RouterProvider router={router} />;
}

export default App;
