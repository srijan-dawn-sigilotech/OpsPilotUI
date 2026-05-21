import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Button,
  Box
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { temporaryPassword } from '../../../services/login';
import { FormInputTextV2 } from '../../../components/UI/InputFields';
import NotificationAppSnackbar from '../../../components/UI/NotificationAppSnackbar';
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../routes/Routes';

export default function ForgotPassword() {
  const navigate=useNavigate();
  const { control, handleSubmit } = useForm({
    defaultValues: {
      email: ''
    }
  });


  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [snackBarMessage, setSnackBarMessage] = useState("");

  const onSubmit = async (data: any) => {
    try {
      const res = await temporaryPassword(data.email);
       
    
      setSnackBarMessage(res?.data?.message || "Reset link sent successfully");
      setIsSuccess(true);
      setOpenSnackbar(true);
      
      navigate(ROUTES.login);

    } catch (error: unknown) {
      setOpenSnackbar(true);
      setIsSuccess(false);

      if (axios.isAxiosError(error)) {
        setSnackBarMessage(error.response?.data?.message || "Something went wrong");
      } else {
        setSnackBarMessage("Unexpected error occurred");
      }

      console.error(error);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        bgcolor: '#f5f7fa',
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          width: '100%',
          maxWidth: 440,
          p: 4,
          borderRadius: 3,
          border: '1px solid #eef2f6',
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5 }}>
          Forgot Password
        </Typography>

        <Typography variant="body2" sx={{ color: '#666', mb: 3 }}>
          Enter your account email and we will send you a reset link.
        </Typography>

        <FormInputTextV2
          name="email"
          control={control}
          label="Email address"
          placeholder="name@example.com"
          required
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Invalid email address'
            }
          }}
        />

        <Button
          fullWidth
          type="submit"
          variant="contained"
          sx={{
            mt: 3,
            py: 1.5,
            borderRadius: 2,
            textTransform: 'none',
            bgcolor: '#1a73e8',
            '&:hover': { bgcolor: '#155cb4' },
          }}
        >
          Send reset link
        </Button>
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