import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { CoursesPage } from "./pages/CoursesPage";
import { CommunityPage } from "./pages/CommunityPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { InstructorPage } from "./pages/InstructorPage";
import { EnrollmentPage } from "./pages/EnrollmentPage";
import { TrackEnrollmentPage } from "./pages/TrackEnrollmentPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { AgentPage } from "./pages/AgentPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "dashboard", Component: DashboardPage },
      { path: "courses", Component: CoursesPage },
      { path: "community", Component: CommunityPage },
      { path: "agent", Component: AgentPage },
      { path: "login", Component: LoginPage },
      { path: "signup", Component: SignupPage },
      { path: "become-instructor", Component: InstructorPage },
      { path: "enroll", Component: EnrollmentPage },
      { path: "enroll-track", Component: TrackEnrollmentPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);