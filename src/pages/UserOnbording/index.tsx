import { Box, Button } from "@mui/material";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  DataTable,
  type DataTableColumnDef,
} from "../../components/UI/DataTable";
import DataTableContainer from "../../components/UI/DataTableContainer";
import OnboardUsers from "./UserOnboardingForm";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import { meService } from "../../services/login";
import { getUsersByCompanyId, userRegister } from "../../services/user";
import theme from "../../theme/Theme";
export type User = {
  userId: number;
  email: string;
  username: string;
  createdAt: string;
  roleName: string;
  companyName: string;
};

const UserOnboarding = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [openModal, setOpenModal] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [snackBarMessage, setSnackBarMessage] = useState("");
  const { control, handleSubmit, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchUsers = async () => {
    try {
      const meRes = await meService();
      const companyId = meRes.data.user.company.companyId;
      const usersRes = await getUsersByCompanyId(companyId);
      setUsers(usersRes.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const onSubmitHandler = async (data: any) => {
    try {
      setIsSubmitting(true);
      await userRegister({
        role: data.role,
        email: data.email,
        username: data.username,
      });

      setOpenModal(false);
      reset();
      fetchUsers();

      setIsSuccess(true);
      setSnackBarMessage("User Registered Successfully");
      setOpenSnackbar(true);
    } catch (error: any) {
      setIsSuccess(false);
      setSnackBarMessage(
        error.response?.data?.message ?? "Registration Failed",
      );
      setOpenSnackbar(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const columns: DataTableColumnDef<User>[] = [
    { key: "username", header: "User Name" },
    { key: "email", header: "Email" },
    { key: "roleName", header: "Role" },
    {
      key: "createdAt",
      header: "Created At",
      body: (row) => new Date(row.createdAt).toLocaleString(),
    },
  ];

  return (
    <>
      {/* Button */}
      <Box sx={{width:{xs:"85%",md:"100%",lg:"100%"}}}>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
        <Box sx={{ border:0,marginLeft: "", marginBottom: 1 }}>
          <Button
            variant="contained"
            onClick={() => setOpenModal(true)}
            sx={{
              backgroundColor:theme.palette.primary.main , 
              color: theme.palette.primary.contrastText,
              padding: "8px 16px", 
              marginBottom: "12px", 
              borderRadius: "6px", 
              textTransform: "none",
              ...theme.typography.body1, 
              
              "&:hover": {
                backgroundColor: theme.palette.primary.dark, 
              },
            }}
          >
            User Onboard
          </Button>
        </Box>
      </Box>

      {/* Table */}
      <Box sx={{paddingRight:0}}>
      <DataTableContainer title="User Table" >
        {loading ? (
          <div className="text-center py-4">Loading...</div>
        ) : (
          <DataTable<User> data={users} columns={columns} />
        )}
      </DataTableContainer>
      </Box>

      {/* Modal */}
      <OnboardUsers
        open={openModal}
        title="Onboard User"
        onClose={() => {
          setOpenModal(false);
          reset();
        }}
        onSubmit={handleSubmit(onSubmitHandler)}
        control={control}
        isLoading={isSubmitting}
      />

      {/* Snackbar */}
      <NotificationAppSnackbar
        openSnackbar={openSnackbar}
        onClose={() => setOpenSnackbar(false)}
        messageSnackBar={snackBarMessage}
        backgroundcolor={
          isSuccess ? "rgba(46, 125, 50, 0.95)" : "rgba(211, 47, 47, 0.95)"
        }
        icon={isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />
      </Box>
    </>

  );
};

export default UserOnboarding;
