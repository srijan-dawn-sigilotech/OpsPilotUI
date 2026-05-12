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


export default function LoginForm() {
  const navigate = useNavigate();
  const setToken = useAuthStore((state) => state.setToken);
  //const userDetails =  useAuthStore((state)=>state.user);
  // const [user, setUser] = useState<user | null>(null);
  //const userRole= userDetails?.role

  const {
    control,
    handleSubmit,
    // formState: { errors },
  } = useForm();

  const [showPassword, _setShowPassword] = useState(false);
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  const [eyeOpen,setEyeOpen] = useState(false)
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [snackBarMessage, setSnackBarMessage] = useState("");
  const [resetRequired, setResetRequired] = useState("");

  useEffect(() => {
    if (resetRequired) {
      navigate(ROUTES.setPassword);
    }
    // if(!userRole) navigate(ROUTES.login);
    // else if (openSnackbar && isSuccess && !resetRequired) {
    //   const redirectPath=ROLE_REDIRECT[userRole];
    //       navigate(redirectPath);
    // }
    else if (openSnackbar && isSuccess && !resetRequired) {
      navigate("/");
    }
  }, [openSnackbar, isSuccess, resetRequired, navigate]);

  const handleForgetPassword = () => navigate(ROUTES.setPassword);
  const handleCompanyOnBoard = () => navigate(ROUTES.onBoarding);

  // const fetchMe=useAuthStore((state)=>state.fetchMe);
  const onSubmitHandler = async (data: any) => {
    // e.preventDefault();

    try {
      const user = await loginService({
        email: data.email,
        password: data.password,
      });
      const accessToken = user.data.access_token;
      setResetRequired(user.data.resetRequired);
      const expiresAt = user.data.expiresAt;
      setToken(accessToken, expiresAt);
      //--------SnackBar----------------------
      setSnackBarMessage(user?.data?.message);
      setOpenSnackbar(true);
      setIsSuccess(true);
    } catch (error: unknown) {
      setOpenSnackbar(true);
      setIsSuccess(false);
      if (axios.isAxiosError(error)) {
        setSnackBarMessage(error.response?.data?.message);
      }
      if (error instanceof Error) {
        console.error("Error:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      bgcolor="#f5f5f5"
    >
      <Paper elevation={6} sx={{ width: 400, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
          Riyaso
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
            // Toggle the input type
            type={showPassword ? "text" : "password"}
            noColon
            rules={{ required: "Please enter password" }}
            labelIcon={<LockIcon color="primary" />}
            // Dynamic icon and click handler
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
          
          {/* <Button
            fullWidth
            sx={{ mt: 1, textTransform: "none" }}
            onClick={() => handleForgetPassword()}
          >
            Forgot password?
          </Button> */}

          <Button
            fullWidth
            sx={{ mt: 1,textTransform: "none" }}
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
