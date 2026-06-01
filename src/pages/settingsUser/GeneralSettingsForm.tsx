import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { FormInputTextV2 } from "../../components/UI/InputFields";
import { useAuthStore } from "../../store/AuthStore";

export const GeneralSettingsForm = () => {
  const userDetails = useAuthStore((state) => state.user);
  const { control, handleSubmit } = useForm({
    defaultValues: {
      firstName: userDetails?.username || "",
      role: userDetails?.role || "",
      email: userDetails?.email || "",
      phone: "",
    },
  });

  const onSubmit = (data: any) => {
    // console.log("Form Data:", data);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ 
        
        display: "flex", 
        flexDirection: "column", 
        gap: {xs:0,sm:3}, 
        p: { xs: 0, sm: 3, md: 4 },
        height:'100%',
        //maxHeight:'150%',
        maxWidth: "700px", 
        width: "100%",
        overflowY:"scroll"
      }}
    >
      
      {/* ================= FULL NAME ROW ================= */}
      <Box sx={{ 
        display: "flex", 
        flexDirection: { xs: "column", sm: "row" }, // Stacks on mobile, inline on desktop
        alignItems: { xs: "flex-start", sm: "center" }, 
        gap: 2 
      }}>
        <Box sx={{ minWidth: { sm: "160px" } }}>
          <Typography fontWeight={600}>Full Name</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", md: "block" } }}>
            View your full legal name
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, width: "100%" }}>
          <FormInputTextV2 name="firstName" control={control} disabled />
        </Box>
      </Box>

      {/* ================= ROLE ROW ================= */}
      <Box sx={{ 
        display: "flex", 
        flexDirection: { xs: "column", sm: "row" }, 
        alignItems: { xs: "flex-start", sm: "center" }, 
        gap: 2 
      }}>
        <Box sx={{ minWidth: { sm: "160px" } }}>
          <Typography fontWeight={600}>Role</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", md: "block" } }}>
            View your Role here
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, width: "100%" }}>
          <FormInputTextV2 name="role" control={control} label="" disabled />
        </Box>
      </Box>

      {/* ================= EMAIL ROW ================= */}
      <Box sx={{ 
        display: "flex", 
        flexDirection: { xs: "column", sm: "row" }, 
        alignItems: { xs: "flex-start", sm: "center" }, 
        gap: 2 
      }}>
        <Box sx={{ minWidth: { sm: "160px" } }}>
          <Typography fontWeight={600}>Email Address</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", md: "block" } }}>
            View your email address here
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, width: "100%" }}>
          <FormInputTextV2 name="email" control={control} disabled />
        </Box>
      </Box>

      {/* ================= PHONE ROW ================= */}
      <Box sx={{ 
        display: "flex", 
        flexDirection: { xs: "column", sm: "row" }, 
        alignItems: { xs: "flex-start", sm: "center" }, 
        gap: 2 
      }}>
        <Box sx={{ minWidth: { sm: "160px" } }}>
          <Typography fontWeight={600}>Contact Number</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", md: "block" } }}>
            View your contact number here
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, width: "100%" }}>
          <FormInputTextV2
            name="phone"
            control={control}
            placeholder="Enter your mobile number"
          />
        </Box>
      </Box>

      {/* ================= ACTION BUTTON ================= */}
      <Box sx={{ 
        mt: 2, 
        display: "flex", 
        // Indents the button on desktop so it perfectly lines up with the input fields!
        pl: { xs: 0, sm: "" } 
      }}>
        <Button
          type="submit"
          variant="contained"
          sx={{
            textTransform: "none",
            backgroundColor: "#0076df",
            width: { xs: "100%", sm: "auto" },
            px: 5,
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
      </Box>
    </Box>
  );
};
