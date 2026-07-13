import { useEffect, useState } from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PersonIcon from "@mui/icons-material/Person";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import LockOutlineIcon from "@mui/icons-material/LockOutline";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { useNavigate } from "react-router-dom";
import CancelIcon from "@mui/icons-material/Cancel";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import NotificationAppSnackbar from "../../../components/UI/NotificationAppSnackbar";
import { companyRegister } from "../../../services/login";
import axios from "axios";
import { ROUTES } from "../../../routes/Routes";
import theme from "../../../theme/Theme";
import { FormInputText } from "../../../components/UI/InputFields";
import { useForm } from "react-hook-form";

export default function CompanyOnboardingSignIn() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { control, handleSubmit } = useForm({
    defaultValues: {
      cName: "",
      cEmail: "",
      cPass: "",
    },
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [snackBarMessage, setSnackBarMessage] = useState("");

  useEffect(() => {
    if (openSnackbar && isSuccess) {
      navigate(ROUTES.login);
    }
  }, [openSnackbar, isSuccess, navigate]);

  const onSubmit = async (data: any) => {
    try {
      await companyRegister({
        companyName: data.cName,
        adminEmail: data.cEmail,
        adminPassword: data.cPass,
        description: "",
      });

      setOpenSnackbar(true);
      setIsSuccess(true);
      setSnackBarMessage("Login Successful");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setSnackBarMessage(
          error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            "Wrong Password",
        );
      }
      setOpenSnackbar(true);
      setIsSuccess(false);
    }
  };
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      sx={{ backgroundColor: theme.palette.primary.contrastText }}
    >
      <Paper elevation={6} sx={{ width: 400, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
          Company Onboarding
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FormInputText
            name="cName"
            control={control}
            label="Company Name"
            placeholder="Company Name"
            labelIcon={<ApartmentRoundedIcon color="primary" />}
            rules={{
              required: "Please enter the company name.",
              minLength: {
                value: 2,
                message: "Company name must be at least 2 characters long.",
              },
              maxLength: {
                value: 100,
                message: "Company name cannot exceed 100 characters.",
              },
              

            }}
          />

          <FormInputText
            name="cEmail"
            control={control}
            label="Company Email"
            type="email"
            placeholder="Company Email"
            labelIcon={<PersonIcon color="primary" />}
            rules={{
              required: "Please enter the company email address.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address.",
              },
              validate: {
                noSpaces: (value: string) =>
                  !/\s/.test(value) || "Email address cannot contain spaces.",
              },
            }}
          />

          <FormInputText
            name="cPass"
            control={control}
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            labelIcon={
              showPassword ? (
                <LockOpenIcon color="primary" />
              ) : (
                <LockOutlineIcon color="primary" />
              )
            }
            icon={showPassword ? <RemoveRedEyeIcon /> : <VisibilityOffIcon />}
            onIconClick={() => setShowPassword((prev) => !prev)}
            rules={{
              required: "Please enter password",
              validate: {
                hasMinLength: (v: any) =>
                  v.length >= 8 || "Password must be at least 8 characters",
                hasUppercase: (v: any) =>
                  /[A-Z]/.test(v) ||
                  "Password must contain an uppercase letter",
                hasLowercase: (v: any) =>
                  /[a-z]/.test(v) || "Password must contain a lowercase letter",
                hasNumber: (v: any) =>
                  /\d/.test(v) || "Password must contain a number",
                hasSpecial: (v: any) =>
                  /[!@#$%^&*(),.?":{}|<>]/.test(v) ||
                  "Password must contain a special character",
                noSpaces: (value: string) =>
                  !/\s/.test(value) || "Password cannot contain spaces.",
              },
              
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, py: 1.2, borderRadius: 2, textTransform: "none" }}
          >
            Sign Up
          </Button>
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
