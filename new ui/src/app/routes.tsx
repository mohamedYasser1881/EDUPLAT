import { Navigate, createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { CoursesPage } from "./pages/CoursesPage";
import { CommunityPage } from "./pages/CommunityPage";
import { EventsPage } from "./pages/EventsPage";
import { GroupsPage } from "./pages/GroupsPage";
import { GroupDetailsPage } from "./pages/GroupDetailsPage";
import { AuthPage } from "./pages/AuthPage";
import { InstructorPage } from "./pages/InstructorPage";
import { EnrollmentPage } from "./pages/EnrollmentPage";
import { TrackEnrollmentPage } from "./pages/TrackEnrollmentPage";
import { PremiumPage } from "./pages/PremiumPage";
import { PaymentPage } from "./pages/PaymentPage";
import { GamificationPage } from "./pages/GamificationPage";
import { InstructorDashboard } from "./pages/InstructorDashboard";
import { CreateCoursePage } from "./pages/CreateCoursePage";
import { CourseViewPage } from "./pages/CourseViewPage";
import { ActivityPage } from "./pages/ActivityPage";
import ProfilePage from "./pages/ProfilePage";
import AdminDashboard from "./pages/AdminDashboard";
import InstructorCouponsPage from "./pages/InstructorCouponsPage";
import ReviewSubmissionsPage from "./pages/ReviewSubmissionsPage";
import InstructorMessagesPage from "./pages/InstructorMessagesPage";
import { SponsorsPage } from "./pages/SponsorsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { CourseDetailsPage } from "./pages/CourseDetailsPage";
import PostDetailPage from "./pages/PostDetailPage";
import { CreateTrackPage } from "./pages/CreateTrackPage";
import { ManageSponsorsPage } from "./pages/ManageSponsorsPage";
import { ManageInternshipsPage } from "./pages/ManageInternshipsPage";
import { ManageAchievementsPage } from "./pages/ManageAchievementsPage";
import { MLRoadmapPage } from "./pages/MLRoadmapPage";
import { GamifiedRoadmapPage } from "./pages/GamifiedRoadmapPage";
import { AIRoadmapPage } from "./pages/AIRoadmapPage";

// ── AI Agent pages (NEW) ────────────────────────────────────────────────────
import { AgentPage } from "./pages/AgentPage";
import { AssessmentPage } from "./pages/AssessmentPage";
import { SelfQuizPage } from "./pages/SelfQuizPage";
import { QAPage } from "./pages/QAPage";

/* ── Role guard: redirects students away from instructor/admin routes ── */
function RequireRole({ roles }: { roles: string[] }) {
  try {
    const user = JSON.parse(localStorage.getItem('eduplat_user') || '{}');
    if (!roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  } catch {}
  return null; // handled by Outlet in parent
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "dashboard", Component: DashboardPage },
      { path: "courses", Component: CoursesPage },
      { path: "course/:id", Component: CourseViewPage },
      { path: "course-details", Component: CourseDetailsPage },
      { path: "community", Component: CommunityPage },
      { path: "community/post/:postId", Component: PostDetailPage },
      { path: "events", Component: EventsPage },
      { path: "groups", Component: GroupsPage },
      { path: "groups/:id", Component: GroupDetailsPage },
      { path: "premium", Component: PremiumPage },
      { path: "payment", Component: PaymentPage },
      { path: "achievements", Component: GamificationPage },
      { path: "sponsors", Component: SponsorsPage },
      { path: "auth", Component: AuthPage },
      { path: "login", Component: AuthPage },
      { path: "signup", Component: AuthPage },
      { path: "become-instructor", Component: InstructorPage },
      { path: "instructor/dashboard", element: <><RequireRole roles={["instructor","admin"]} /><InstructorDashboard /></> },
      { path: "instructor/create-course", element: <><RequireRole roles={["instructor","admin"]} /><CreateCoursePage /></> },
      { path: "instructor/edit-course", Component: CreateCoursePage },
      { path: "instructor/create-track", Component: CreateTrackPage },
      { path: "instructor/coupons", Component: InstructorCouponsPage },
      { path: "instructor/review-submissions", Component: ReviewSubmissionsPage },
      { path: "instructor/messages", Component: InstructorMessagesPage },
      { path: "enrollment", Component: EnrollmentPage },
      { path: "track-enrollment", Component: TrackEnrollmentPage },
      { path: "activity", Component: ActivityPage },
      { path: "profile", Component: ProfilePage },
      { path: "admin/dashboard", Component: AdminDashboard },
      { path: "admin/sponsors", Component: ManageSponsorsPage },
      { path: "admin/internships", Component: ManageInternshipsPage },
      { path: "admin/achievements", Component: ManageAchievementsPage },
      { path: "ml-roadmap", Component: MLRoadmapPage },
      { path: "gamified-roadmap", Component: GamifiedRoadmapPage },
      { path: "ai-roadmap", Component: AIRoadmapPage },
      // ── AI Agent ───────────────────────────────────────────────────────────
      { path: "agent", Component: AgentPage },
      { path: "agent/assessment", Component: AssessmentPage },
      { path: "agent/quiz", Component: SelfQuizPage },
      { path: "agent/qa", Component: QAPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
