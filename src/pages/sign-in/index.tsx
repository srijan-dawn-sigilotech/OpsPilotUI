import { Box, Paper, Typography, Button } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PersonIcon from "@mui/icons-material/Person";
import CancelIcon from "@mui/icons-material/Cancel";
import LockIcon from "@mui/icons-material/Lock";
import { useNavigate } from "react-router-dom";
import { loginService } from "../../services/login";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import { ROUTES } from "../../routes/Routes";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import axios from "axios";
import { useAuthStore } from "../../store/AuthStore";
import { FormInputTextV2 } from "../../components/UI/InputFields";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { clientConfig } from "../../config/appConfig";
import theme from "../../theme/Theme";

export default function LoginForm() {
  const navigate = useNavigate();
  const setToken = useAuthStore((state) => state.setToken);
  const {
    control,
    handleSubmit,
  } = useForm();

  const [showPassword, _setShowPassword] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [snackBarMessage, setSnackBarMessage] = useState("");
  const [resetRequired, setResetRequired] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (resetRequired) {
      navigate(ROUTES.setPassword);
    }
    else if (openSnackbar && isSuccess && !resetRequired && !isProcessing) {
      navigate("/");
    }
  }, [openSnackbar, isSuccess,isProcessing, resetRequired, navigate]);

  const handleCompanyOnBoard = () => navigate(ROUTES.onBoarding);
  const onSubmitHandler = async (data: any) => {
    setIsProcessing(true);
    try {
      const user = await loginService({
        email: data.email,
        password: data.password,
      });
      const accessToken = user.data.access_token;
      setResetRequired(user.data.resetRequired);
      const expiresAt = user.data.expiresAt;
      setToken(accessToken, expiresAt);
      setSnackBarMessage(user?.data?.message);
      setOpenSnackbar(true);
      setIsSuccess(true);
    } catch (error: unknown) {
      console.error("Login API Error:", error);

      setIsSuccess(false);

      let errorMessage = "An unexpected error occurred.";

      if (axios.isAxiosError(error)) {
        errorMessage =
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Invalid email or password.";
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      setSnackBarMessage(errorMessage);
      setOpenSnackbar(true);

      // setOpenSnackbar(true);
      // setIsSuccess(false);
      // if (axios.isAxiosError(error)) {
      //   setSnackBarMessage(error.response?.data?.message);
      // }
      // if (error instanceof Error) {
      //   console.error("Error:", error.message);
      // } else {
      //   console.error("Unexpected error:", error);
      // }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      sx={{backgroundColor:theme.palette.primary.contrastText}}
    >
      <Paper elevation={6} sx={{ width: 400, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
            {clientConfig.companyName}
        </Typography>

        <form onSubmit={handleSubmit((data: any) => onSubmitHandler(data))}>
          <FormInputTextV2
            control={control}
            name="email"
            type="email"
            label="Email"
            noColon
            placeholder="Enter your email"
            rules={{ required: "Please enter email" }}
            required
            labelIcon={<PersonIcon color="primary" />}
          />

          {/* <FormInputTextV2
            control={control}
            name="password"
            type={showPassword ? "text" : "password"}
            label="Password"
            noColon
            placeholder="Enter your password"
            rules={{ required: "Please enter password" }}
            required
            labelIcon={<LockIcon color="primary" />}
          /> */}
          <FormInputTextV2
            control={control}
            name="password"
            label="Password"
            placeholder="Enter your password"
            required
            type={showPassword ? "text" : "password"}
            noColon
            rules={{ required: "Please enter password" }}
            labelIcon={<LockIcon color="primary" />}
            showPassword
            icon={showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            onIconClick={() => _setShowPassword(!showPassword)}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, py: 1.2, borderRadius: 2 }}
          >
            Log In
          </Button>

          <Button
            fullWidth
            type="button"
            sx={{ mt: 1, textTransform: "none" }}
            onClick={() => navigate(ROUTES.forgetPassword)}
          >
            Forgot password?
          </Button>

          <Button
            fullWidth
            type="button"
            sx={{ mt: 1, textTransform: "none" }}
            onClick={handleCompanyOnBoard}
          >
            <Box>Company Onboarding</Box>
            <ArrowRightAltIcon />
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

      {/* <Snackbar
        open={openSnackbar}
        autoHideDuration={5000}
        onClose={() => setOpenSnackbar(false)}
        slots={{
          transition: SlideTransition,
        }}
        message={
          <Box display="flex" alignItems="center" gap={1}>
            {isSuccess ? (
              <CheckCircleOutlineIcon fontSize="small" />
            ) : (
              <CancelIcon fontSize="small" />
            )}
            {snackBarMessage}
          </Box>
        }
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{
          content: {
            sx: {
              backgroundColor: isSuccess
                ? "rgba(46, 125, 50, 0.95)"
                : "rgba(211, 47, 47, 0.95)",
            },
          },
        }}
      /> */}
    </Box>
  );
}
