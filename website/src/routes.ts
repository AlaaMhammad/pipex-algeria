import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./pages/LandingPage";
import { BlogPage } from "./pages/BlogPage";
import { ModernWebDevelopment } from "./pages/blog/ModernWebDevelopment";
import { ReactPerformance } from "./pages/blog/ReactPerformance";
import { DigitalTransformation } from "./pages/blog/DigitalTransformation";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { HomePage } from "./pages/HomePage";
import { RequestPage } from "./pages/RequestPage";
import { MyRequestsPage } from "./pages/MyRequestsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AccountInfoPage } from "./pages/AccountInfoPage";
import { SupportPage } from "./pages/SupportPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/modern-web-development",
    Component: ModernWebDevelopment,
  },
  {
    path: "/blog/react-performance",
    Component: ReactPerformance,
  },
  {
    path: "/blog/digital-transformation",
    Component: DigitalTransformation,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/forgot-password",
    Component: ForgotPasswordPage,
  },
  {
    path: "/terms",
    Component: TermsPage,
  },
  {
    path: "/privacy",
    Component: PrivacyPage,
  },
  {
    path: "/app",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "request", Component: RequestPage },
      { path: "my-requests", Component: MyRequestsPage },
      { path: "profile", Component: ProfilePage },
      { path: "account-info", Component: AccountInfoPage },
      { path: "support", Component: SupportPage },
      { path: "terms", Component: TermsPage },
      { path: "privacy", Component: PrivacyPage },
    ],
  },
]);
