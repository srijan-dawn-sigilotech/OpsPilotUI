import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Slide,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PersonIcon from "@mui/icons-material/Person";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import LockOutlineIcon from "@mui/icons-material/LockOutline";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Snackbar from '@mui/material/Snackbar';
import type { SlideProps } from "@mui/material/Slide";
import CancelIcon from '@mui/icons-material/Cancel';
import { useNavigate } from "react-router-dom";
import {loginService} from "../../services/login"



export default function LoginForm() {
  const navigate=useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess,setIsSuccess]=useState(true)
  const [snackBarMessage, setSnackBarMessage]=useState("")
  

  function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="right" />;
}

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
     e.preventDefault();

   try {
      const user = await loginService( email, password )
      const role_name = user.data.user.role
      const accessToken = user.data.access_token;
      const user_name = user.data.user.username
 
      localStorage.setItem("API_token", JSON.stringify(accessToken));
      localStorage.setItem("role_person",JSON.stringify(role_name));
      localStorage.setItem("UserName",JSON.stringify(user_name));

      setSnackBarMessage("Login successfull")
      setOpenSnackbar(true);
      setIsSuccess(true);
      setTimeout(() => {
          navigate("/");
        }, 1000);
    }
      
     catch (error:any) {
      setSnackBarMessage("Login Failed")
      setOpenSnackbar(true);
      setIsSuccess(false)
      console.error("Error:", error.response?.data || error.message);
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
          OpsPilot
        </Typography>

        <form onSubmit={handleSubmit}>
          {/* ================= Username ================= */}
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon color="primary" />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* ================= Password ================= */}
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? "text" : "password"}
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    {showPassword ? (
                      <LockOpenIcon color="primary" />
                    ) : (
                      <LockOutlineIcon color="primary" />
                    )}
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                      edge="end"
                    >
                      {showPassword ? (
                        <RemoveRedEyeIcon color="primary" />
                      ) : (
                        <VisibilityOffIcon color="primary" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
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
            sx={{ mt: 1, textTransform: "none" }}
          >
            Forgot password?
          </Button>
        </form>
      </Paper>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={5000}
        onClose={() => setOpenSnackbar(false)}
        slots={{
          transition:SlideTransition
        }}
        message={
          <Box display="flex" alignItems="center" gap={1}>
              {isSuccess?
                <CheckCircleOutlineIcon fontSize="small"/>:<CancelIcon fontSize="small"/>}{snackBarMessage}
          </Box>
        }
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{
          content:{ sx: {
            backgroundColor:isSuccess? "rgba(46, 125, 50, 0.95)": "rgba(211, 47, 47, 0.95)",
          },}
        }}
      />
    </Box>
  );
}