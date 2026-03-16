import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import LockOpenIcon from "@mui/icons-material/LockOpen";
import LockOutlineIcon from "@mui/icons-material/LockOutline";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import CancelIcon from '@mui/icons-material/Cancel';
import { useLocation, useNavigate } from "react-router-dom";
import {InputTextField} from "../../../components/UI/InputFields";
import NotificationAppSnackbar from "../../../components/UI/NotificationAppSnackbar";
import { resetPassword } from "../../../services/login";
import { ROUTES } from "../../../routes/Routes";



export default function ChangePasswordForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [PasswordDetails, setPasswordDetails] = useState({oldPass:'',newPass:'',confirmPass:''});
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess,setIsSuccess]=useState(true)
  const [snackBarMessage, setSnackBarMessage]=useState("")

  const location = useLocation();
  const userId = location.state?.userId;
  const navigate = useNavigate();

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    // 1. Call the service with the ID and the form details
    const res = await resetPassword({
      oldPassword: PasswordDetails.oldPass,
      newPassword: PasswordDetails.newPass,
      retypePassword: PasswordDetails.confirmPass,
    });

      
    // 2. Handle Success
    setSnackBarMessage("Password set successfully! 🚀");
    setIsSuccess(true);
    
    // Optional: Redirect after success
    setTimeout(() => navigate(ROUTES.home), 2000);

  } catch (error: any) {
    // 3. Handle Errors (like weak password or expired session)
    const message = error.response?.data?.message || "Something went wrong";
    setSnackBarMessage(message);
    setIsSuccess(false);
    console.error("Reset Password Error:", error);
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
          Change Password
        </Typography>


        <form onSubmit={handleSubmit}>
{/* =================Current Password ================= */}
         
            <InputTextField
                label="Current Password"
                value={PasswordDetails.oldPass}
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                onChange={(e) =>
                  setPasswordDetails({ ...PasswordDetails, oldPass: e.target.value })
                }
                startIcon={showPassword ? LockOpenIcon : LockOutlineIcon}
                endIcon={showPassword ? RemoveRedEyeIcon : VisibilityOffIcon}
                onEndIconClick={() => setShowPassword((prev) => !prev)}
              />
{/* ================= New Password ================= */}
            <InputTextField
                label="New Password"
                type={showNewPassword ? "text" : "password"}
                value={PasswordDetails.newPass}
                placeholder="Enter New Password"
                onChange={(e) =>
                  setPasswordDetails({ ...PasswordDetails, newPass: e.target.value })
                }
                startIcon={showNewPassword ? LockOpenIcon : LockOutlineIcon}
                endIcon={showNewPassword ? RemoveRedEyeIcon : VisibilityOffIcon}
                onEndIconClick={() => setShowNewPassword((prev) => !prev)}
              />
{/* ================= Confirm Password ================= */}
            <InputTextField
                label="Confirm Password"
                type={showConfirmPassword ? "text" : "password"}
                value={PasswordDetails.confirmPass}
                placeholder="Enter Confirm Password"
                onChange={(e) =>
                  setPasswordDetails({ ...PasswordDetails, confirmPass: e.target.value })
                }
                startIcon={showConfirmPassword ? LockOpenIcon : LockOutlineIcon}
                endIcon={showConfirmPassword ? RemoveRedEyeIcon : VisibilityOffIcon}
                onEndIconClick={() => setShowConfirmPassword((prev) => !prev)}
              />

           {/* <InputTextField 
              label="Company Details" 
              type="email" 
              value={companyDetails.cEmail}
              onChange={(e) => setCompanyDetails({...companyDetails,cEmail:e.target.value})} 
              icon={PersonIcon} 
              placeholder=""
              slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <FindInPageRoundedIcon color="primary" />
                  </InputAdornment>
                ),
              },
            }}/> */}
           



          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, py: 1.2, borderRadius: 2 }}
          >
           Submit
          </Button>

          {/* <Button
            fullWidth
            sx={{ mt: 1, textTransform: "none" }}
          >
            Forgot password?
          </Button> */}
        </form>
      </Paper>
      
      <NotificationAppSnackbar openSnackbar={openSnackbar} onClose={()=>setOpenSnackbar(false)} messageSnackBar={snackBarMessage} backgroundcolor={isSuccess?"rgba(46, 125, 50, 0.95)": "rgba(211, 47, 47, 0.95)"} icon={isSuccess?CheckCircleOutlineIcon:CancelIcon} />

      {/* <Snackbar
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
      /> */}
    </Box>
  );
}