import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import CandidateDashboard from "./pages/candidate/CandidateDashboard";
import HRDashboard from "./pages/hr/HRDashboard";
import Unauthorized from "./pages/Unauthorized";

import ProtectedRoute from "./components/routes/ProtectedRoute";
import RoleBasedRoute from "./components/routes/RoleBasedRoute";

import CandidateLayout from "./components/layouts/CandidateLayout";

import Jobs from "./pages/candidate/Jobs"
import JobDetails from "./pages/candidate/JobDeatils";
import SavedJobs from "./pages/candidate/SavedJobs";
import Applications from "./pages/candidate/Applications";
import Profile from "./pages/candidate/Profile";

import HRLayout from "./components/layouts/HRLayout";
import HRJobs from "./pages/hr/HRJobs";
import CreateJob from "./pages/hr/CreateJob";
import HRApplications from "./pages/hr/HRApplications";

function App() {
  return (
    <Routes>
      
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />}/>

      <Route element={<ProtectedRoute />}>

        <Route
          element={
            <RoleBasedRoute allowedRoles={["CANDIDATE"]} />
          }
        >
          <Route element={<CandidateLayout />}>
            <Route
              path="/candidate/dashboard"
              element={<CandidateDashboard />}
            />

            <Route
              path="/candidate/jobs"
              element={<Jobs />}
            />

            <Route
              path="/candidate/jobs/:id"
              element={<JobDetails />}
            />

            <Route
              path="/candidate/saved-jobs"
              element={<SavedJobs />}
            />

            <Route
              path="/candidate/applications"
              element={<Applications />}
            />

            <Route
              path="/candidate/profile"
              element={<Profile />}
            />
          </Route>
        </Route>

        
        <Route element={<RoleBasedRoute allowedRoles={["HR"]} />}>
          <Route element={<HRLayout />}>
            <Route
              path="/hr/dashboard"
              element={<HRDashboard />}
            />

            <Route
              path="/hr/jobs"
              element={<HRJobs />}
            />

            <Route
              path="/hr/jobs/create"
              element={<CreateJob />}
            />

            <Route
              path="/hr/jobs/edit/:id"
              element={<CreateJob />}
            />

            <Route
              path="/hr/applications"
              element={<HRApplications />}
            />
          </Route>
        </Route>

      </Route>

      
      <Route
        path="/unauthorized"
        element={<Unauthorized />}
      />

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}

export default App;