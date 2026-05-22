import { useState } from "react";
import { Box, Paper, Typography, Button } from "@mui/material";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";

import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import NotificationAppSnackbar from "../../../components/UI/NotificationAppSnackbar";
import { resetPassword, temporaryPassword } from "../../../services/login";
import { ROUTES } from "../../../routes/Routes";
import axios from "axios";
import { FormInputTextV2 } from "../../../components/UI/InputFields";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import LockIcon from "@mui/icons-material/Lock";
import { useAuthStore } from "../../../store/AuthStore";
interface ChangePasswordFormProp {
  settingsView?: boolean;
}

export default function ChangePasswordForm({
  settingsView,
}: ChangePasswordFormProp) {
  const navigate = useNavigate();

  const { control, handleSubmit, watch } = useForm();
  const userDetails = useAuthStore((state) => state.user);
  console.log("userDetails", userDetails?.email);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [snackBarMessage, setSnackBarMessage] = useState("");

  const newPassword = watch("newPassword");

  const onSubmitHandler = async (data: any) => {
    try {
      await resetPassword({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
        retypePassword: data.confirmPassword,
      });

      setSnackBarMessage("Password set successfully!");
      setIsSuccess(true);
      setOpenSnackbar(true);
      {
        settingsView
          ? setTimeout(() => navigate(ROUTES.settingsGeneral), 2000)
          : setTimeout(() => navigate(ROUTES.home), 2000);
      }
    } catch (error: unknown) {
      setOpenSnackbar(true);
      setIsSuccess(false);

      if (axios.isAxiosError(error)) {
        setSnackBarMessage(error.response?.data?.message || "Error occurred");
      } else {
        setSnackBarMessage("Wrong Password");
      }

      console.error("Reset Password Error:", error);
    }
  };

  const handleForgetPassword = async () => {
    try {
      const res = await temporaryPassword(String(userDetails?.email));
      setSnackBarMessage(res?.data?.message || "Reset link sent successfully");
      setIsSuccess(true);
      setOpenSnackbar(true);
      navigate(ROUTES.settingsPassword);
    } catch (error) {
      setOpenSnackbar(true);
      setIsSuccess(false);

      if (axios.isAxiosError(error)) {
        setSnackBarMessage(
          error.response?.data?.message || "Something went wrong",
        );
      } else {
        setSnackBarMessage("Unexpected error occurred");
      }
    }
  };

  return (
    <Box
      display="flex"
      justifyContent={settingsView ? "flex-start" : "center"}
      alignItems={settingsView ? "flex-start" : "center"}
      height={settingsView ? "auto" : "100vh"}
      bgcolor={settingsView ? "transparent" : "#f5f5f5"}
      sx={{
        width: "100%",
        p: settingsView ? { xs: 0, sm: 2, md: 4 } : 2,
      }}
    >
      <Paper
        elevation={settingsView ? 0 : 6}
        sx={{
          // Responsive fluid widths
          width: "100%",
          maxWidth: settingsView ? { xs: "100%", sm: 500, md: 600 } : 400,
          p: { xs: settingsView ? 0 : 2, sm: 3, md: 4 }, // Dynamic padding drops down on mobile screen size bounds
          borderRadius: 3,
          boxSizing: "border-box",
        }}
      >
        {!settingsView && (
          <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
            Change Password
          </Typography>
        )}

        <form onSubmit={handleSubmit(onSubmitHandler)}>
          {/* Current Password */}
          <Box sx={{ mb: 2.5 }}>
            <FormInputTextV2
              control={control}
              name="oldPassword"
              label="Current Password"
              placeholder="Enter Current Password"
              required
              type={showPassword ? "text" : "password"}
              noColon
              rules={{ required: "Please enter current password" }}
              showPassword
              icon={showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              onIconClick={() => setShowPassword((prev) => !prev)}
            />
          </Box>

          {/* New Password */}
          <Box sx={{ mb: 2.5 }}>
            <FormInputTextV2
              control={control}
              name="newPassword"
              label="New Password"
              placeholder="Enter New Password"
              required
              type={showNewPassword ? "text" : "password"}
              noColon
              rules={{ required: "Please enter new password" }}
              showNewPassword
              icon={
                showNewPassword ? <VisibilityOffIcon /> : <VisibilityIcon />
              }
              onIconClick={() => setShowNewPassword((prev) => !prev)}
            />
          </Box>

          {/* Confirm Password */}
          <Box sx={{ mb: 3 }}>
            <FormInputTextV2
              control={control}
              name="confirmPassword"
              label="Confirm Password"
              placeholder="Enter Confirm Password"
              required
              noColon
              type={showConfirmPassword ? "text" : "password"}
              rules={{
                required: "Please confirm password",
                validate: (value: string) =>
                  value === newPassword || "Passwords do not match",
              }}
              icon={
                showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />
              }
              onIconClick={() => setShowConfirmPassword((prev) => !prev)}
            />
          </Box>

          {settingsView ? (
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Button
                type="submit"
                variant="contained"
                sx={{
                  textTransform: "none",
                  backgroundColor: "#0076df",
                  width: { xs: "100%", sm: "auto" }, // Full-width button for narrow touch surfaces
                  px: 5,
                  py: 1.2,
                  borderRadius: 2.5,
                  fontWeight: 600,
                  "&:hover": {
                    backgroundColor: "#005cb3",
                  },
                }}
              >
                Save Changes
              </Button>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Typography
                  onClick={() => handleForgetPassword()}
                  sx={{
                    color: "primary.main", // Normal color (Blue)
                    cursor: "pointer", // Hand cursor on hover
                    userSelect: "none", // Prevents text selection on double-click
                    "&:hover": {
                      color: "primary.dark", // Hover color (Deep Blue)
                      textDecoration: "underline", // Optional: highlights it as a link
                    },
                  }}
                >
                  Forget Password?
                </Typography>
              </Box>
            </Box>
          ) : (
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 1, py: 1.2, borderRadius: 2 }}
            >
              Submit
            </Button>
          )}
        </form>
      </Paper>

      <NotificationAppSnackbar
        openSnackbar={openSnackbar}
        onClose={() => setOpenSnackbar(false)}
        messageSnackBar={snackBarMessage}
        backgroundcolor={
          isSuccess ? "rgba(46, 125, 50, 0.95)" : "rgba(211, 47, 47, 0.95)"
        }
        icon={isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />
    </Box>
  );
}
