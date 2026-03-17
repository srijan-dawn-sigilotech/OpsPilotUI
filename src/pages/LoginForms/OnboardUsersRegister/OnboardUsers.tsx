import { useState } from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PersonIcon from "@mui/icons-material/Person";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import CancelIcon from "@mui/icons-material/Cancel";
import { useForm } from "react-hook-form";
import NotificationAppSnackbar from "../../../components/UI/NotificationAppSnackbar";
import { userRegister } from "../../../services/login";
import axios from "axios";
import { FormInputSelectV2, FormInputTextV2 } from "../../../components/UI/InputFields";
import { ROLES } from "../../../constants/roles";

const RoleMenus = [ROLES.COMMANDER, ROLES.OPERATOR];

export default function OnboardUsers() {

  const {
    control,
    handleSubmit
  } = useForm();

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [snackBarMessage, setSnackBarMessage] = useState("");

  const onSubmitHandler = async (data: any) => {
    try {
      const user = await userRegister({
        role: data.role,
        email: data.email,
        password: "12345",
        username: data.username,
      });

      setOpenSnackbar(true);
      setIsSuccess(true);
      setSnackBarMessage("User Registered Successfully");

    } catch (error: unknown) {
      setOpenSnackbar(true);
      setIsSuccess(false);
      setSnackBarMessage("Registration Failed");

      if (axios.isAxiosError(error)) {
        console.error(error.response?.data);
      }
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
      <Paper elevation={6} sx={{ width: 400, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
          Onboard Users
        </Typography>

        <form onSubmit={handleSubmit(onSubmitHandler)}>

          {/* Email */}
          <FormInputTextV2
            control={control}
            name="email"
            type="email"
            label="User Email"
            placeholder="User Email"
            rules={{ required: "Please enter email" }}
            required
            noColon
            labelIcon={<PersonIcon color="primary" />}
          />

          {/* Username */}
          <FormInputTextV2
            control={control}
            name="username"
            label="User Name"
            placeholder="User Name"
            rules={{ required: "Please enter username" }}
            required
            noColon
            labelIcon={<ApartmentRoundedIcon color="primary" />}
          />

          {/* Role */}
          <FormInputSelectV2
            control={control}
            name="role"
            label="Role"
            menus={RoleMenus}
            rules={{ required: "Please select role" }}
            required
            noColon
          />

          {/* Submit */}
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

      <NotificationAppSnackbar
        openSnackbar={openSnackbar}
        onClose={() => setOpenSnackbar(false)}
        messageSnackBar={snackBarMessage}
        backgroundcolor={
          isSuccess
            ? "rgba(46, 125, 50, 0.95)"
            : "rgba(211, 47, 47, 0.95)"
        }
        icon={isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />
    </Box>


  );
}





