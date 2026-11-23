import { LoginPage } from "./features/authentication/pages";
import { ExamplePage, NotFound } from "./pages";
import { RootLayout, DashboardLayout } from "./shared/layouts";
import { BrowserRouter, Route, Routes } from "react-router";
import { ThemeProvider } from "./shared/hooks/ThemeContext.hooks";
import { MainDashboardPage } from "./features/dashboard/pages";
import { themeConfig } from "./assets/data";
import type { AppThemeConfig } from "./shared/types/theme";

function App() {
  return (
    <ThemeProvider config={themeConfig as AppThemeConfig}>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path="/" element={<ExamplePage />} />
            <Route path="/login" element={<LoginPage />} />

            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<MainDashboardPage />} />
              {/* <Route path="users/:userId" element={<UserProfile />} /> */}
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
