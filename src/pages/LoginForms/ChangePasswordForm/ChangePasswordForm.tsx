import { useState } from "react";
import { Box, Paper, Typography, Button } from "@mui/material";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";

import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import NotificationAppSnackbar from "../../../components/UI/NotificationAppSnackbar";
import { resetPassword } from "../../../services/login";
import { ROUTES } from "../../../routes/Routes";
import axios from "axios";
import { FormInputTextV2 } from "../../../components/UI/InputFields";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import LockIcon from "@mui/icons-material/Lock";
interface ChangePasswordFormProp {
  settingsView?: boolean;
}

export default function ChangePasswordForm({
  settingsView,
}: ChangePasswordFormProp) {
  const navigate = useNavigate();

  const { control, handleSubmit, watch } = useForm();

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

      setTimeout(() => navigate(ROUTES.home), 2000);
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

  return (
    <Box
      display="flex"
      justifyContent={settingsView ? "left" : "center"}
      alignItems={settingsView ? "top" : "center"}
      height={settingsView ? "" : "100vh"}
      bgcolor={settingsView ? "white" : "#f5f5f5"}
    >
      <Paper
        elevation={settingsView ? 0 : 6}
        sx={{ width: settingsView ? 600 : 400, p: 4, borderRadius: 3 }}
      >
        {settingsView ? null : (
          <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
            Change Password
          </Typography>
        )}

        <form onSubmit={handleSubmit(onSubmitHandler)}>
          {/* Current Password */}

          <FormInputTextV2
            control={control}
            name="oldPassword"
            label="Current Password"
            placeholder="Enter Current Password"
            required
            // Toggle the input type
            type={showPassword ? "text" : "password"}
            noColon
            rules={{ required: "Please enter current password" }}
            //labelIcon={<LockIcon color="primary" />}
            // Dynamic icon and click handler
            showPassword
            icon={showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            onIconClick={() => setShowPassword((prev) => !prev)}
          />

          {/* New Password */}
          {/* <FormInputTextV2
            control={control}
            name="newPassword"
            type={showNewPassword ? "text" : "password"}
            label="New Password"
            placeholder="Enter New Password"
            rules={{ required: "Please enter new password" }}
            required
            noColon
            onEndIconClick={() => setShowNewPassword((prev) => !prev)}
          /> */}
          <FormInputTextV2
            control={control}
            name="newPassword"
            label="New Password"
            placeholder="Enter New Password"
            required
            // Toggle the input type
            type={showNewPassword ? "text" : "password"}
            noColon
            rules={{ required: "Please enter new password" }}
            showNewPassword
            icon={showNewPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            onIconClick={() => setShowNewPassword((prev) => !prev)}
          />

          {/* Confirm Password */}
          {/* <FormInputTextV2
            control={control}
            name="confirmPassword"
            type={!showConfirmPassword ? "password" : "password"}
            label="Confirm Password"
            placeholder="Enter Confirm Password"
            required
            noColon
            rules={{
              required: "Please confirm password",
              validate: (value: string) =>
                value === newPassword || "Passwords do not match",
            }}
            onEndIconClick={() => setShowConfirmPassword((prev) => !prev)}
          /> */}
          <FormInputTextV2
            control={control}
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Enter Confirm Password"
            required
            noColon
            type={showConfirmPassword ? "text" : "password"} // Fixed from hardcoded "password"
            rules={{
              required: "Please confirm password",
              validate: (value: string) =>
                value === newPassword || "Passwords do not match",
            }}
            icon={
              showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />
            } // Added missing icon
            onIconClick={() => setShowConfirmPassword((prev) => !prev)} // Added missing click handler
          />

          {settingsView ? (
            <Button
              type="submit"
              variant="contained"
              sx={{
                textTransform: "none",
                backgroundColor: "#0076df",
                px: 3,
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
          ) : (
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, py: 1.2, borderRadius: 2 }}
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
