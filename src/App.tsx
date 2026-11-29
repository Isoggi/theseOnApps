import { LoginPage } from "./features/authentication/pages";
import { ExamplePage, ErrorPage, NotFound } from "./pages";
import { RootLayout, DashboardLayout } from "./shared/layouts";
import { RouterProvider } from "react-router";
import { MainDashboardPage } from "./features/dashboard/pages";
import { AttendancePage } from "./features/dashboard/pages/Attendance.dashboard";
import { createRouteEngine } from "./shared/services";
import { appRoute, menuRoute } from "./assets/data";

const router = createRouteEngine({
  appRoutes: appRoute,
  menuRoutes: menuRoute,
  pages: {
    home: ExamplePage,
    login: LoginPage,
    dashboard: MainDashboardPage,
    attendance: AttendancePage,
  },
  layouts: {
    root: RootLayout,
    dashboard: DashboardLayout,
  },
  errorPage: ErrorPage,
  notFoundPage: NotFound,
});

function App() {
  return <RouterProvider router={router} />;
}

export default App;
