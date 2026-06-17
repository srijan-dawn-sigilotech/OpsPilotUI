import { Box, Button, Typography } from "@mui/material";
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
import { parsePhoneNumber } from "react-phone-number-input";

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

  const formatPhoneForBackend = (value: string) => {
    if (!value) return "";
    const phone = parsePhoneNumber(value);
    if (!phone) return value;

    return `+${phone.countryCallingCode} ${phone.nationalNumber}`;
  };
  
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
      const formattedPhone = formatPhoneForBackend(data.companyContact);
      await userRegister({
        role: data.role,
        email: data.email,
        username: data.username,
        phoneNumber: formattedPhone,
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
      <Box
        sx={{
          height: "100%",
          overflowY: "auto",
          px: { xs: 0, md: 3, xl: 5 },
          pt: 3,
          pb: 10,
          boxSizing: "border-box",
          background:
            "linear-gradient(180deg, rgba(248,250,252,0.92) 0%, rgba(255,255,255,1) 100%)",
        }}
      >
        {/* Button */}
        <Box className=" flex pr-5" sx={{ pb: 2, width:{xs:'90%',sm:'95%',lg:'100%'} }}>
          <Box sx={{ display:"flex", alignItems:'center',justifyContent:'center',border:0}}>
            <Box
              sx={{ pl: 2, ...theme.typography.h5, fontWeight:700,}}
            > Team Members
            </Box>
          </Box>
          <div className="ml-auto mb-2">
            <Button variant="contained" onClick={() => setOpenModal(true)} sx={{ ...theme.typography.body1}}>
              User Onboard
            </Button>
          </div>
        </Box>

        {/* Table */}
        <DataTableContainer title="" >
          {loading ? (
            <div className="text-center py-4">Loading...</div>
          ) : (
            <DataTable<User>
              data={users}
              columns={columns}
              tableMaxHeight="none"
            />
          )}
        </DataTableContainer>

        {/* Modal */}
        <OnboardUsers
          open={openModal}
          title="Onboard User"
          onClose={() => { setOpenModal(false); reset(); }}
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
            isSuccess
              ? "rgba(46, 125, 50, 0.95)"
              : "rgba(211, 47, 47, 0.95)"
          }
          icon={isSuccess ? CheckCircleOutlineIcon : CancelIcon}
        />
      </Box>
    </>
  );
};

export default UserOnboarding;
