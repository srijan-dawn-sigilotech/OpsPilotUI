import React from "react";
import { Box, Typography, Grid, Button } from "@mui/material";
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
      phone:  "",
    },
  });

  const onSubmit = (data: any) => {
    // console.log("Form Data:", data);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 4 }}
    >
      {/* NAME + ROLE */}
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Typography fontWeight={600}>Full Name</Typography>
          <Typography variant="caption" color="text.secondary">
            View your full legal name
          </Typography>
        </Grid>

        <Grid xs={12} sm={6} md={4}>
          <FormInputTextV2
            name="firstName"
            control={control}
            disabled
          />
        </Grid>
        <Grid xs={12} md={4}>
          <Typography fontWeight={600}>Role</Typography>
          <Typography variant="caption" color="text.secondary">
            View your Role here
          </Typography>
        </Grid>
        <Grid xs={12} sm={6} md={4}>
          <FormInputTextV2
            name="role"
            control={control}
            label=""
            disabled
          />
        </Grid>
      </Grid>

      <Box sx={{ borderBottom: "1px solid #f3f4f6" }} />

      {/* EMAIL */}
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Typography fontWeight={600}>Email Address</Typography>
          <Typography variant="caption" color="text.secondary">
            View your email address here
          </Typography>
        </Grid>

        <Grid xs={12} sm={6} md={4}>
          <FormInputTextV2
            name="email"
            control={control}
            disabled
          />
        </Grid>
      </Grid>

      <Box sx={{ borderBottom: "1px solid #f3f4f6" }} />

      {/* PHONE */}
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Typography fontWeight={600}>Contact Number</Typography>
          <Typography variant="caption" color="text.secondary">
            View your contact number here
          </Typography>
        </Grid>

        <Grid xs={12} sm={6} md={4}>
          <FormInputTextV2
            name="phone"
            control={control}
            placeholder="Enter your mobile number"
            
          />
        </Grid>
      </Grid>

      {/* BUTTON */}
      <Box>
        <Button
          type="submit"
          variant="contained"
          sx={{
            textTransform: "none",
            backgroundColor: "#0076df",
            px: 3,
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