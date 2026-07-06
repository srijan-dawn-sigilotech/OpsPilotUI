import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { ROUTES } from "../routes/Routes";
import Home from "../pages/home";
import ProtectedRoute from "./ProtectedRoute";
import LoginForm from "../pages/sign-in";
import MyTask from "../pages/myTask";
import MyRunbook from "../pages/myRunbook";
import ChangePasswordForm from "../pages/LoginForms/ChangePasswordForm/ChangePasswordForm";
import CompanyOnboardingSignIn from "../pages/LoginForms/CompanyOnboardingSignIN/CompanyOnboardingSignIN";
import UserOnboarding from "../pages/UserOnbording";
//import { RunbookDetails } from "../pages/runbookDetails";
import { MyTaskDetails } from "../pages/myTaskDetails";
import { MyTaskStepDetails } from "../pages/myTaskDetails/myTaskStepDetails";
import { MyTaskGateFeedback } from "../pages/myTaskDetails/gateFeedback";
import ForgotPassword from "../pages/LoginForms/forgetPasswordForm/ForgetPasswordForm";
import { GeneralSettingsForm } from "../pages/settingsUser/GeneralSettingsForm";
import SettingsLayout from "../pages/settingsUser";
import { lazy, Suspense } from "react";
import { CircularProgress, Box } from "@mui/material";

export const RunbookDetails = lazy(() => import("../pages/runbookDetails"));

export function Routers() {
  return (
    <Routes>
      <Route path={ROUTES.login} element={<LoginForm />} />
      <Route path={ROUTES.forgetPassword} element={<ForgotPassword />} />
      <Route path={ROUTES.onBoarding} element={<CompanyOnboardingSignIn />} />

      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.setPassword} element={<ChangePasswordForm />} />

        <Route element={<MainLayout />}>
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.myRunbook} element={<MyRunbook />} />
          <Route element={<SettingsLayout />}>
            <Route
              path={ROUTES.settingsGeneral}
              element={<GeneralSettingsForm />}
            />
            <Route
              path={ROUTES.settingsPassword}
              element={<ChangePasswordForm settingsView={true} />}
            />
          </Route>
          <Route path={ROUTES.myTasks} element={<MyTask />} />
          <Route path={ROUTES.userOnBoarding} element={<UserOnboarding />} />
          <Route
            path={ROUTES.runbookDetails}
            element={
              <Suspense
                fallback={
                  <Box
                    sx={{
                      height: "80vh",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <CircularProgress />
                  </Box>
                }
              >
                <RunbookDetails />
              </Suspense>
            }
          />

          {/* <Route path={ROUTES.runbookDetails} element={<RunbookDetails/>}/> */}
          <Route path={ROUTES.taskDetails} element={<MyTaskDetails />} />
          <Route
            path={ROUTES.myTaskTaskDetails}
            element={<MyTaskStepDetails />}
          />
          <Route
            path={ROUTES.myTaskGateFeedback}
            element={<MyTaskGateFeedback />}
          />
        </Route>
      </Route>
    </Routes>
  );
}
