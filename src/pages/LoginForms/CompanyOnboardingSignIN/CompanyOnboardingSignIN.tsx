import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PersonIcon from "@mui/icons-material/Person";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import LockOutlineIcon from "@mui/icons-material/LockOutline";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { useNavigate } from "react-router-dom";
import CancelIcon from '@mui/icons-material/Cancel';
import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded';
import {InputTextField} from "../../../components/UI/InputFields";
import NotificationAppSnackbar from "../../../components/UI/NotificationAppSnackbar";
import { companyRegister } from "../../../services/login";
import axios from "axios";
import { ROUTES } from "../../../routes/Routes";



export default function CompanyOnboardingSignIn() {
  const navigate=useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [companyDetails, setCompanyDetails] = useState({cName:"",cEmail:"",cPass:""});
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess,setIsSuccess]=useState(true)
  const [snackBarMessage, setSnackBarMessage]=useState("")


   useEffect(() => {
    if (openSnackbar && isSuccess) {
          navigate(ROUTES.login);
    }
  }, [openSnackbar, isSuccess,navigate]);



  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
     e.preventDefault();
    try {
          const company=await companyRegister({
              companyName: companyDetails.cName,
              adminEmail: companyDetails.cEmail,
              adminPassword: companyDetails.cPass,
              description: ""
          });
          console.log(company);
          setOpenSnackbar(true);
          setIsSuccess(true);
          setSnackBarMessage("Login Successfull")
          
          
        } 
        catch (error: unknown) {
         

            if (axios.isAxiosError(error)) {
                
                setSnackBarMessage(error.response?.data?.message||error.response?.data?.error||error.message||"Wrong Password");
            } else {
              console.error(error);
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
      bgcolor="#f5f5f5"
    >
      <Paper elevation={6} sx={{ width: 400, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
          Company Onboarding
        </Typography>


        <form onSubmit={handleSubmit}>
          {/* ================= Company Name ================= */}
         
            <InputTextField
                label="Company Name"
                value={companyDetails.cName}
                placeholder="Company Name"
                onChange={(e) =>
                  setCompanyDetails({ ...companyDetails, cName: e.target.value })
                }
                startIcon={ApartmentRoundedIcon}
              />
{/* ================= Company Email ================= */}
            <InputTextField
                label="Company Email"
                type="email"
                value={companyDetails.cEmail}
                placeholder="Company Email"
                onChange={(e) =>
                  setCompanyDetails({ ...companyDetails, cEmail: e.target.value })
                }
                startIcon={PersonIcon}
              />
{/* ================= Company Password ================= */}
            <InputTextField
                label="Password"
                type={showPassword ? "text" : "password"}
                value={companyDetails.cPass}
                placeholder="Enter Password"
                onChange={(e) =>
                  setCompanyDetails({ ...companyDetails, cPass: e.target.value })
                }
                startIcon={showPassword ? LockOpenIcon : LockOutlineIcon}
                endIcon={showPassword ? RemoveRedEyeIcon : VisibilityOffIcon}
                onEndIconClick={() => setShowPassword((prev) => !prev)}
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
            sx={{ mt: 3, py: 1.2, borderRadius: 2,textTransform: 'none' }}
          >
            Sign Up
          </Button>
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