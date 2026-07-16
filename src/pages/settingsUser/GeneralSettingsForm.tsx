import { Box, Typography, Button, CircularProgress } from "@mui/material";
import { useForm } from "react-hook-form";
import {
  FormInputPhone,
  FormInputText,
} from "../../components/UI/InputFields";
import { useAuthStore } from "../../store/AuthStore";
import theme from "../../theme/Theme";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import { useEditUserDetails } from "../../hooks/users/useUserMutation";
import { editUserDetails } from "../../services/user";
import { useState } from "react";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import parsePhoneNumberFromString, { parsePhoneNumber } from "libphonenumber-js";

export const GeneralSettingsForm = () => {
  const userDetails = useAuthStore((state) => state.user);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    isSuccess: true,
  });
  const handleCloseSnack = () => {
    setSnack((prev) => ({ ...prev, open: false }));
  };
  const convertBackendToE164 = (value: string) => {
    if (!value) return "";
    return value.replace(/\s+/g, "");
  };

  const getCountryCodeFromPhone = (value: string) => {
    if (!value) return "";
    const phone = parsePhoneNumber(value);
    return phone?.country ?? "";
  };

  const { isPending } = useEditUserDetails();
  const { control, handleSubmit,watch } = useForm({
    defaultValues: {
      firstName: userDetails?.username || "",
      role: userDetails?.role || "",
      email: userDetails?.email || "",
      companyContact: convertBackendToE164(userDetails?.phoneNumber || ""),
      countryCode: (userDetails?.countryCode || getCountryCodeFromPhone(userDetails?.phoneNumber || "") || "").toUpperCase(),
    },
    
  });
  const companyContact = watch("companyContact");

  const onSubmit = async (formData: any) => {
    try {
      const phoneNumber = formData?.companyContact
        ? parsePhoneNumberFromString(
            formData.companyContact,
            formData.countryCode,
          )?.number : "";

      await editUserDetails({
        username: formData?.firstName,
        countryCode: phoneNumber ? formData?.countryCode : "",
        phoneNumber,
      });
      setSnack({
        open: true,
        message: "Profile updated successfully ",
        isSuccess: true,
      });
    } catch (error) {
      setSnack({
        open: true,
        message: "Failed to update profile ",
        isSuccess: false,
      });
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: { xs: 0, sm: 3 },
        p: { xs: 0, sm: 3, md: 4 },
        height: "100%",
        maxWidth: "700px",
        width: "100%",
        border:0
      }}
    >
      {/* ================= FULL NAME ROW ================= */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" }, // Stacks on mobile, inline on desktop
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: { sm: "160px" } }}>
          <Typography fontWeight={600} sx={{...theme.typography.body2, }}>Full Name</Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            View your full legal name
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, width: "100%" }}>
          <FormInputText name="firstName" control={control} disabled />
        </Box>
      </Box>

      {/* ================= ROLE ROW ================= */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: { sm: "160px" } }}>
          <Typography fontWeight={600} sx={{...theme.typography.body2}}>Role</Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            View your Role here
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, width: "100%" }}>
          <FormInputText name="role" control={control} label="" disabled />
        </Box>
      </Box>

      {/* ================= EMAIL ROW ================= */}
      <Box
        sx={{
          
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: { sm: "160px" } }}>
          <Typography fontWeight={600} sx={{...theme.typography.body2}}>Email Address</Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            View your email address here
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, width: "100%" }}>
          <FormInputText name="email" control={control} disabled />
        </Box>
      </Box>

      {/* ================= PHONE ROW ================= */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: { sm: "160px" } }}>
          <Typography fontWeight={600}>Contact Number</Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            View your contact number here
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, width: "100%" }}>
          {/* <FormInputText
            name="phone"
            control={control}
            placeholder="Enter your mobile number"
          /> */}
          <FormInputPhone
            id="companyContact"
            name="companyContact"
            control={control}
            placeholder="Enter Phone Number"
            required={false}
            countryCodeName="countryCode"
          />
        </Box>
      </Box>

      {/* ================= ACTION BUTTON ================= */}
      <Box
        sx={{
          mt: 2,
          display: "flex",
          pl: { xs: 0, sm: "" },
        }}
      >
        <Button
          type="submit"
          variant="contained"
          disabled={isPending || !companyContact || !companyContact.trim()}
          sx={{
            textTransform: "none",
            backgroundColor: theme.palette.primary.main,
            width: { xs: "100%", sm: "auto" },
            px: 5,
            py: 1.2,
            borderRadius: 2.5,
            fontWeight: 600,
            
            "&:hover": {
              backgroundColor: theme.palette.primary.dark,
            },
          }}
        >
          {isPending ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            "Save Changes"
          )}
        </Button>
      </Box>
      <NotificationAppSnackbar
        openSnackbar={snack.open}
        onClose={handleCloseSnack}
        icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
        backgroundcolor={snack.isSuccess ? "green" : "red"}
        messageSnackBar={snack.message}
      />
    </Box>
  );
};
