import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom"
import ProtectedRoute from "./layouts/Protected"

// error pages
import Page404 from "./pages/errors/Page404"

// admin tabs
import UserLayout from "./layouts/UserLayout"
import Dashboard from "./pages/user/Dashboard"
import Projects from "./pages/user/Projects"
import ActivityLog from "./pages/user/ActivityLog"
import Documents from "./pages/user/Documents"
import Announcements from "./pages/user/Announcements"
import Company from "./pages/user/Company"

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/user" element={<ProtectedRoute roles={['user']}> <UserLayout/> </ProtectedRoute>}>
          <Route index element={<Dashboard/>} />
          <Route path="projects" element={<Projects/>}/>
          <Route path="activity-log" element={<ActivityLog/>}/>
          <Route path="documents" element={<Documents/>}/>
          <Route path="announcements" element={<Announcements/>}/>
          <Route path="company" element={<Company/>}/>
        </Route>

        <Route path="*" element={<Page404/>}/>
      </>
    )
  )

  return (
    <RouterProvider router={router}/>
  )
}

export default App