import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Snackbar

} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PersonIcon from "@mui/icons-material/Person";
import CancelIcon from '@mui/icons-material/Cancel';
import { useNavigate } from "react-router-dom";
import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded';
import {InputSelect, InputTextField} from "../../../components/UI/InputFields";
import NotificationAppSnackbar from "../../../components/UI/NotificationAppSnackbar";
import { companyLogin, userRegister } from "../../../services/login";
import axios, { isAxiosError } from "axios";
import { ROUTES } from "../../../routes/Routes";


const RoleMenus=[
  "COMMANDER","OPERATOR"
]




export default function OnboardUsers() {
  const navigate=useNavigate();
  // const [showPassword, setShowPassword] = useState(false);
  const [userDetails, setUserDetails] = useState({uName:'',uEmail:'',uRole:''});
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess,setIsSuccess]=useState(true)
  const [snackBarMessage, setSnackBarMessage]=useState("")
  



  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
     e.preventDefault();
      console.log(userDetails);
     try {
      const user=await userRegister({role:userDetails.uRole,email:userDetails.uEmail,password:'12345',username:userDetails.uName});
      setOpenSnackbar(true);
      setIsSuccess(true);
      setSnackBarMessage("Login Successfull")
      setUserDetails({ uName: "", uEmail: "", uRole: "" });

     } catch (error:unknown) {
        setOpenSnackbar(true);
        setIsSuccess(false);
        setSnackBarMessage("Login Failed")
        if(axios.isAxiosError(error)){
          console.error(error.response?.data)
        }
     }
    
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="80vh"
      bgcolor="transparent"
    >
      <Paper elevation={6} sx={{ width: 400, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
          Onboard Users
        </Typography>


        <form onSubmit={handleSubmit}>


{/* ================= User Email ================= */}
            <InputTextField
                label="User Email"
                type="email"
                value={userDetails.uEmail}
                placeholder="User Email"
                onChange={(e) =>
                  setUserDetails({ ...userDetails, uEmail: e.target.value })
                }
                startIcon={PersonIcon}
              />
 {/* ================= User Role ================= */}
         
            <InputTextField
                label="User Name"
                value={userDetails.uName}
                placeholder="User Name"
                onChange={(e) =>
                  setUserDetails({ ...userDetails, uName: e.target.value })
                }
                startIcon={ApartmentRoundedIcon}
              />

              <InputSelect label={'Role'} value={userDetails.uRole} onChangevalue={(e) =>setUserDetails({ ...userDetails, uRole:(e.target.value )}) } menus={RoleMenus} />

 {/* ================= Register ================= */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, py: 1.2, borderRadius: 2 }}
          >
           Register
          </Button>

        
        </form>
      </Paper>
      
      <NotificationAppSnackbar openSnackbar={openSnackbar} onClose={()=>setOpenSnackbar(false)} messageSnackBar={snackBarMessage} backgroundcolor={isSuccess?"rgba(46, 125, 50, 0.95)": "rgba(211, 47, 47, 0.95)"} icon={isSuccess?CheckCircleOutlineIcon:CancelIcon} />

      {/* <Snackbar
        open={openSnackbar}
        autoHideDuration={5000}
        onClose={() => setOpenSnackbar(false)}
        // slots={{
        //   transition:SlideTransition
        // }}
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