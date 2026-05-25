import { createBrowserRouter } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { HomePage } from "./pages/HomePage";
import { BudgetPage } from "./pages/BudgetPage";
import { AddTransactionPage } from "./pages/AddTransactionPage";
import { HistoryPage } from "./pages/HistoryPage";
import { GoalsPage } from "./pages/GoalsPage";
import { CreateGoalPage } from "./pages/CreateGoalPage";
import { FamilyGroupPage } from "./pages/FamilyGroupPage";
import { ProfilePage } from "./pages/ProfilePage";
import { InsightsPage } from "./pages/InsightsPage";
import { ClosingPage } from "./pages/ClosingPage";
import { ImportExtractPage } from "./pages/ImportExtractPage";
import { CategoriesPage } from "./pages/CategoriesPage";
import { MainLayout } from "./components/MainLayout";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/onboarding",
    Component: OnboardingPage,
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "budget", Component: BudgetPage },
      { path: "add-transaction", Component: AddTransactionPage },
      { path: "history", Component: HistoryPage },
      { path: "goals", Component: GoalsPage },
      { path: "goals/new", Component: CreateGoalPage },
      { path: "family", Component: FamilyGroupPage },
      { path: "profile", Component: ProfilePage },
      { path: "insights", Component: InsightsPage },
      { path: "closing", Component: ClosingPage },
      { path: "import", Component: ImportExtractPage },
      { path: "categories", Component: CategoriesPage },
    ],
  },
]);