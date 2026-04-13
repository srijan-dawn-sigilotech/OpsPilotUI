import { Box } from "@mui/material";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { DataTable, type DataTableColumnDef } from "../../components/UI/DataTable";
import DataTableContainer from "../../components/UI/DataTableContainer";
import OnboardUsers from "./UserOnboardingForm";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import { meService } from "../../services/login";
import { getUsersByCompanyId, userRegister } from "../../services/user";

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
  const [ isSubmitting, setIsSubmitting ] = useState(false);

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
      setSnackBarMessage(error.response?.data?.message ?? "Registration Failed");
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
      <Box className="w-full flex">
        <div className="ml-auto mb-2">
          <button
            className="bg-blue-500 text-white px-4 py-2 mb-3 rounded-md hover:bg-blue-600"
            onClick={() => setOpenModal(true)}
          >
            User Onboard
          </button>
        </div>
      </Box>

      {/* Table */}
      <DataTableContainer title="User Table">
        {loading ? (
          <div className="text-center py-4">Loading...</div>
        ) : (
          <DataTable<User> data={users} columns={columns} />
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
    </>
  );
};

export default UserOnboarding;